# DETTYCONNECT event discovery and ticketing app

## Product experience

- Replace the placeholder at `/` with a branded, mobile-first Lagos event discovery experience using sample events clearly identified as demo content.
- Establish reusable navigation, event cards, footer, and shared semantic design tokens for the dark, energetic orange-and-yellow visual direction in the brief.
- Add dedicated, navigable pages for event exploration and filtering, event details and non-payment checkout, December guide, customer sign-in/sign-up, customer ticket dashboard, organiser registration and dashboard, event creation, ticket scanner, and admin overview.
- Keep all sample-only, auth, scanner, and checkout states honest; do not claim tickets are paid, valid, scanned, or backend-verified when they are not.
- Add distinct title, description, and social metadata to each content page; verify routes and responsive public screens.

## Data, accounts, and safeguards

- Enable Lovable Cloud to provide app-owned accounts, persistent event data, and a foundation for role-protected organizer and administrator features.
- Build only authenticated/persisted functionality supported by Cloud and approved schema; keep payment-provider setup out until credentials and verified payment callbacks are available.
- Do not implement Paystack success simulation, client-trusted QR validation, or an unsecured admin screen. Clearly label any illustrative metrics and sample content.

## Technical details

- Use the existing TanStack Start file-based routes and React/Tailwind v4 design system; never hand-edit generated route files.
- Keep the first screen at `/`. Add routes before referencing them, use existing navigation conventions and installed packages, and include a routing test for required new paths.
- Establish project-level structural rules in `AGENTS.md` and keep the final scope limitations explicit.
