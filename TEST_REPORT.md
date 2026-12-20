# Verification report — release 0.1

Verified 20 December 2026.

## Passed

- GitHub Actions run 50586535768: build and GitHub Pages deployment succeeded. Live app: https://dhyanivikas.github.io/concept-cards/.
- Production TypeScript check and Vite build.
- 16 automated interaction/progress tests and content validation: 84 unique cards across 21 skills, with all 154 delimited math expressions validated by KaTeX.
- The CI step testing learner isolation with the Firestore emulator passed; the suite contains eight tests covering anonymous/unenrolled denial, learner separation, parent access, verified-email enrollment, event validation and immutable/idempotent writes.
- Real Chrome Google sign-in with the owner's enrolled account succeeded. Parent access to both Adrit and Kavya workspaces works.
- Live hinted review of A1-1 saved successfully. Firebase console confirmed the review document, rating unsure and usedHint true. The app returned to one explored idea and Saved to cloud after reloading.
- Desktop appearance inspected in Chrome at 1736 px wide, with no horizontal document overflow.
- Live Firebase rules published from the repository rules. Spark/no-cost status confirmed. Only the parent is enrolled; children are intentionally deferred.

## Not yet verified

- Automatic synchronization between separate physical devices and concurrent/offline reconciliation through the production backend.
- Actual phone/tablet layouts and touch behavior. The viewport override API did not change the Chrome app's measured dimensions; no mobile visual pass is claimed.
- Android/iOS installation, offline service-worker operation, upgrade/rollback behavior and screen-reader usability.

The DOM tests verify interaction logic rather than CSS/device compatibility. One sample hinted review remains in Adrit's live history from acceptance testing. Confidence check-ins are self-reports, not IXL scores or mastery assessments.

## Build maintenance

The original offline-generated lockfile contains incomplete native optional-package entries on Linux. The current CI workflow regenerates a portable lockfile before npm ci and uploads it as an artifact. Build/deployment are working, but retrieving and committing that corrected lockfile and removing the regeneration step remains maintenance work for reproducible installs.
