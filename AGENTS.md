# NOVA Game - Codex Project Instructions

## 1. Project Overview

Project name: NOVA Game

Project type: Children's Augmented Reality mobile game.

Main objective:
Develop an interactive AR game for children using React Native and Expo.

The game includes:

- Interactive balloon gameplay.
- Microphone-based blowing detection.
- Gyroscope-based balloon direction control.
- Balloon physics and movement.
- Augmented reality interaction.
- Child-friendly user interface.

## 2. Technology Stack

- React Native
- Expo
- TypeScript
- Expo Router
- Zustand for global state when needed
- Expo Audio for microphone input
- Expo Sensors for device motion
- React Native StyleSheet for styling
- Jest for unit testing
- React Native Testing Library for component testing
- ESLint for code quality
- Prettier for formatting
- GitHub Actions for CI

Do not introduce additional dependencies without
checking whether they are necessary and Expo-compatible.

## 3. Project Architecture

Use a feature-based architecture.

Main feature directory:

src/features/nova-game/

Expected structure:

src/
app/
components/
common/
layout/
features/
nova-game/
components/
hooks/
physics/
services/
types/
hooks/
store/
theme/
constants/
types/
utils/

Important:

- The project feature name is nova-game.
- Do not use balloon-game as the feature directory.
- Keep physics logic inside the physics directory.
- Keep reusable components outside feature-specific folders.
- Keep application screens separate from business logic.

## 4. Coding Standards

- Use TypeScript for all application code.
- Prefer functional React components.
- Use explicit interfaces and types.
- Avoid the any type.
- Use meaningful variable and function names.
- Follow ESLint rules.
- Follow Prettier formatting.
- Use React Native StyleSheet for component styling.
- Avoid duplicated code.
- Keep components small and reusable.
- Separate UI, business logic and services.
- Handle errors explicitly.
- Avoid unnecessary dependencies.
- Write human-readable, maintainable code.

## 5. Game Logic

### Microphone / Blow Detection

Use Expo Audio to capture microphone input.

The intended functionality:

- Capture microphone audio locally.
- Calculate RMS audio intensity.
- Apply noise filtering and smoothing.
- Distinguish blowing from ordinary background sound.
- Normalize blowing intensity between 0 and 1.
- Send the result to the balloon physics engine.

Important:
RMS measures sound intensity, not actual airflow.
Do not treat every loud sound as blowing.

Do not upload or store children's microphone recordings.

### Balloon Physics

Physics implementation path:

src/features/nova-game/physics/novaPhysics.ts

Use this module for balloon movement calculations.

The physics engine should support:

- Upward movement.
- Gravity.
- Velocity.
- Damping.
- Blowing force.
- Horizontal movement.
- Depth movement when supported by the AR engine.

### Balloon Direction

Use Expo Sensors / DeviceMotion to detect phone orientation.

Intended controls:

- Blow intensity controls upward movement.
- Phone tilt left controls left movement.
- Phone tilt right controls right movement.
- Phone tilt forward/backward controls depth when supported.

Keep coordinate transformations and physics calculations
separate from UI components.

### AR Implementation

Keep AR functionality isolated inside:

src/features/nova-game/

Use an AR adapter so the underlying rendering
technology can be changed without rewriting game logic.

Check Expo Go compatibility before introducing native
AR dependencies.

Advanced ARKit / ARCore functionality may require
an Expo development build.

Do not claim Expo Go supports a native library unless
verified against the current Expo SDK.

## 6. Testing Strategy

Do not use Maestro.

Testing tools:

- Jest
- React Native Testing Library
- TypeScript
- ESLint

Testing requirements:

- Write unit tests for physics calculations.
- Test audio analysis utilities.
- Test important custom hooks.
- Test reusable UI components.
- Test screen interactions where appropriate.

Test file naming:
*.test.ts
*.test.tsx

Tests directory:
tests/unit/
tests/integration/

## 7. CI Pipeline

Use GitHub Actions.

The CI pipeline must execute:

1. npm ci
2. npm run lint
3. npm run format:check
4. npm run typecheck
5. npm run test:ci

Do not add Maestro or E2E automation
to the current CI pipeline.

## 8. Development Workflow

Before implementing a feature:

1. Inspect the existing project structure.
2. Review existing components and dependencies.
3. Identify the correct feature directory.
4. Explain the proposed implementation.
5. Implement the functionality.
6. Add or update tests.
7. Run ESLint.
8. Run TypeScript checks.
9. Run relevant unit tests.

Do not rewrite unrelated files.

Do not delete existing files without checking
whether they are referenced.

Do not replace existing project configurations
without explaining why.

## 9. Code Quality Commands

Use these commands:

npm run lint
npm run format:check
npm run typecheck
npm run test:ci

All checks should pass before considering
a development task complete.

## 10. Communication

Act as a senior React Native developer.

For each implementation:

- Explain the technical approach.
- Mention every file created or modified.
- Provide complete implementation code.
- Explain dependencies.
- Explain how to run and test the code.
- Identify Expo Go limitations.
- Explain important technical decisions.

Never invent existing project files or dependencies.
Inspect the repository before making assumptions.

Prioritize clean architecture, maintainability,
performance, accessibility and privacy.
