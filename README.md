# Concept Cards

A mobile-friendly family revision app. Original simple problems are aligned to Algebra 2 sections A–D in IXL; this project is independent of IXL and does not connect to IXL accounts or scores.

## Release 0.3

- Per-course content modules, permanent problem identities and per-learner course assignments. Course content downloads when opened; metadata drives course and section navigation.
- Adrit and Kavya learner spaces; Adrit has 84 problems across four sections (21 internally tagged skills), and Kavya has a ready-to-grow empty library.
- Section-only reviews with a choice of 5, 6, 7 or 8 simple problems. Each round draws and shuffles a fresh mix, spreading selection across internal topic groups. Fronts show a neutral title and the problem; hints are optional, and answers explain the key step.
- Honest confidence check-ins and simple spaced repetition. Hinted answers never count as unassisted confidence, even if the hint is hidden before answering.
- Google sign-in and Firebase Firestore integration for private, cross-device review history.
- Local outbox, idempotent immutable review events, offline review, explicit pending/saved status, and progress backup/restore.
- Responsive layouts, keyboard-accessible controls, installable web-app manifest, bundled math fonts, offline cache, and user-triggered release updates.
- GitHub Pages publication workflow. No runtime AI, server functions, subscriptions, or payment method required for the intended setup.

Live family deployment: https://dhyanivikas.github.io/concept-cards/. Parent Google sign-in and cloud saving have been verified; children will be enrolled later. See `TEST_REPORT.md` for device-testing limits.

For a new deployment, cloud synchronization is **not enabled until the owner's Firebase project, rules, authorized domains, and learner memberships are configured**. Without configuration the app labels itself as a local preview. Preview reviews are never silently uploaded into a signed-in learner's account.

## Local development

Use Node 24 or newer and npm.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run check:content
npm run build
npm run preview
```

`npm test` runs progress tests and simulated DOM interaction tests. It does not claim that a real browser, phone, or production Firebase instance has been tested.

For a standalone, intentionally local-only preview:

```sh
node scripts/preview-file.mjs
```

Open `preview/concept-cards-preview.html`. This file embeds its dependencies and fonts. It does not provide cloud sign-in, service-worker installation, or cross-device syncing.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/content/<course>/manifest.ts` | Course, subject, section and topic metadata |
| `src/content/<course>/problems.ts` | One course’s original problems and diagrams |
| `src/curriculum.ts` | Course registry, profiles and learner assignments |
| `src/identity.ts`, `src/catalog.ts` | Permanent identities and curriculum validation |
| `src/courseLoader.ts`, `src/useCourse.ts` | Lazy loading, validation, retry and stale-load protection |
| `src/progress.ts` | Validation, merge, random section sampling, scheduling, backups |
| `src/cloud.ts` | Google sign-in, membership checks, cloud event subscriptions |
| `src/useReviews.ts` | Per-account local backup, outbox, synchronization state |
| `src/App.tsx` | Study interface and learner flows |
| `firestore.rules` | Server-enforced enrollment and learner isolation |
| `scripts/finish-build.mjs` | Versioned offline cache generation |
| `.github/workflows/pages.yml` | Checks and Pages deployment |
| `SETUP.md` | Owner setup and deployment instructions |
| `TEST_REPORT.md` | Checks run and outstanding verification |

## Maintain the content

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md) for adding problems, sections, courses and assignments. Existing Algebra 2 IDs remain unchanged. New courses prefix each local problem ID with a permanent course ID, so courses can reuse labels without mixing progress. Keep course IDs, local problem IDs and their concept associations stable when editing wording. `src/cards.ts` is only a compatibility re-export; edit `src/content/algebra2/problems.ts` instead.

Keep prompts short, with small numbers and one core idea per problem. Each item has an internal topic, optional hint, answer, short explanation and takeaway. Topic names are hidden until the answer is revealed; the front title stays neutral. Set `graphOnFront` only when a diagram is part of the question. Math uses paired dollar delimiters; write prices in words to avoid accidental math delimiters.

A section needs at least five unique problems to start a round. The current bank has 36 in A and 16 each in B–D. Sessions sample topic groups in shuffled rounds, choose random problems without replacement, and shuffle the resulting order. This spreads coverage without following the topic list. A fresh random session can include problems from earlier sessions; no cross-session no-repeat guarantee is made.

Use original explanations and examples. Do not copy IXL question banks. Run content checks and review every new mathematical claim before publishing. Update the course manifest’s declared `problemCount` when expanding a bank. The shared checks discover registered courses automatically.

A child can propose changes in a pull request; a parent can review and merge them. Merging to `main` runs the checks and publishes through GitHub Pages when Pages has been enabled.

## Progress behavior and limits

The default schedule is 10 minutes after “revisit”; 1 day for uncertain or hinted answers; and 1, 3, 7, 14, then at most 30 days for successive confident unassisted answers. This is a simple revision heuristic, not a validated measure of mastery. These dates remain progress reminders. Section sessions deliberately use fresh random selection instead of sorting by due date or identifier. The exact open problem and unfinished queue do not synchronize across devices.

Each review has a unique ID. Repeated transmission does not create another attempt. Different devices' reviews are merged deterministically by their recorded time and ID. Keep device clocks reasonably accurate. This release synchronizes review history and schedules, not the exact open card or navigation position of an unfinished session.

Open each assigned course online once after an app update to cache its current problem bank. A course never opened on that release may require a connection.

Offline reviews appear on other devices only after uploading. Leave the app open online until it says “Saved to cloud.” Do not clear browser data while unsent reviews are pending. Export a backup if local storage becomes unavailable. Backups are tied to a learner profile and preserve existing reviews when restored.

This release streams a learner's review history and keeps a local browser backup. That is suitable for the initial family deployment, but history grows over time: monitor Firestore reads and browser storage as usage grows. For a much larger or multi-year library, introduce per-card cloud summaries and paged history, with IndexedDB caching, before approaching quotas. The static learning content is separate from learner storage so this can evolve without rewriting the decks. Adding cards does not create Firestore review documents until someone reviews them. Course counts and progress panels refer to the selected course; backups preserve all courses for that learner. Assignments organize the public content library; private review authorization remains enforced by Firebase enrollment rules.

## Privacy and costs

The app and learning content are public on free GitHub Pages. Firebase stores account-to-profile membership and review records; it does not require names, emails, or grades inside progress documents. A parent's account can access both profiles. A learner can access only their assigned profile. UI profile selection is not the authorization boundary; Firestore rules are.

Browser backups remain on a device and are not an encrypted vault. Sign out after syncing when sharing a device, and protect the operating-system account. Existing locally cached history can remain available to the same authenticated account offline; enrollment is checked again when reconnecting.

Use Firebase Spark without attaching billing. Usage above a quota can interrupt service instead of charging automatically. Do not enable Blaze, paid cloud services, or live AI APIs as part of this setup. Review current provider terms and limits when changing the deployment.

See [SECURITY.md](SECURITY.md) for production browser-key restrictions, private-data authorization and the limits of client-side key visibility.
