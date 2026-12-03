# NOVA Game - Project Context and Requirements

## 1. Project Background

NOVA Game is a children's mobile game developed using
React Native and Expo.

The main experience involves interactive augmented
reality gameplay using a virtual balloon.

The child interacts with the balloon using:

- Microphone blowing detection.
- Phone orientation and gyroscope.
- AR camera and spatial interaction.

## 2. Main Gameplay Concept

The player controls a virtual balloon.

### Blowing Interaction

The smartphone microphone detects blowing sounds.

Expected behaviour:

- No blowing: Balloon remains still or floats naturally.
- Weak blowing: Balloon moves slowly upward.
- Medium blowing: Balloon moves faster.
- Strong blowing: Balloon accelerates upward.

Use audio analysis to estimate blowing intensity.

RMS alone is not sufficient to distinguish blowing
from talking, laughing or environmental noise.

### Direction Control

Phone orientation controls balloon direction.

Expected behaviour:

- Tilt left: Balloon moves left.
- Tilt right: Balloon moves right.
- Tilt forward: Balloon moves away.
- Tilt backward: Balloon moves closer.
- Blow: Balloon moves upward.

### Physics

The balloon should have realistic but child-friendly
movement.

Required physics:

- Velocity
- Acceleration
- Gravity
- Damping
- Blowing force
- Directional movement

Keep physics calculations independent of rendering.

## 3. Technical Architecture

Main feature path:

src/features/nova-game/

Physics file:

src/features/nova-game/physics/novaPhysics.ts

Unit test:

tests/unit/novaPhysics.test.ts

Function naming:

calculateNovaVerticalVelocity()

Use TypeScript interfaces for physics inputs
and configuration.

## 4. Project Decisions

Confirmed decisions:

- Project folder name: nova-game.
- Feature folder name: nova-game.
- Framework: React Native.
- Development environment: Expo.
- Language: TypeScript.
- Primary development target: Expo Go.
- Architecture: Feature-based.
- Styling: React Native StyleSheet.
- State management: Zustand when required.
- Unit testing: Jest.
- Component testing: React Native Testing Library.
- CI: GitHub Actions.
- Code quality: ESLint and Prettier.
- E2E automation: Not required currently.
- Maestro: Do not install or configure.

## 5. Development Priorities

Priority 1:
Establish project architecture and reusable components.

Priority 2:
Implement screens based on the provided designs.

Priority 3:
Implement balloon physics.

Priority 4:
Implement microphone-based blowing detection.

Priority 5:
Implement device orientation controls.

Priority 6:
Integrate augmented reality rendering.

Priority 7:
Complete testing and optimization.

## 6. Important Development Rules

- Always inspect existing code before editing.
- Preserve the existing Expo configuration.
- Avoid unnecessary file creation.
- Never duplicate existing functionality.
- Keep components reusable.
- Avoid putting business logic inside screens.
- Write tests for important calculations.
- Do not introduce unverified native dependencies.
- Keep microphone processing local.
- Consider children's privacy and accessibility.

## 7. Current Development Status

Project initialization:
Planned / In progress.

Folder structure:
Architecture defined.

Physics module:
Initial example implementation discussed.

Microphone detection:
Technical approach defined, implementation pending.

Gyroscope controls:
Technical approach defined, implementation pending.

AR integration:
Technology selection pending.

Screen designs:
To be provided progressively.

## 8. Collaboration Workflow

The developer will provide screen designs,
requirements and interactions one screen at a time.

For each screen, the implementation should include:

1. Technical explanation.
2. File and folder locations.
3. Complete TypeScript implementation.
4. Component breakdown.
5. Styling.
6. Navigation integration.
7. Unit tests.
8. Relevant component tests.
9. ESLint validation.
10. Instructions for running and testing.

Maintain consistency with previous implementation
decisions throughout the project.
