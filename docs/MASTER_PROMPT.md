# MASTER PROMPT --- PECALANG.COM PWA UI/UX PROTOTYPE

## Grok Agent → GitHub Copilot (connected) → Staging Repository

**Objective:** Build a complete, polished, mobile-first Pecalang.com
Progressive Web App (PWA) front-end prototype in the existing **staging
repository**. The purpose is usability testing: users must be able to
explore the product, navigate every module, complete realistic flows,
and experience believable interactions using mock data and mock APIs.
This is a **front-end-only prototype**. Do not connect to production
services, real databases, payment gateways, emergency dispatch, or live
government/security systems.

------------------------------------------------------------------------

## 1. Your role and execution rules

You are the Grok orchestration agent. GitHub Copilot is already
connected in the development environment.

1.  First inspect the staging repository: directory structure,
    framework, package manager, existing routes, components, design
    system, assets, scripts, and current git status.
2.  Use the connected Copilot as the coding assistant to implement the
    work directly in the repository. Do not merely describe what should
    be built.
3.  Respect the existing stack and conventions. Do not replace the
    framework or rewrite working infrastructure without a clear
    technical reason.
4.  Before editing, identify what already exists and make a concise
    implementation plan. Then execute the plan in manageable stages.
5.  Preserve existing work. Never delete or overwrite unrelated files,
    credentials, environment files, user data, or existing features.
6.  Do not expose secrets or print `.env` values. Do not commit, push,
    deploy, or change remote settings unless explicitly authorized.
7.  Run the available lint, type-check, tests, and production build. Fix
    issues caused by your changes.
8.  If a command or tool is unavailable, use a safe alternative and
    report the limitation. Do not claim a task succeeded unless you
    verified it.
9.  Keep the app runnable throughout implementation. Avoid leaving
    broken routes, placeholder buttons, dead links, or unfinished
    screens.
10. Work autonomously on reasonable UI decisions. Ask only if a
    genuinely blocking decision cannot be inferred from the repository
    or this brief.

**Repository target:** the currently opened staging repository. Confirm
its actual root path before running commands. Do not guess a repository
URL or create a second repository.

------------------------------------------------------------------------

## 2. Product vision

Pecalang.com is a digital platform supporting the work of Balinese
traditional community security (Pecalang), Desa Adat, Banjar, residents,
visitors/tamiu, and partner organizations.

The prototype should feel like a credible, production-quality civic
safety and community operations application---not a generic admin
template.

### Core product principles

-   Mobile-first, because Pecalang members and residents will primarily
    use phones.
-   Clear, calm, trustworthy, accessible, and fast.
-   Respect Balinese adat structures, local terminology, and community
    governance.
-   Separate permissions and experiences by user role.
-   Make safety actions obvious, but prevent accidental panic-button
    activation.
-   Make every module discoverable and every important interaction
    testable.
-   Use realistic fictional data, clearly marked as demo/mock data.
-   Design for responsive mobile, tablet, and desktop layouts.
-   Support Indonesian as the primary UI language. Structure text so
    English can be added later; include a language switch UI if
    practical.
-   Avoid implying that a demo SOS, patrol, report, payment, or
    notification reaches a real person or system.

------------------------------------------------------------------------

## 3. Design direction and quality bar

Create a distinctive visual identity for Pecalang.com.

### Visual style

-   Premium civic-tech product, contemporary and professional.
-   Strong information hierarchy, generous whitespace, consistent
    spacing, rounded but restrained surfaces.
-   Deep navy/charcoal or forest-green foundations with a disciplined
    accent palette inspired by Bali; use red only for danger/emergency
    states.
-   High-contrast text and controls; never rely on color alone to
    communicate status.
-   Use a consistent icon family. Avoid emoji as primary interface
    icons.
-   Use subtle transitions, skeletons, empty states, confirmation
    dialogs, and toast feedback.
-   Avoid clutter, excessive gradients, oversized cards, and dashboard
    widgets that do not help users act.
-   Use realistic maps/placeholders where live maps are unavailable; do
    not invent live location data.
-   Create reusable design tokens for color, typography, spacing, radii,
    shadows, and status states.

### UX requirements

-   Mobile bottom navigation for primary app areas, with a clear "More"
    or module navigation pattern.
-   Responsive desktop sidebar/navigation.
-   Thumb-friendly controls and safe-area support.
-   Clear page titles, breadcrumbs where useful, active states, back
    navigation, and contextual actions.
-   Forms must have labels, validation, helpful errors, success states,
    and cancel paths.
