# Release checkpoint

Live app: https://dhyanivikas.github.io/concept-cards/
Repository: https://github.com/dhyanivikas/concept-cards
Firebase: concept-cards-family, Spark, no billing attached. Parent is enrolled; children are deliberately deferred until the owner supplies their Google emails.

Release 0.3 separates course metadata/content, lazy-loads problem banks and assigns courses per learner. Adrit retains Algebra 2’s 84 original problems; Kavya remains unassigned. Existing problem identities and backup schema are preserved. New courses receive namespaced IDs. Sessions remain randomized, 5–8 problems, with neutral front titles and hints only when requested.

Local validation: 35 tests, all 84 legacy identity/concept associations, content/195-math-expression checks and a production build with simulated service-worker cache checks. Hosted run 50668241979 and live Chrome acceptance passed, with all ten existing check-ins preserved. Matching Firebase rules are published. See TEST_REPORT.md for details and outstanding physical-device checks. See CONTENT_GUIDE.md for expansion instructions.

Next: add reviewed content/subjects when requested, enroll children when their emails are supplied, test physical phones/tablets and concurrent/offline synchronization. At larger history sizes, add paged events, per-problem cloud summaries and IndexedDB caching.

Separate maintenance: retrieve/commit the portable lockfile artifact and remove CI regeneration. A prior automated artifact download stalled; do not blindly retry it.

Browser key hardening is already complete: four Firebase APIs and two exact production origins with wildcard-path counterparts. See SECURITY.md. Production has ten check-ins after the earlier C4-2 security verification. This curriculum upgrade should add no production review ratings.
