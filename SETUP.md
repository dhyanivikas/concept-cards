# Owner setup and publication

Live: https://dhyanivikas.github.io/concept-cards/. Source: https://github.com/dhyanivikas/concept-cards. Firebase project `concept-cards-family` is configured on Spark, no cost, with Google sign-in, Standard Firestore in nam5, published access rules and the Pages authorized domain. Parent sign-in and cloud saving are verified. The children are not enrolled yet, as requested.

The owner approved Firebase terms and the support contact during setup. No billing account is attached. The instructions below support future maintenance or a new deployment. See TEST_REPORT.md for verification limits.

## 1. Create an owner-controlled Firebase project

1. Open the Firebase console under the parent's Google account.
2. Create a new project, for example `Concept Cards Family`. Choose a unique project ID.
3. Keep the project on **Spark**. Do not attach a billing account or enable paid services. Google Analytics is unnecessary for this app.
4. Register a Web app. Copy only the browser web configuration into `public/firebase-config.json`, following `firebase-config.example.json` at the repository root.
5. Never add a service-account JSON file, admin private key, access token, or GitHub credential to the repository. Browser Firebase configuration identifies the project; rules protect its data.

## 2. Configure authentication and Firestore

1. Enable the Google sign-in provider in Firebase Authentication. Supply the project's support contact when requested.
2. Create a Cloud Firestore database in Standard edition. Choose a suitable US location; creation location is difficult to change later.
3. Start with production/closed access and publish the exact `firestore.rules` from this project. Do not use open test-mode rules.
4. Add the eventual GitHub Pages host, such as `OWNER.github.io`, to Authentication's authorized domains. Add `localhost` explicitly if testing locally; it may not be present by default in a new project.
5. The app uses Google popup sign-in, avoiding redirect-storage assumptions on static hosting. Test it on the actual phones/tablets, including installed mode. If popups are blocked, allow the sign-in window; do not broaden OAuth scopes.

Rules can also be deployed with an authenticated Firebase CLI after selecting the intended project:

```sh
firebase deploy --only firestore:rules --project YOUR_PROJECT_ID
```

## 3. Enroll the family

Preferred: create a private `enrollments` document whose ID is the lowercase Google email. Set `role: "parent"` for the owner, or `role: "learner"` and `profileId: "adrit"` or `"kavya"` for a child. Email access requires a verified Google email. Do not publish this list. The parent is already enrolled; defer children until their emails are supplied.

Alternatively, enroll by UID. Each person signs in once. An unenrolled account can open Settings and expand **Show my account ID for family setup**. Alternatively, the owner can obtain the UID from Firebase Authentication's Users list.

Using the Firebase console as owner, create the following documents in the `members` collection:

| Document ID | Fields |
| --- | --- |
| Parent's Authentication UID | `role: "parent"` |
| Adrit's Authentication UID | `role: "learner"`, `profileId: "adrit"` |
| Kavya's Authentication UID | `role: "learner"`, `profileId: "kavya"` |

Do not put this membership list in the public source. Clients cannot create or change their membership. Sign out and back in after first enrollment. A parent can review either learner; each child sees only their own cloud learner space.

## 4. Run security-rule tests before exposing real progress

The security suite now has nine tests, including namespaced problem IDs for new courses. Re-run it when rules change; publish the matching `firestore.rules` before using a new course.

For the pinned Firebase 11 SDK, install the compatible v4 rules-testing package and an appropriate Firebase CLI in a normal development environment:

```sh
npm install --save-dev @firebase/rules-unit-testing@4 firebase-tools
npx firebase emulators:exec --only firestore --project demo-concept-cards "node --test tests/rules.emulator.mjs"
```

The CLI/emulator may require an updated Java runtime. The `demo-` project and localhost emulator configuration keep these tests separate from production.

Verify anonymous and unenrolled denial, learner isolation, parent access, rejected role escalation, valid event writes, identical replay, and rejected history edits/deletes. Rules tests must pass before treating cloud access control as verified.

## 5. Create the GitHub repository

1. Create a public repository in the parent's account, for example `concept-cards`.
2. Add the source files including `package-lock.json` and `.github/workflows/pages.yml`. Do not upload `node_modules`, `.test-build`, caches, or local preview outputs.
3. Include the completed browser `public/firebase-config.json` so the deployed website can connect to the intended backend.
4. In repository Settings → Pages, choose **GitHub Actions** as the deployment source.
5. Push to `main`. The workflow installs dependencies, runs tests and content validation, builds, and publishes the `dist` directory.

The application uses relative asset paths so a project URL such as `https://OWNER.github.io/concept-cards/` works without a paid domain.

## 6. Live acceptance checks

- Sign in on Adrit's laptop; review one card with and one without a hint.
- Sign in as Adrit on a phone; verify the same history, confidence, and next-review state.
- Review different cards on both devices concurrently; verify neither review disappears.
- Go offline on one device; review a card; reconnect and wait for cloud confirmation; check the other device.
- Reopen offline after a successful signed-in session; verify cached review access and a truthful pending-sync status.
- Verify Kavya cannot read Adrit's history, and an unenrolled account cannot access either learner.
- Verify the parent can select both learners.
- Test Google sign-in on the actual Android/iOS/ChromeOS devices used by the family.
- Install to the home screen where supported. Verify offline equations and diagrams after a first online load.
- Publish a small wording correction with an unchanged card ID; verify progress survives the update.
- Verify an old app release can be restored by reverting the source commit and republishing. Keep cloud rules consistent with the active app.
- Confirm Firebase still says Spark, no billing is linked, and usage is within free quotas.

## Ongoing operation

Review Firebase usage occasionally. Follow CONTENT_GUIDE.md to add original content and learner assignments through pull requests. Keep backups of review history. As histories become large, prioritize per-card summaries and IndexedDB over adding more unbounded history listeners.

## Production browser key restrictions

The production key now has HTTP-referrer restrictions for the Pages host and the project sign-in helper, with four allowed Firebase APIs. See SECURITY.md for the exact configuration and its limits. Browser key visibility is expected; private progress still requires authenticated family enrollment under Firestore rules. Use emulators or a separate development key for localhost.