-   Destructive actions require confirmation.
-   Loading, empty, error, offline, and permission-denied states must be
    designed.
-   Accessibility: semantic elements, keyboard support, focus states,
    sufficient contrast, and accessible labels.
-   Do not use tiny text or dense tables on mobile; convert tables into
    readable cards or responsive layouts.

------------------------------------------------------------------------

## 4. Roles, accounts, and permission-aware experiences

Build a demo role switcher or demo login so testers can inspect each
role without a real authentication backend.

Include these roles:

1.  **Warga / Resident**
    -   View community safety information.
    -   Use "Saya Khawatir" / SOS demo flow.
    -   Submit reports and view report status.
    -   View announcements, events, and local contacts.
    -   View their digital Tamiu/resident card demo where relevant.
    -   View community contribution/payment history as mock data.
2.  **Pecalang Member**
    -   View assigned area and duty status.
    -   Start/end patrol.
    -   View assigned patrol routes and checkpoints.
    -   Scan or simulate QR/barcode checkpoint verification.
    -   Submit patrol notes, photos (mock upload), and incident reports.
    -   Receive and acknowledge mock alerts.
    -   View patrol history and personal activity.
3.  **Kepala Pecalang / Patrol Coordinator**
    -   View team and operational dashboard.
    -   Manage member assignments and duty schedules.
    -   Create and assign patrol areas, routes, and checkpoints.
    -   Monitor patrol progress and missed checkpoints.
    -   Review incidents and reports.
    -   Publish operational instructions and announcements.
4.  **Bendesa Adat / Desa Adat Administrator**
    -   View Desa Adat overview and safety analytics.
    -   Manage Banjar and area records.
    -   Review Pecalang team information and reports.
    -   View resident/tamiu summaries and community program information.
    -   Manage announcements, events, and local business directory.
    -   View contribution and funding summaries, with clear mock-data
        labels.
5.  **Banjar Administrator**
    -   Manage Banjar profile, members, local announcements, and area
        information.
    -   Review local reports and contributions.
    -   View relevant Pecalang assignments and community contacts.
6.  **Tamiu / Visitor**
    -   View visitor safety guidance and local rules.
    -   View digital Tamiu card demo.
    -   Access emergency information and trusted contacts.
    -   Submit a concern/report through a safe demo flow.
    -   View local services and community information.
7.  **Platform Super Admin**
    -   View platform-wide demo overview.
    -   Manage Desa Adat, Banjar, organizations, users, roles, and
        access.
    -   Review audit activity and system configuration.
    -   View platform analytics and support queue.

Permissions must be reflected in navigation and actions. A role should
not see or be able to invoke another role's restricted controls. Provide
seeded demo accounts or a role selector with clear demo labels.

------------------------------------------------------------------------

## 5. Complete module inventory

Implement all modules below as navigable, usable front-end screens.
Where a module is not relevant to a role, hide it or show a
permission-safe explanation.

### A. Authentication and onboarding

-   Welcome / landing screen.
-   Demo login and logout.
-   Role selection / demo account switcher.
-   Forgot-password visual flow (mock only).
-   OTP verification visual flow (mock only).
-   Profile setup and onboarding.
-   Terms, privacy, and consent screens.
-   Session-expired and access-denied states.

### B. Home and dashboards

-   Role-specific home dashboard.
-   Quick actions.
-   Alerts and announcements.
-   Summary statistics.
-   Recent activity.
-   Duty/patrol status.
-   Report status.
-   Community safety tips.
-   Dashboard filters and date ranges using mock data.

### C. Saya Khawatir / SOS

-   Prominent emergency concern action.
-   Explain what the demo does before activation.
-   Press-and-hold or two-step confirmation to avoid accidental
    activation.
-   Select concern type: merasa tidak aman, gangguan, membutuhkan
    bantuan, kondisi darurat, or other.
-   Optional location-sharing simulation and location permission UI.
-   Add short description and optional mock photo.
-   Show a simulated request ID and status timeline.
-   Show nearby demo responder cards without implying real dispatch.
-   Cancel/close flow with confirmation and reason.
-   Emergency guidance and local emergency contact information as
    editable mock content.
-   Clearly label every screen: **SIMULASI --- tidak mengirim bantuan
    nyata**.

### D. Patrol operations

-   Patrol overview.
-   Start patrol and end patrol.
-   Select assigned area/shift.
-   Patrol route and checkpoint list.
-   Map view with fictional/mock points.
-   QR/barcode checkpoint scanner simulation (manual code entry
    fallback).
