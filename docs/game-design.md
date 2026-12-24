# NOVA Game — Game Design & Mechanics Specification

> Track: **Games & non-backend apps** (client-side AR game with no backend API).  
> All numeric rules, thresholds, and frame-loop steps below match the live implementation in `src/features/nova-game/`.

---

## 1. Core Concept & Goal

**NOVA** is a calming, child-friendly Augmented Reality (AR) distraction game designed for children experiencing needle phobia during medical procedures.

1. The child selects a **Mission Buddy** suited to their age group.
2. Twelve colorful virtual balloons float at different depths over the live rear camera view (or a static nursery fallback if camera access is unavailable).
3. The child **blows into the microphone** to lift the buddy upward and **tilts the phone** to steer left, right, closer, or farther away to pop every balloon.
4. Popping all 12 balloons triggers a **"Hooray!"** celebration popup with the total points earned and a **Play again** button.

---

## 2. Main Game Loop (Every Frame)

Executed inside [`useNovaGameplay.ts`](../src/features/nova-game/hooks/useNovaGameplay.ts) via `requestAnimationFrame` while controls are `active`:

```text
Main loop (every frame while status === 'active')
  1. Compute deltaTime = clamp((now - previousTime) / 1000, 0, 0.05)
  2. Read live inputs:
       - blowIntensity (0..1) and isBlowing (boolean) from BlowDetector
       - steerX (-1..1) and steerDepth (-1..1) from DeviceMotion
  3. Find nearest active balloon (weighted 2D + depth distance) for gentle child-friendly assist
  4. Update buddy physics: updateBuddyMovement(buddy, inputs, dt)
       - Apply upward blow lift, gravity, tilt steering, target assist, and damping
       - Bounce buddy off playfield boundaries (x, y, depth)
  5. Render throttle: commit React buddy position state every >= 16 ms (~60 fps)
  6. If isBlowing && now >= nextPopAt:
       - Check didBuddyHitBalloon() against every active balloon
       - Pop up to 1 balloon (or 2 on strong blow >= 0.72)
       - Deflect buddy away from popped balloon(s), add points, spawn burst/firework
       - Set pop cooldown (450 ms standard, 700 ms strong blow)
  7. Check win condition:
       - If activeBalloonIds.size === 0 -> stop microphone & motion sensors
       - Once final burst animation finishes (bursts.length === 0) -> show CelebrationModal
```

---

## 3. Controls & Sensor Thresholds

### Microphone Blowing (`BlowDetector` + `useBlowControls`)

- **Audio stream:** `48,000 Hz`, mono (`1` channel), `float32` PCM processed strictly on-device in memory (never saved or uploaded).
- **Adaptive room noise floor:** initialized at `0.008`, smoothed during quiet frames (`97%` previous / `3%` current RMS).
- **Detection gate:** `max(0.012, noiseFloor * 2.1)`.
- **Speech & noise rejection:** combines RMS loudness, signal roughness (`differenceRms / rms`), zero-crossing rate, and autocorrelation periodicity (`75–420 Hz`) so talking, laughing, or short claps do not trigger blowing.
- **Sustain & release hysteresis:**
  - Requires **`>= 140 ms`** of sustained blow-like audio to activate `isBlowing = true`.
  - Requires **`>= 150 ms`** of quiet audio to deactivate `isBlowing = false`.
- **Output smoothing:** exponential smoothing (`0.32` attack while blowing, `0.20` decay when quiet), normalized to **`0.0 – 1.0`**.

### Phone Tilt Steering (`DeviceMotion`)

- **Polling interval:** `50 ms` (`20 Hz`).
- **Calibration:** first reading after tapping **Start** sets the neutral `(beta, gamma)` baseline.
- **Mapping:** wrapped angle deltas divided by **`0.55 rad`** (~`31.5°`) and clamped to **`[-1, 1]`**:
  - Tilt left / right (`gamma`) → `steerX` (horizontal movement)
  - Tilt forward / backward (`beta`) → `steerDepth` (depth movement)
