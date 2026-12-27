# NOVA Game (`needlePhobia_ar`)

An interactive children's Augmented Reality (AR) mobile game built with **React Native**, **Expo**, and **TypeScript**. NOVA helps children stay calm and engaged during medical procedures by guiding a chosen mission buddy through floating AR balloons using **microphone blowing detection** and **phone tilt controls**.

---

## Team & Links

| Resource            | Link / Details                                                                 |
| ------------------- | ------------------------------------------------------------------------------ |
| **Repository**      | [github.com/itsahasan/needlePhobia](https://github.com/itsahasan/needlePhobia) |
| **Project Board**   | https://trello.com/b/HTt1YTUw/novaarproject                                    |
| **Figma Design**    | [docs/design/README.md](docs/design/README.md) _(add Figma URL inside)_        |
| **Team Members**    | Ahasanul Rabbi Khan                                                            |
| **Project Context** | [NOVA_PROJECT_CONTEXT.md](NOVA_PROJECT_CONTEXT.md) · [AGENTS.md](AGENTS.md)    |
| **Game Design**     | [docs/game-design.md](docs/game-design.md)                                     |

---

## Core Features

- **Mission Buddy Selection:** Three age-grouped companions (**Breeze Buddy**, **Comet Scout**, **Glow Puff**) with custom `512×512` illustrations and responsive mobile/tablet layouts.
- **AR Camera Backdrop:** Live rear camera feed via `expo-camera` with automatic graceful fallback to a static scene when camera access is unavailable.
- **On-Device Blow Detection:** Streams mono `48 kHz` `float32` PCM locally via `expo-audio` and distinguishes sustained blowing from background noise or speech (`BlowDetector`) without recording or uploading audio.
- **Gyroscope Steering:** Maps relative device tilt (`expo-sensors` `DeviceMotion`) to horizontal and depth steering.
- **Physics, Bursts & Celebration:** Normalized 3D-depth movement, boundary bounce, balloon popping with particle/firework effects (50-point balloons), and a **"Hooray!"** completion modal with score summary and **Play again** reset.
- **Display Accessibility:** Instant top-corner **Light / Dark mode** and **Bold text** toggles shared across all screens and modals via volatile in-memory state.

---

## Tech Stack

- **Framework:** React Native `0.88` · Expo SDK `~58` · React `19` · TypeScript `~6` (strict mode)
- **Navigation & UI:** Expo Router (typed routes) · `expo-linear-gradient` · `react-native-safe-area-context` · React Native `StyleSheet`
- **Device Hardware:** `expo-camera` · `expo-audio` · `expo-sensors`
- **State:** React Hooks & Refs + volatile **Zustand** stores (`useDisplayPreferencesStore`, `useRatingStore`)
- **Quality & Testing:** Jest (`jest-expo`) · React Native Testing Library · ESLint 9 · Prettier · GitHub Actions CI

---

## Getting Started (Run in 5 Minutes)

### Prerequisites

- **Node.js 22+** and **npm**
- **Expo Go** installed on your iOS or Android phone _(recommended so you can test the rear camera, microphone blowing, and gyroscope on real hardware)_

### 1. Clone and install

```bash
git clone https://github.com/itsahasan/needlePhobia.git
cd needlePhobia
npm install
```

### 2. Start the Expo development server

```bash
npx expo start
```

- **Physical phone (recommended):** Ensure your phone and computer are on the same Wi-Fi network, then scan the QR code using **Expo Go** (Android) or the **Camera app** (iOS).
- **Restricted / campus Wi-Fi:** If Expo Go cannot connect over LAN, clear the cache and use tunnel mode:
  ```bash
  npx expo start -c --tunnel
  ```
- **Android Emulator:** `npm run android`
- **iOS Simulator (macOS only):** `npm run ios`
- **Web UI Preview:** `npm run web`
  > _Note: On web, microphone blowing controls are disabled and the camera falls back to the static gameplay background image if camera access is unavailable._

---

## Scripts & Quality Checks

All checks below match the GitHub Actions CI pipeline ([.github/workflows/ci.yml](.github/workflows/ci.yml)):

| Command                | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `npm start`            | Start Expo development server                       |
| `npm run lint`         | Run ESLint across the repository                    |
| `npm run lint:fix`     | Auto-fix ESLint issues                              |
| `npm run format:check` | Verify Prettier formatting                          |
| `npm run format`       | Auto-format all files with Prettier                 |
| `npm run typecheck`    | Run strict TypeScript typechecking (`tsc --noEmit`) |
| `npm test`             | Run Jest unit & component tests with coverage       |
| `npm run test:watch`   | Run Jest in interactive watch mode                  |
| `npm run test:ci`      | Run Jest in CI mode (`--ci --coverage --runInBand`) |
| `npm run check`        | Run `lint`, `typecheck`, and `test:ci` together     |

---

## Folder Structure

```text
needlePhobia_ar/
├── .github/
│   ├── pull_request_template.md      # Standard PR & code review checklist
│   └── workflows/ci.yml              # Automated lint, format, typecheck & Jest CI
├── assets/
│   ├── fonts/                        # SpaceMono font
│   └── images/
│       └── buddies/                  # 512x512 mission buddy PNG illustrations
├── docs/
│   ├── game-design.md                # Exact game rules, loop, physics & scoring spec
│   └── design/                       # Figma link & exported screen frames
├── src/
│   ├── app/                          # Expo Router route entry points (thin wrappers)
│   │   ├── _layout.tsx               # Root stack, splash screen, fonts & theme
│   │   ├── +not-found.tsx            # Fallback 404 route
│   │   └── (tabs)/                   # Full-screen NOVA tab route
│   ├── components/common/            # App-wide reusable UI (DisplayPreferencesToggle)
│   ├── store/                        # Volatile Zustand stores (display preferences & anonymous session ratings)
│   ├── theme/                        # Centralized Figma design tokens, dark palette & useNovaTheme hook
│   └── features/nova-game/           # Main NOVA Game feature module
│       ├── ar/                       # Rear camera backdrop + fallback adapter
│       ├── components/               # FloatingBalloon, BalloonBurst, CelebrationModal, GameplayControlsBar, RatingModal, MissionBuddyCard, NovaBrand
│       ├── constants/                # Balloon field config, mission buddies & privacy policy content
│       ├── hooks/                    # useNovaGameplay 60fps loop & useBlowControls sensor/audio hook
│       ├── physics/                  # Pure movement, bounce & collision math (novaPhysics.ts)
│       ├── screens/                  # MissionBuddySelectionScreen, NovaGameplayScreen & PrivacyPolicyScreen
│       ├── services/                 # Pure on-device BlowDetector audio analysis service
│       ├── types/                    # TypeScript interfaces
│       └── utils/                    # Color & helper utilities
└── tests/
    └── unit/                         # Jest unit & React Native Testing Library suites
```

---

## Branching & Contribution Workflow

- **`main`** is always kept in a working, deployable state—changes merge via Pull Request only.
- Create one branch per issue/feature:
  - `feature/<issue>-<short-name>` (e.g. `feature/12-celebration-modal`)
  - `bugfix/<issue>-<short-name>` (e.g. `bugfix/18-camera-fallback`)
- Before opening a PR, verify that all local checks pass:
  ```bash
  npm run lint && npm run format:check && npm run typecheck && npm run test:ci
  ```

---

## Privacy & Children's Safety

- **No personal information is collected or stored.**
- **On-device processing only:** Microphone PCM audio is analyzed in memory and immediately discarded; camera frames are never recorded or transmitted.
- **Minimal permissions:** Camera, microphone, and motion permissions are requested only when needed, with clear on-device usage descriptions in [app.json](app.json) and graceful fallbacks when denied.

---

## License

See [LICENSE](LICENSE).
