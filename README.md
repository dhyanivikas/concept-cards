# Concept Cards

A mobile-friendly family revision app. Original conceptual cards are aligned to Algebra 2 sections A–D in IXL; this project is independent of IXL and does not connect to IXL accounts or scores.

## Release 0.1

- Adrit and Kavya learner spaces; Adrit has 84 cards across 21 skills, and Kavya has a ready-to-grow empty library.
- Topic and skill browsing, eight-card quick reviews, short concept cues, optional hints, and flip-to-read refreshers with intuition and tiny examples. Mathematical notation and accessible SVG diagrams support the backs.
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
| `src/cards.ts` | Reviewed card content and graph descriptions |
| `src/curriculum.ts` | Profiles, sections, and IXL skill mapping |
| `src/progress.ts` | Validation, merge, review queue, scheduling, backup validation |
| `src/cloud.ts` | Google sign-in, membership checks, cloud event subscriptions |
| `src/useReviews.ts` | Per-account local backup, outbox, synchronization state |
| `src/App.tsx` | Study interface and learner flows |
| `firestore.rules` | Server-enforced enrollment and learner isolation |
| `scripts/finish-build.mjs` | Versioned offline cache generation |
| `.github/workflows/pages.yml` | Checks and Pages deployment |
| `SETUP.md` | Owner setup and deployment instructions |
| `TEST_REPORT.md` | Checks run and outstanding verification |

## Maintain the content

Keep existing card IDs unchanged when correcting wording. Add cards through the `skill()` groups in `src/cards.ts`. Each card has a short concept cue, optional-use hint, core idea, intuition/example, takeaway or pitfall, and curriculum skill. Keep each front to one concept, without requiring a calculation. Use short lines on the back, with roughly 20–55 words in total. Diagrams belong with the refresher. Math uses paired dollar delimiters; write prices in words so that they cannot be mistaken for math delimiters.

Use original explanations and examples. Do not copy IXL question banks. Run content checks and review every new mathematical claim before publishing. Update the expected release counts in `scripts/check-content.mjs` and the version label when expanding the library.

A child can propose changes in a pull request; a parent can review and merge them. Merging to `main` runs the checks and publishes through GitHub Pages when Pages has been enabled.

## Progress behavior and limits

The default schedule is 10 minutes after “revisit”; 1 day for uncertain or hinted answers; and 1, 3, 7, 14, then at most 30 days for successive confident unassisted answers. This is a simple revision heuristic, not a validated measure of mastery. A quick review prioritizes due cards, then unseen ideas, then future-due cards when more cards are needed.

Each review has a unique ID. Repeated transmission does not create another attempt. Different devices' reviews are merged deterministically by their recorded time and ID. Keep device clocks reasonably accurate. This release synchronizes review history and schedules, not the exact open card or navigation position of an unfinished session.

Offline reviews appear on other devices only after uploading. Leave the app open online until it says “Saved to cloud.” Do not clear browser data while unsent reviews are pending. Export a backup if local storage becomes unavailable. Backups are tied to a learner profile and preserve existing reviews when restored.

This release streams a learner's review history and keeps a local browser backup. That is suitable for the initial family deployment, but history grows over time: monitor Firestore reads and browser storage as usage grows. For a much larger or multi-year library, introduce per-card cloud summaries and paged history, with IndexedDB caching, before approaching quotas. The static learning content is separate from learner storage so this can evolve without rewriting the decks.

## Privacy and costs

The app and learning content are public on free GitHub Pages. Firebase stores account-to-profile membership and review records; it does not require names, emails, or grades inside progress documents. A parent's account can access both profiles. A learner can access only their assigned profile. UI profile selection is not the authorization boundary; Firestore rules are.

Browser backups remain on a device and are not an encrypted vault. Sign out after syncing when sharing a device, and protect the operating-system account. Existing locally cached history can remain available to the same authenticated account offline; enrollment is checked again when reconnecting.

Use Firebase Spark without attaching billing. Usage above a quota can interrupt service instead of charging automatically. Do not enable Blaze, paid cloud services, or live AI APIs as part of this setup. Review current provider terms and limits when changing the deployment.