-   Checkpoint success/failure states.
-   Patrol timeline and progress.
-   Missed checkpoint explanation and follow-up.
-   Patrol notes and incident creation.
-   Mock photo attachment preview.
-   Patrol history and detail.
-   Supervisor live-monitoring simulation with mock status updates.
-   Offline patrol queue simulation and later-sync status.

### E. Area, Desa Adat, and Banjar management

-   Desa Adat directory and detail.
-   Banjar directory and detail.
-   Security area / wilayah pengamanan management.
-   Area boundaries shown as illustrative mock maps.
-   Assign area manager / Kepala Pecalang.
-   Assign members and patrol points.
-   Area status, member count, and activity summary.
-   Create/edit/archive flows with confirmation.
-   Search, filter, and sorting.

### F. Member and team management

-   Pecalang member directory.
-   Member profile and status.
-   Role and permission display.
-   Team assignment.
-   Duty schedule and shift management.
-   Availability/status controls.
-   Invite/add member mock flow.
-   Edit member and deactivate member confirmation.
-   Member activity and patrol history.

### G. Reports and incident management

-   Create report.
-   Report categories and severity.
-   Location, date/time, description, and optional mock attachments.
-   Report list with search and filters.
-   Report detail and status timeline.
-   Assign reviewer/responder (mock).
-   Add internal notes.
-   Escalate, resolve, reject, or request more information.
-   Report history and audit trail.
-   Privacy-aware display of personal information.

### H. Alerts, notifications, and communication

-   Notification center.
-   Read/unread states.
-   Alert categories and priority.
-   Notification preferences.
-   Announcement feed.
-   Create/edit/publish announcements for authorized roles.
-   Target audience selection by Desa Adat, Banjar, role, or all demo
    users.
-   Message detail and acknowledgement.
-   In-app inbox/message thread mock UI.
-   Do not implement real SMS, WhatsApp, email, or push delivery.

### I. Digital Tamiu / resident card

-   Digital card screen with fictional identity.
-   QR code visual (demo only; not a valid credential).
-   Card status and expiry.
-   Visitor registration mock flow.
-   Host / destination details.
-   Check-in and check-out simulation.
-   Card history and verification screen.
-   Privacy notice and consent.
-   Never represent a generated mock QR as a real identity credential.

### J. Community contributions and payment UI

-   Contribution overview.
-   Monthly contribution plan mock screen.
-   Amount and purpose breakdown.
-   Payment method selection UI using fictional options.
-   Payment pending/success/failed states.
-   Receipt detail and transaction history.
-   Banjar / Desa Adat funding summary.
-   Sponsorship and local-business support overview.
-   Clearly state that no payment is processed and no gateway is
    connected.
-   Do not collect real card, bank, PIN, or payment credentials.

### K. Local business and tourism directory

-   Local business listing.
-   Business detail, category, contact, operating information, and
    location placeholder.
-   Search and category filters.
-   Sponsored/partner label.
-   Submit business listing mock flow.
-   Visitor-friendly local information and community guidelines.
-   Use fictional demo listings, not fabricated real endorsements.

### L. Events and community information

-   Community calendar.
-   Event list and detail.
-   Event creation/editing for authorized roles.
-   RSVP/attendance simulation.
-   Community rules, safety guidance, and FAQ.
-   Nyepi / local event information as editable demo content, avoiding
    unsupported claims.

### M. Analytics and reporting

-   Patrol activity and checkpoint completion.
-   Report volume and status.
-   Response workflow metrics (clearly simulated).
-   Member activity.
-   Area / Banjar / Desa Adat comparisons.
-   Contribution summaries.
-   Date filters and export-preview UI.
-   Charts must use mock data and disclose that they are illustrative.

### N. Admin and platform settings

-   User and role management.
-   Organization / Desa Adat / Banjar management.
-   Module access settings.
-   Notification settings.
-   General platform settings.
-   Audit log.
-   Support/help center and FAQ.
-   Data/privacy settings.
-   Language and appearance preferences.
-   Demo reset control with confirmation.

### O. Profile and personal settings

-   Profile overview and edit.
-   Avatar placeholder.
-   Contact details using fictional values.
-   Password change visual flow.
-   Notification preferences.
-   Language selection.
-   Privacy and consent.
-   Help, about, terms, and logout.

------------------------------------------------------------------------

## 6. Mock data and mock API architecture

The app must work without a backend.

### Data requirements

Seed coherent, interconnected fictional data for: - Desa Adat, Banjar,
security areas, patrol points, and routes. - Pecalang members,
coordinators, residents, visitors, and admins. - Patrol sessions,
checkpoints, incidents, reports, notifications, and announcements. -
Tamiu cards, businesses, events, contributions, and transactions. -
Audit log entries and analytics time series.

