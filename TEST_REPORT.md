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

## Hosted acceptance passed

- GitHub Actions run 50653889029 succeeded, including build, tests, rules emulator validation and Pages deployment (commit 7b86550273c861da945da7490b26918fd38f7f6c).
- Live Chrome update loaded the section-only library and 5/6/7/8 selector.
- A Section C five-problem round showed a neutral Quick problem title, section-only context and no answer/concept tag before reveal. Answer and concept tag appeared after reveal.
- Starting another Section C round produced a different first problem. A Section D round showed Problem 1 of 8.
- Existing production progress remained nine distinct ideas, eight confident unassisted and nine check-ins after updating. Acceptance browsing added no review ratings.

## Remaining acceptance
- Actual phones/tablets, physical cross-device concurrent/offline sync, home-screen installation and screen-reader behavior remain unverified. Earlier Chrome viewport emulation did not take effect; do not claim a mobile visual pass.

The app uses self-reported confidence, not automatic answer grading or an IXL score. Random rounds can revisit a previous round's problem; the no-repeat rule applies within a round. Review-date suggestions do not order the random queue.

## Build maintenance

The original restricted-cache lockfile contains incomplete optional native entries. The working CI regenerates a portable lockfile before npm ci. Committing the corrected artifact and removing that temporary repair remains separate maintenance work.

## Browser-key hardening — 20 December 2026

- Reduced API-key allowlist from 25 APIs to Cloud Firestore, Firebase Management, Identity Toolkit and Token Service.
- Added HTTP-referrer restrictions for the owner's Pages origin and the project-specific Firebase sign-in helper (origin and /* entries). No arbitrary GitHub/Firebase host wildcards or localhost access are allowed.
- Reopened the Cloud key editor to verify the persisted allowlist and website entries.
- Fresh Google sign-in passed; existing progress loaded; one additional Nearly there review was saved and reloaded with server-confirmed Saved to cloud status. Ten total review check-ins remain, including the added test review.
- Reviewed and documented GitHub alert #1 as an intentionally public Firebase browser configuration key. Private progress remains governed by authentication and family Firestore rules.
- Only cloud configuration and documentation changed; app code, security rules and dependencies were not changed for this hardening step. Firebase App Check remains a separate future hardening layer, as documented in SECURITY.md.
