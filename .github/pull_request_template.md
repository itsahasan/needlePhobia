## Summary

<!-- Briefly describe what this Pull Request changes and why. -->

Closes #

---

## Changes

-
-

---

## Design & Visual Verification

<!-- Attach before/after screenshots or screen recordings if UI changed. -->

- [ ] Matches the Figma design (spacing, colors, typography, and states)
- [ ] Tested on a real device (Expo Go / Android / iOS) or documented platform limits

---

## Review Checklist

### Code Quality & Architecture

- [ ] Code follows the feature-based structure (`src/features/nova-game/`) and reuses shared components/theme tokens
- [ ] No duplicated code, unnecessary re-renders, or oversized files
- [ ] I have reviewed and can explain every line of code in this PR

### Accessibility (WCAG 2.2) & Security (OWASP MASVS)

- [ ] Interactive controls have clear `accessibilityRole` / `accessibilityLabel`, sufficient contrast, and touch targets (`>= 48 dp`)
- [ ] No secrets in code, untrusted inputs validated, no unnecessary permissions or unverified dependencies
- [ ] Children's microphone/camera data remains strictly on-device

### Automated Checks

- [ ] `npm run lint` passes (0 errors, 0 warnings)
- [ ] `npm run format:check` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run test:ci` passes (with unit/component tests added or updated)