Use believable Indonesian/Balinese names and locations, but clearly
identify the data as fictional demo data. Do not use real people's
private data.

### Mock API requirements

Create a clean mock API layer rather than scattering hardcoded arrays
throughout components.

Suggested structure (adapt to the repository): - `src/mocks/data/` ---
seeded data. - `src/mocks/handlers/` --- mock endpoint handlers. -
`src/services/` --- typed service functions. - `src/types/` --- shared
interfaces and enums. - `src/hooks/` --- data and mutation hooks. -
`src/utils/` --- formatters, permissions, validation, and helpers.

Use the existing mock framework if present. Otherwise implement a
lightweight Promise-based mock service layer with realistic latency and
deterministic responses.

Provide mock endpoints/service functions for: - Authentication and
current user. - Profiles and roles. - Organizations, Desa Adat, Banjar,
and areas. - Members and assignments. - Patrol sessions and
checkpoints. - SOS requests. - Reports and incidents. - Notifications
and announcements. - Tamiu cards and visitor registration. -
Contributions and transactions. - Businesses and events. - Analytics and
audit logs.

### Interaction requirements

-   Lists must search, filter, sort, and paginate where appropriate.
-   Create/edit forms must update local mock state.
-   Status actions must update the UI and timeline.
-   Patrol start/end must update dashboard state.
-   Checkpoint scan simulation must update patrol progress.
-   SOS demo must create a mock request and status timeline only.
-   Notifications can be marked read/unread.
-   Announcements can be created and published in local state.
-   Role switching must update available navigation and permissions.
-   Payment simulation must never process real money.
-   Provide a **Reset demo data** action to restore seed state.
-   Persist demo state in local storage where appropriate, with safe
    defaults and a reset path.
-   Include loading, empty, validation, success, and failure simulation
    states.

------------------------------------------------------------------------

## 7. PWA requirements

Implement PWA capabilities using the repository's current framework and
compatible tooling.

-   Web app manifest with app name, short name, description,
    theme/background colors, and icons (use existing assets or create
    suitable local placeholders).
-   Installability where supported.
-   Service worker and sensible caching strategy for the prototype.
-   Offline fallback screen.
-   Offline indicator.
-   Simulated offline patrol/report queue and sync status.
-   Responsive viewport and mobile safe-area handling.
-   App-like navigation and touch interactions.
-   Do not cache sensitive or real user data; there is no real user data
    in this prototype.
-   Verify manifest and service worker registration in the browser/dev
    environment where possible.

If PWA tooling is already configured, extend it rather than adding a
competing implementation.

------------------------------------------------------------------------

## 8. Navigation and information architecture

Create a consistent navigation structure. Example mobile primary
navigation:

-   Beranda
-   Patroli
-   Laporan
-   Notifikasi
-   Lainnya

The "Lainnya" area should expose role-appropriate modules such as: - SOS
/ Saya Khawatir - Area - Anggota - Tamiu - Kontribusi - Direktori -
Kegiatan - Analitik - Pengaturan - Bantuan

Do not force every role into the same navigation. Use permission-aware
menus and clear module grouping. Ensure every module in the inventory
can be reached through the correct role.

------------------------------------------------------------------------

## 9. Component and implementation standards

Build reusable components, not one-off screens.

Expected shared components include: - App shell, mobile bottom
navigation, desktop sidebar, top bar. - Page header and section
header. - Buttons, icon buttons, inputs, selects, text areas, date/time
controls. - Cards, badges, status indicators, tabs, segmented
controls. - Search, filters, pagination. - Tables and mobile list
cards. - Dialogs, drawers, popovers, confirmation modals. - Toasts and
notification banners. - Skeleton loaders, empty states, error states. -
Timeline, activity feed, progress indicators. - Map placeholder and
checkpoint marker. - File/photo upload simulation. - QR/barcode scan
simulation. - Charts and analytics cards.

Technical standards: - Use TypeScript if the project already uses it. -
Reuse existing libraries where sensible. - Avoid unnecessary
dependencies. - Keep components small and composable. - Use consistent
naming and file organization. - Add form validation and clear error
messages. - Avoid console errors and React key warnings. - Do not leave
`TODO`, `FIXME`, dead controls, or "coming soon" placeholders for
modules required by this brief. - Do not fabricate real API credentials
or connect to production APIs.

------------------------------------------------------------------------

## 10. Usability testing readiness

The prototype is specifically for testing comfort, clarity, and ease of
use.

