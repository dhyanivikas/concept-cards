# Verification report — release 0.3

## Passed locally

- Production TypeScript check and Vite build emit the Algebra 2 bank as a separate lazy course chunk.
- 35 tests pass: 10 catalog/identity/loading tests, nine simulated DOM interaction tests and 16 progress/session/backup tests.
- Frozen baseline checks preserve all 84 original Algebra 2 problem IDs and their topic/section associations.
- Test-only additional subjects verify assignment-driven course selection, arbitrary section IDs, isolated sessions and progress totals, no unrelated course fetch, late-load protection and working retry after a failed load.
- Existing behavior remains covered: random 5–8 unique problems per session, section isolation, balanced internal topic coverage, neutral fronts, hidden answers/concept labels, sticky hint tracking, complete sessions, learner separation, event merge, schedules and backups.
- Legacy and namespaced review events round-trip together through the existing version-one backup format.
- Generic content validation: 84 simple problems across 21 internal topics; all 195 delimited mathematical expressions render with KaTeX. Only Algebra 2 is registered for production.
- Built service-worker checks simulate lazy course caching and offline reuse, an offline app-shell navigation, and Firebase requests bypassing the static cache. Unopened course chunks are not precached. These are code-level simulations, not physical-device offline acceptance.

## Previously verified in production

- Parent Google sign-in, access to both learner spaces, Firebase saving and review history after reload.
- The earlier content release updated through the app's update notice with existing progress preserved.
- The previous eight Firestore emulator access-rule tests passed in GitHub Actions. All nine now pass for this release, including namespaced IDs; enrollment and isolation requirements remain unchanged.

## Release 0.3 hosted acceptance

- GitHub Actions run 50668241979 succeeded (commit eba38561db142200affc2ce5d00fd1cf6bc37106), including all 35 app tests, content checks, nine Firestore emulator tests, production/cache checks and Pages deployment.
- The ninth emulator test verified namespaced IDs, learner isolation and rejection of malformed identifiers. Matching live rules were published on 20 December 2026 at 11:17 am Pacific; only the allowed problem-ID format changed.
- Live Chrome showed Version 0.3 with one assigned course, 84 problems and all four sections. The app update flow and subsequent reload succeeded with server-confirmed Saved to cloud status.
- Adrit’s progress remained ten distinct ideas, eight confident unassisted and ten check-ins before/after the upgrade and after another reload. Acceptance added no review ratings.
- A five-problem Section C round showed a neutral Quick problem front with no topic label or answer. Revealing displayed the answer, explanation, graph and topic; leaving without rating added no progress.
- Kavya still showed an empty library. Multi-course behavior was verified with test fixtures only; no unfinished subjects were added to production.
- Desktop Chrome’s library layout was visually checked. Physical phones/tablets, actual offline sessions and concurrent-device behavior remain in the acceptance list below.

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
