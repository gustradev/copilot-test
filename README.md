# Pecalang.com demo prototype

A front-end-only community safety prototype with fictional data. SOS,
patrol, reports, notifications, and payments do **not** contact real
people or services. Do not enter real personal or payment information.

## Run locally

```sh
npm ci
npm run dev
```

Choose any demo role on the welcome screen. Use **Profil & pengaturan**
to switch roles or reset demo data. The language selector is available on
the welcome screen and in the app. Indonesian is the initial language.
The Balinese resource currently uses Indonesian fallback text wherever a
translation needs review by a fluent speaker.

```sh
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run preview
```

Deploy `dist/` at the origin root. Configure the static host to fall back
to `index.html` for navigation requests. The service worker is registered
in production builds; after the first successful online visit it caches
the application shell for offline use. Demo data and language preferences
are stored in the browser's local storage.

## Prototype scope

The prototype includes role-aware navigation, demo report creation and
review, two-step SOS simulation, a patrol/checkpoint simulation,
notifications, announcements, a fictional digital card, a contribution
simulation, and community information screens. These are local-only
interactions, not authentication or a security boundary.

This is not yet the complete usability-testing specification. In
particular, onboarding and account recovery, visitor registration,
assignment management, full CRUD and audit trails, payment outcome
variants, detailed analytics, offline sync queues, and several other
module workflows are not implemented. Some supporting screens contain
only illustrative summaries. Basa Bali copy requires fluent-speaker
review and currently falls back substantially to Indonesian. No
photography is included. Complete these workflows and conduct full
multilingual and accessibility testing before using the prototype for
the full set of requested usability journeys.