Build realistic test journeys:

### Journey 1 --- Resident safety concern

Login as Warga → open Saya Khawatir → choose concern → confirm demo →
view request timeline → return to home → view report history.

### Journey 2 --- Pecalang patrol

Login as Pecalang → view assigned area → start patrol → open route →
scan a checkpoint → add patrol note → finish patrol → inspect patrol
history.

### Journey 3 --- Coordinator assigns patrol

Login as Kepala Pecalang → view team → create/choose patrol area →
assign members → set checkpoints → publish assignment → inspect
progress.

### Journey 4 --- Incident review

Login as coordinator/admin → open incoming report → review details → add
note → change status → inspect audit timeline.

### Journey 5 --- Tamiu registration

Login as Tamiu or admin → enter visitor details → select
destination/host → generate demo card → view QR demo → simulate
check-in/out.

### Journey 6 --- Community contribution

Login as Warga → view contribution plan → choose mock payment method →
simulate pending/success/failure → view receipt and history.

### Journey 7 --- Desa Adat oversight

Login as Bendesa → inspect dashboard → view Banjar and areas → review
reports → inspect patrol analytics → publish announcement.

### Journey 8 --- Platform administration

Login as Super Admin → inspect platform dashboard → manage demo
user/role → inspect audit log → reset demo data.

All journeys must be testable end-to-end in the UI without external
services.

------------------------------------------------------------------------

## 11. QA and acceptance criteria

Do not declare completion until these checks pass:

### Functional

-   Every role can enter the app using demo access.
-   Role switching changes navigation and permissions correctly.
-   Every listed module has a real screen and meaningful interactions.
-   No primary action is inert.
-   CRUD-like flows update mock state and are visible in lists/details.
-   Search, filters, forms, dialogs, tabs, and navigation work.
-   SOS, payment, QR, location, and notification flows are clearly
    simulated.
-   Reset demo data restores initial state.

### UI/UX

-   Test at narrow mobile width first, then tablet and desktop.
-   No horizontal overflow at common phone widths.
-   Bottom navigation does not cover content.
-   Touch targets are comfortably sized.
-   Text is readable and hierarchy is consistent.
-   Empty, loading, error, and success states are present.
-   No broken icons, missing assets, or layout collisions.
-   Screens feel cohesive and production-quality.

### Engineering

-   Install/build/lint/type-check/test commands run successfully where
    available.
-   No unresolved imports or runtime-breaking errors.
-   No accidental production API calls.
-   No secrets exposed.
-   PWA manifest and service worker are valid where supported.
-   Browser console is free of avoidable errors.

### Completion report

At the end, provide: 1. Summary of what was implemented. 2. Repository
structure and key files changed/added. 3. List of all modules and roles
covered. 4. Demo accounts / how to switch roles. 5. How to run locally
and access the staging prototype. 6. QA commands executed and their
actual results. 7. Known limitations, if any. 8. Any items not
completed, with exact reasons and next steps.

------------------------------------------------------------------------

## 12. Execution sequence

Follow this order:

**Phase 1 --- Repository audit** - Inspect project structure, stack,
scripts, routes, current UI, and git status. - Identify existing
reusable components and gaps. - Report a concise plan before major
edits.

**Phase 2 --- Foundation** - Establish design tokens, app shell,
responsive navigation, role system, mock data, and mock API services. -
Ensure the app boots and routes correctly.

**Phase 3 --- Core workflows** - Implement dashboards, SOS simulation,
patrol, checkpoints, reports, alerts, and area/member management.

**Phase 4 --- Supporting modules** - Implement Tamiu card,
contributions, business directory, events, analytics, admin, profile,
and settings.

**Phase 5 --- PWA and polish** - Add/verify PWA features, offline
states, responsive details, accessibility, transitions, and visual
consistency.

**Phase 6 --- QA** - Test every role and journey. - Run checks and fix
defects. - Verify there are no dead-end screens or inert primary
controls.

**Phase 7 --- Handover** - Deliver the completion report with exact
commands and results. - Do not claim full completion if any required
module is missing.

------------------------------------------------------------------------

## FINAL DIRECTIVE

Build the most complete and comfortable Pecalang.com mobile-first PWA
UI/UX prototype possible within the existing staging repository. Treat
this as a serious product usability prototype, not a quick mockup.

**Front-end only. Mock data. Mock APIs. No real dispatch. No real
payments. No production integrations.**

Inspect first, use the already-connected GitHub Copilot to implement,
verify continuously, and finish with a fully navigable, coherent,
responsive experience across all roles and modules.

------------------------------------------------------------------------

