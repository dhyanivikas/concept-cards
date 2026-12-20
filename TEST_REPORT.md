# Verification report — release 0.2

## Passed locally

- Production TypeScript check, Vite build and versioned service-worker generation.
- 20 automated tests covering random 5–8-problem sessions, section isolation, unique draws, balanced internal topic coverage, varied selections/order, full-bank reachability with a deterministic random stream, non-mutating sampling, and rejection of undersized banks.
- Simulated DOM checks cover section-only navigation, the 5/6/7/8 size selector, neutral front titles, hidden answers/concept labels, sticky optional-hint tracking, a completed five-problem session and a further full-size round.
- Existing tests cover per-learner progress, stable card IDs, event merging, backup validation and review reminders.
- Content validation: 84 simple problems across 21 internally tagged skills; all 195 delimited mathematical expressions render with KaTeX.
- All 84 IDs retain their prior concept associations, so recorded reviews still apply.

## Previously verified in production

- Parent Google sign-in, access to both learner spaces, Firebase saving and review history after reload.
- The earlier content release updated through the app's update notice with existing progress preserved.
- Eight Firestore emulator access-rule tests passed in GitHub Actions. Authentication and access rules are unchanged by this release.

## Acceptance still to verify for this release

- Successful hosted deployment and visible random section flow in Chrome.
- Actual phones/tablets, physical cross-device concurrent/offline sync, home-screen installation and screen-reader behavior remain unverified. Earlier Chrome viewport emulation did not take effect; do not claim a mobile visual pass.

The app uses self-reported confidence, not automatic answer grading or an IXL score. Random rounds can revisit a previous round's problem; the no-repeat rule applies within a round. Review-date suggestions do not order the random queue.

## Build maintenance

The original restricted-cache lockfile contains incomplete optional native entries. The working CI regenerates a portable lockfile before npm ci. Committing the corrected artifact and removing that temporary repair remains separate maintenance work.
