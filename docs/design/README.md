# NOVA Game — Design & Figma Reference

This directory stores the **Figma design link** and exported screen frames for the NOVA Game implementation phase so reviewers and teammates can compare the built screens directly against the UX design.

---

## Figma File

- **Figma Link:** _[Paste your team's Figma file URL here]_
- **Target Audience:** Children ages 5–18 (calming, high-contrast, child-friendly UI for needle phobia distraction)

---

## Screen-to-Code Mapping

| Design Screen / Component    | Expected Export Filename           | Implementation File                                                                                       |
| ---------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Mission Buddy Selection      | `exports/mission-buddy-select.png` | [`MissionBuddySelectionScreen.tsx`](../../src/features/nova-game/screens/MissionBuddySelectionScreen.tsx) |
| Mission Buddy Card           | `exports/mission-buddy-card.png`   | [`MissionBuddyCard.tsx`](../../src/features/nova-game/components/MissionBuddyCard.tsx)                    |
| AR Gameplay Scene            | `exports/nova-gameplay.png`        | [`NovaGameplayScreen.tsx`](../../src/features/nova-game/screens/NovaGameplayScreen.tsx)                   |
| Balloon Pop & Fireworks      | `exports/balloon-burst.png`        | [`BalloonBurst.tsx`](../../src/features/nova-game/components/BalloonBurst.tsx)                            |
| Mission Complete Celebration | `exports/celebration-modal.png`    | [`CelebrationModal.tsx`](../../src/features/nova-game/components/CelebrationModal.tsx)                    |

---

## Visual Design Tokens Summary

- **Brand Gradient:** `#58D9F5` → `#6860EF` → `#E56BD5` (`NovaBrand`)
- **Primary Action Gradient:** `#4F74FF` / `#4D6CF5` → `#3A58E8` / `#3E5DEB`
- **Accent Purple:** `#6558F5` / `#6258ED` (eyebrows, selected card borders)
- **Soft Surface Gradient:** `#F8F3FA` → `#F2F1FF` → `#EAF8FF` → `#FFF1E4`
- **Buddy Avatar Backgrounds:** Breeze Buddy `#DDF5FF` · Comet Scout `#FFE7D6` · Glow Puff `#EFE6FF`
- **Typography & Spacing:** Rounded cards (`borderRadius: 28`), pill buttons & badges (`borderRadius: 999`), accessible touch targets (`>= 48 dp`)

---

## How to Add Figma Exports

1. Export the finalized frames from Figma as PNG (`1x` or `2x`).
2. Place them inside `docs/design/exports/` using the filenames listed in the table above.
3. Update the **Figma Link** at the top of this file and commit via a Pull Request.