# ADDENDUM — VISUAL DESIGN SYSTEM, BRAND LANGUAGE & MULTILINGUAL UX

> **This addendum is mandatory and takes priority over any conflicting generic visual or language instruction above.** Use the supplied Pecalang.com shield logo as the primary brand reference. The visual direction should follow the approved concept board: a bright, spacious, premium mobile-superapp experience with the usability familiarity of Gojek, while retaining a distinct Pecalang.com identity. Do not copy Gojek's logo, proprietary assets, or exact screens.

## A. Exact visual direction

Create a cohesive mobile-first interface with the following characteristics:

### A1. Overall look and feel
- **Style keywords:** premium Indonesian superapp, clean whitespace, friendly civic technology, modern utility app, confident, trustworthy, approachable, culturally grounded, highly legible.
- Use a predominantly **white / warm-white canvas** with generous whitespace. Avoid making the whole application dark.
- Use clean modular layouts, rounded cards, subtle borders, very soft shadows, clear grouping, and consistent spacing.
- The interface should feel as easy to understand as a leading everyday-services superapp: users should understand the next action immediately.
- Use a strong visual hierarchy: concise page title, short explanatory subtitle, primary action, then supporting content.
- Prefer compact, useful cards over dense dashboard panels. Avoid excessive gradients, glassmorphism, ornamental patterns, and decorative elements that compete with content.
- Use a consistent 8-point spacing rhythm, a restrained radius scale, and consistent component heights.
- Use a modern sans-serif typeface with excellent support for Latin characters and Balinese diacritics. Keep body copy comfortably readable on small phones.

### A2. Pecalang.com brand palette
Use the uploaded shield logo as the source of truth. Build accessible design tokens around:
- **Pecalang Red:** primary brand/action color for primary buttons, active navigation, important highlights, and selected states.
- **Shield Gold / Yellow:** secondary brand accent for identity details, selected role markers, small highlights, and heritage cues.
- **Near-black / charcoal:** headings, primary text, icon emphasis, and strong contrast.
- **White / warm white:** primary surfaces and backgrounds.
- **Neutral greys:** dividers, secondary text, disabled states, input borders, and subdued surfaces.
- **Semantic colors:** green for safe/success/active, amber for caution/pending, and red for critical/emergency. Emergency red must remain visually distinct from ordinary brand-red actions.

Define tokens (for example `--color-brand-red`, `--color-brand-gold`, `--color-ink`, `--color-surface`, `--color-border`, and semantic status tokens). Verify text and control contrast. Never communicate status using color alone.

### A3. Logo and brand usage
- Use the provided Pecalang.com shield emblem without redrawing, distorting, recoloring, or changing its proportions.
- Use the full Pecalang.com wordmark in splash, welcome, sign-in, and brand/about contexts; use the shield icon alone only where space is constrained, such as app icon or compact navigation.
- Maintain clear space around the logo. Do not place it on a visually noisy background.
- Brand promise / descriptor: **“Platform Keamanan & Harmoni Desa Adat Bali”**.
- Core brand statement: **“Aman • Tertib • Beradat • Digital”**.
- Supporting message may use: **“Menjaga keamanan, memperkuat keharmonisan, bersama masyarakat adat Bali.”**
- Cultural motifs should be subtle: optional Balinese temple silhouette, split-gate photography, frangipani, or restrained textile/check patterns. Never let cultural decoration reduce readability or turn operational screens into tourism posters.

### A4. Mobile app shell and navigation
- Design for a 360–430 px phone viewport first, then scale to tablet and desktop.
- Use a familiar bottom navigation with up to five high-value destinations, such as **Home, Activity, SOS, Messages, Profile**. Adapt labels and destinations to the active role.
- Give the central SOS action a clear but controlled visual treatment; it must not be easy to activate accidentally.
- Use a compact top bar with page context, notification access, and profile/avatar where appropriate.
- The “More / Lainnya / Liyanan” area should contain grouped role-specific modules with clear icons and short descriptions.
- Desktop/tablet may use a persistent sidebar and top utility bar, but preserve the same design language and information architecture.
- Respect device safe areas. Bottom navigation must never cover page content, forms, or sticky buttons.