- **Graceful fallback:** if motion permissions are denied or unavailable, blowing lift still works with gentle target assist.

---

## 4. Entities & Scoring Rules

### Mission Buddies (`missionBuddies.ts`)

| ID       | Name         | Target Age | Theme Color | Asset                                    |
| -------- | ------------ | ---------- | ----------- | ---------------------------------------- |
| `breeze` | Breeze Buddy | Age 5–8    | `#DDF5FF`   | `assets/images/buddies/breeze-buddy.png` |
| `comet`  | Comet Scout  | Age 9–12   | `#FFE7D6`   | `assets/images/buddies/comet-scout.png`  |
| `glow`   | Glow Puff    | Age 12–18  | `#EFE6FF`   | `assets/images/buddies/glow-puff.png`    |

### Balloon Field & Points (`balloon.ts`)

Each round spawns **12 balloons** across depth layers (`0.45` farthest to `0.96` closest), totaling **`240` points**:

| Point Tier | Count  | Subtotal | Special Feedback                                      |
| ---------- | ------ | -------- | ----------------------------------------------------- |
| `+5` pts   | 4      | `20`     | Ring + 12-spark pop burst (`880 ms`)                  |
| `+10` pts  | 3      | `30`     | Ring + 12-spark pop burst (`880 ms`)                  |
| `+20` pts  | 2      | `40`     | Ring + 12-spark pop burst (`880 ms`)                  |
| `+50` pts  | 3      | `150`    | Burst + full-screen 32-particle firework (`2,400 ms`) |
| **Total**  | **12** | **240**  | **Mission Complete celebration modal**                |

### Popping Rules

- **Standard blow** (`blowIntensity < 0.72`): pops up to **`1`** nearest overlapping balloon; **`450 ms`** cooldown before the next pop.
- **Strong blow** (`blowIntensity >= 0.72`): pops up to **`2`** overlapping balloons at once; **`700 ms`** cooldown.

---

## 5. Physics & Collision Parameters (`novaPhysics.ts`)

- **Initial buddy spawn:** `x = 0.5`, `y = 0.82`, `depth = 0.7`, zero velocity.
- **Playfield bounds & bounce:**
  - Horizontal (`x`): `[inset, 1 - inset]`, where `inset = min(0.28, 58 / viewportWidth)` (default `0.06`).
  - Vertical (`y`): `[0.12, 0.86]`.
  - Depth (`depth`): `[0.05, 0.95]`.
  - Edge restitution: velocities invert and scale by **`0.68`** on impact so the buddy gently rebounds instead of sticking.
- **Velocity damping:** exponential decay per frame (`e^(-2.8·dt)` X, `e^(-0.7·dt)` Y, `e^(-2.5·dt)` depth).
- **Collision condition (`didBuddyHitBalloon`):**
  - Depth overlap: `|buddy.depth - balloon.depth| <= 0.4`
  - Screen-space circle overlap: `distance <= balloon.radius + 34 px`, where `balloon.radius = balloon.size * 0.34 * balloon.depth`
- **Pop deflection (`deflectBuddyFromBalloon`):** adds `+0.75` normalized impulse away from each popped balloon for reactive feedback.
- **Vertical velocity baseline (`calculateNovaVerticalVelocity`):** default `upwardForce = 8`, `gravity = 2`, `damping = 0.98`.

---

## 6. Win, Lose & Reset Rules

- **Win condition:** All **12** balloons popped (`activeBalloonIds.size === 0`).
  - Immediately stops microphone and motion sensors.
  - Waits for the final burst/firework animation to finish (`bursts.length === 0`), then presents **`CelebrationModal`** (**"Hooray!"**, `+240 Points`, **Play again ↺**).
- **Lose condition:** **None by design.** Because NOVA is a therapeutic distraction tool for children with needle phobia, there are no lives, fail states, or countdown timers that could increase anxiety.
- **Reset (`Play again`):** Stops active sensors, returns the buddy to `(0.5, 0.82, 0.7)`, restores all `12` balloons, clears bursts, and resets score to `0`.
