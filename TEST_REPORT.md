# Verification report — release 0.1

## Passed

- Production TypeScript check and Vite build.
- 16 automated tests: six simulated DOM interaction tests and ten progress/data tests.
- Content coverage: 84 uniquely identified cards, four per skill across all 21 skills in sections A–D.
- All 154 delimited mathematical expressions render with KaTeX in strict validation mode.
- Profile selection, separate local histories, progress after remount, skill filtering, hidden answers, optional hints, a complete four-card session, summary counts, and targeted retry.
- Hint use remains recorded even when the hint is hidden before revealing the explanation.
- Due-card ordering, spaced intervals, 30-day interval cap, idempotent event merging, ordering convergence, backup round trip, wrong-profile rejection, conflicting/invalid backup rejection, and stable-ID content edits.
- PNG install icons and versioned offline-cache build artifacts generated.
- A clean, separate `npm ci` install from the normalized lockfile succeeds (153 packages), using locally cached official npm packages.

## Authored but not executed

- Firebase emulator security tests in `tests/rules.emulator.mjs`. The Firebase CLI/emulator and rules-testing package were not available in the build environment. These tests must pass before cloud access control is considered verified.

## Not yet verified

- Real Google sign-in, production Firestore permissions, and automatic progress synchronization between actual devices: the owner-controlled cloud project is not connected yet.
- Visual layout and touch behavior in an actual browser: the sandbox denied binding a local HTTP preview server, and the browser URL policy rejected a local `file:` preview.
- Real Android/iOS/ChromeOS installation, offline service-worker operation, release-update behavior, accessibility with a screen reader, and GitHub Pages publication.

The simulated DOM tests verify interaction logic, not CSS rendering, device compatibility, or a live cloud backend. Event-convergence tests verify the merge algorithm; they are not end-to-end Firebase tests. After local checks, an empty owner-controlled GitHub repository and a Firebase Spark project/Web app were created. No source has been uploaded and no real learner progress has been stored.