### A5. Components and interaction styling
- Primary buttons: solid Pecalang Red, clear verb-led labels, rounded corners, comfortable touch height.
- Secondary buttons: white or neutral surface with a subtle border and strong text contrast.
- Destructive/emergency controls: visually distinct and always paired with a clear explanation or confirmation.
- Inputs: visible labels above fields, concise helper text, clear focus/error/success states, and appropriately sized touch targets.
- Cards: white surfaces, light neutral border, restrained shadow, consistent padding, and clear title/action hierarchy.
- Status chips: short text plus an icon or other cue; do not rely on color alone.
- Icons: one consistent outline or rounded icon family, consistent stroke weight and optical size. Do not use emoji as primary UI icons.
- Use bottom sheets for quick mobile actions, dialogs for consequential confirmation, and full pages for complex workflows.
- Provide skeleton loading, empty states with a useful next step, inline validation, retry states, toasts, and clear success feedback.
- Use subtle, quick transitions; respect reduced-motion preferences.

### A6. Photography and imagery
- Use authentic, respectful Bali-related imagery in welcome/onboarding and selected editorial/community surfaces only.
- Prefer real-looking photography of Balinese community settings, village environments, traditional architecture, and public spaces. Avoid stereotypical or staged depictions of Pecalang.
- Operational interfaces (patrol, SOS, reporting, member management) should prioritize maps, status, data, and actions—not decorative photography.
- Use consistent image ratios, controlled crops, and overlays only where text remains highly legible.
- Do not invent official seals, government endorsements, or partner logos.

### A7. Screen composition reference
The visual concept board should be interpreted as a system of screens, not a single long dashboard. Recreate its visual language across all routes:
- Brand splash / welcome screen with shield logo and Bali imagery.
- Sign-in and account creation screens.
- Role selection screen with clear role cards.
- Role-specific home dashboard with search, quick actions, announcements, and relevant status.
- Distinctive red SOS flow with a two-step/press-and-hold activation and explicit simulation notice.
- Clean map and responder/status list for the SOS simulation.
- Patrol active screen with timer, distance, checkpoint progress, route map, and finish action.
- Digital Tamiu / Krama card with demo QR and clear fictional-data notice.
- Incident report form with category, description, photo attachment simulation, and location choice.
- QR checkpoint scanner simulation with manual fallback.
- Iuran warga screen with amount, period, status, mock payment action, and receipt history.
- Agenda Desa Adat and announcement feed.
- Messages / coordination inbox and conversation screen.
- Profile, role/access, language, privacy, help, and settings screens.
- Desktop dashboards for Banjar, Kepala Pecalang, Bendesa Adat, and Super Admin.
- Module directory and PWA/offline/install guidance.

The screens must be individually usable and responsive. Do not create a static collage as the actual product UI.

## B. Mandatory multilingual experience: English, Indonesian, and Balinese

The product must support **three complete interface languages**:
1. **English (`en`) — DEFAULT / PRIMARY language on first launch.**
2. **Bahasa Indonesia (`id`) — selectable by the user.**
3. **Basa Bali (`ban`) — selectable by the user.**

English must be the initial language for a fresh demo session. The user can switch at any time from onboarding, profile/settings, and a visible language selector. Persist the selected language in local storage so the preference remains after refresh and app restart. Provide a clear language name and native label for each option:
- English
- Bahasa Indonesia
- Basa Bali

### B1. Translation architecture
- Implement proper internationalization (i18n), not scattered inline conditional strings.
- Use the existing i18n library if present; otherwise choose a lightweight, maintained solution compatible with the existing stack.
- Put all user-facing strings in translation resources, organized by feature/module (common, auth, navigation, dashboard, SOS, patrol, reports, Tamiu, contributions, agenda, messages, profile, settings, admin, validation, notifications, and accessibility).
- Use stable translation keys. Do not hardcode user-facing labels in components.
- Translate all UI states: buttons, labels, helper text, placeholders, menus, validation messages, empty states, errors, confirmations, notifications, status labels, charts, tooltips, accessibility labels, and demo notices.
- Format dates, times, numbers, and currency according to the selected locale. Keep Indonesian Rupiah as the demo currency; display it in a locale-appropriate format.
- Ensure the language selector itself is always understandable and available even if a translation is incomplete.
- Do not mix languages randomly within one screen. Proper names and culturally specific terms may remain in their original form where appropriate, with a short explanation when needed.

