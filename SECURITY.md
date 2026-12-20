# Security and browser Firebase configuration

The static application and learning content are public. The Firebase `apiKey` in the browser configuration identifies the project; it is not a service-account private key and does not authorize access to private learning records. Anyone loading the site can see this browser configuration. Build-time environment variables do not make client-delivered values secret.

## Production key restrictions

Configured in Google Cloud on 20 December 2026:

| Setting | Allowed values |
| --- | --- |
| Website origins | `https://dhyanivikas.github.io` and `https://concept-cards-family.firebaseapp.com` |
| Referrer entries | Each origin above, plus its `/*` path form |
| API services | Cloud Firestore API, Firebase Management API, Identity Toolkit API, Token Service API |

The Firebase host is the project's Google sign-in helper. Do not allow arbitrary `*.github.io`, arbitrary Firebase projects, or unrelated APIs such as Gemini Developer API, Maps or Cloud SQL Admin. Localhost is not allowed by this production browser key; use Firebase emulators or a separate appropriately restricted development configuration.

These restrictions are configured on the key itself. Deploying or checking out source does not recreate them. Record and verify the same restrictions when replacing a key or Firebase project.

## Private data authorization

- Google sign-in is required, followed by a private family enrollment check.
- Firestore rules enforce parent access and per-learner isolation on the server. A client cannot enroll itself or change its role.
- Review records have validated fields and immutable IDs. Identical retries are permitted; editing or deleting history is denied.
- Deny-by-default rules protect all unspecified paths. Never switch to open test-mode rules.
- No service-account JSON, private key, OAuth client secret or administrative credential belongs in this repository.

HTTP-referrer restrictions are an abuse-reduction measure, not proof of user identity or a substitute for Firestore rules. Firebase App Check is not configured in this release; it is a separate future hardening layer. The key is intentionally public and must not be described as a hidden secret or as impossible to misuse.

## Validation and maintenance

After restrictions change, test a fresh Google sign-in, loading private progress, and saving/reloading a review from the actual Pages app. Restriction changes can take up to five minutes to propagate. Run the Firestore emulator authorization tests whenever rules change.

GitHub may identify the browser key as a Google API key. Confirm it is this intentionally public Firebase key and review its restrictions before classifying the alert; never apply that reasoning to an actual secret. No raw key value is needed in an alert comment or security report.

References:
- https://firebase.google.com/docs/projects/api-keys
- https://docs.cloud.google.com/api-keys/docs/add-restrictions-api-keys

## Verification on 20 December 2026

The Cloud console showed persisted HTTP-referrer restrictions and the four API services listed above. A fresh Google sign-out/sign-in succeeded. Existing nine check-ins remained available. One additional Section C check-in (Nearly there, C4-2) was server-confirmed and remained present after reload, producing ten total check-ins with eight confident unassisted. This is a test review, not a new child assessment.

GitHub secret-scanning alert #1 was reviewed and closed as a false positive with a rationale explaining intentional Firebase browser configuration and the applied restrictions. The key was not marked revoked or rotated. Secret scanning remains enabled. No credential values are reproduced in this note.

Settings were verified and authorized workflows exercised; no claim is made that HTTP referrers provide cryptographic proof of app identity or that a full intrusion/access-log audit was performed.