### B2. Translation quality and Balinese language rules
- Use natural, respectful, contemporary **Basa Bali**, with consistent spelling and appropriate register. Avoid machine-like word-for-word translation.
- For public-facing and operational instructions, prioritize clarity and respectful everyday Balinese that can be understood by a broad Bali audience. Where a higher speech level is appropriate, use it carefully and consistently.
- Do not use Javanese words or greetings. **Never use “Sugeng Rawuh”** or other Javanese phrases as Balinese copy.
- Use **“Rahajeng Rauh”** as a suitable Balinese welcome phrase where contextually appropriate. “Om Swastiastu” may be used as a respectful Balinese/Hindu greeting in suitable contexts, not as a mandatory prefix on every screen.
- Keep the product's main language switch explicit: English / Bahasa Indonesia / Basa Bali. Do not label Basa Bali as Javanese or use a generic “local language” label.
- Because Balinese has register and regional variation, keep the translation dictionary easy to review and edit by a fluent Balinese language reviewer. Do not claim translations are officially certified.
- If a precise Balinese translation is uncertain, use a clear Indonesian fallback for that string and flag it in the translation QA report. Never invent a questionable phrase just to fill a translation key.

### B3. Required brand copy and terminology
Use these as preferred terminology, with the English and Indonesian equivalents available in the dictionaries. The Balinese examples are guidance and should be reviewed for naturalness by a fluent speaker.

| Concept | English (default) | Bahasa Indonesia | Basa Bali guidance |
|---|---|---|---|
| Welcome | Welcome to Pecalang.com | Selamat datang di Pecalang.com | Rahajeng Rauh ring Pecalang.com |
| Greeting | Om Swastiastu | Om Swastiastu | Om Swastiastu |
| Brand promise | Safe • Orderly • Adat-Guided • Digital | Aman • Tertib • Beradat • Digital | Use a natural reviewed equivalent; retain the brand promise if needed |
| Community security | Community Safety | Keamanan Masyarakat | Kaamanan Krama (review wording) |
| Resident | Resident | Warga / Krama | Krama |
| Traditional security member | Pecalang | Pecalang | Pecalang |
| Patrol | Patrol | Patroli | Ngayah / Patroli, depending on context; do not translate every patrol action as ngayah |
| Emergency concern | I Feel Unsafe | Saya Khawatir | Use a reviewed, clear phrase for feeling unsafe |
| Incident report | Report an Incident | Lapor Kejadian | Use a reviewed phrase for reporting an incident |
| Digital resident card | Digital Krama Card | Kartu Krama Digital | Kartu Krama Digital |
| Visitor | Visitor | Tamu / Tamiu | Tamiu |
| Village customary institution | Traditional Village (Desa Adat) | Desa Adat | Desa Adat |
| Village community unit | Banjar | Banjar | Banjar |
| Community contribution | Community Contribution | Iuran Warga / Iuran Krama | Use a reviewed local equivalent |
| Village agenda | Desa Adat Agenda | Agenda Desa Adat | Use a reviewed local equivalent |
| Profile and settings | Profile & Settings | Profil & Pengaturan | Use a reviewed local equivalent |
| More modules | More | Lainnya | Liyanan (review context) |

**Important:** Keep established institutional terms such as Pecalang, Desa Adat, Banjar, Bendesa Adat, Krama, Tamiu, and Pararem recognizable. Do not replace them with unrelated terms from another Indonesian region.

### B4. Language switch UX
- Place a language selector in onboarding and in **Profile → Settings → Language**.
- Also provide a compact language shortcut in the sign-in/welcome screen.
- Show the selected language clearly, e.g. `English`, `Bahasa Indonesia`, `Basa Bali`.
- Switching language must update the current screen immediately without resetting the user's demo state, role, form values, or navigation context.
- Persist the preference across refresh and route changes.
- Ensure long Balinese labels do not overflow cards, buttons, tabs, or bottom navigation. Allow natural wrapping and test all three languages at mobile widths.
- Add a translation completeness check so missing keys are detected during development. Never render raw translation keys to end users.

### B5. Multilingual acceptance tests
- Fresh install/session starts in English.
- Switch English → Bahasa Indonesia → Basa Bali and verify the current screen updates without losing state.
- Refresh the page and verify the chosen language persists.
- Verify every role and every module in all three languages.
- Check mobile layout for long labels, text wrapping, clipped buttons, and navigation overflow.
- Confirm there are no Javanese greetings or Javanese labels anywhere in the app, including demo data, onboarding, notifications, and empty states.
- Report any Balinese strings requiring fluent-speaker review.

## C. Updated final quality directive

Deliver a **white-space-rich, red/black/gold Pecalang.com superapp UI** with the approachable interaction patterns of a leading Indonesian mobile superapp, the supplied Pecalang shield as the brand anchor, culturally respectful Bali imagery, and complete role-based workflows. The default interface language must be **English**, with complete user-selectable **Bahasa Indonesia** and **Basa Bali** alternatives. The experience must be coherent, accessible, and testable on mobile first, with tablet and desktop support. Never use Javanese language or “Sugeng Rawuh.”
