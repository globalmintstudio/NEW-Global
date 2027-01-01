# NEW Global website — implementation scope

## Current website foundation
- Responsive English-language landing website for desktop and mobile.
- Sector discovery cards aligned with the supplied Lovable design reference:
  Construction, Real Estate, Stock Market, Capital, Minerals, Energy, Global Trade, Agro, AI Project Investment, Logistics, and Franchise & Business Partners.
- Search filters the sector cards in the browser.
- Mobile navigation opens and closes accessibly.
- Introductory platform, process, global network and launch-update sections.
- Static hosting compatible structure: `index.html`, `styles.css`, and `app.js`.

## Important current limitations
This commit is a front-end foundation, not a production investment platform.
- Registration, login, profiles, company verification, project publishing, messaging, payments, investment subscriptions and admin tools are not connected to a backend.
- The launch-update form is a non-transmitting preview only; it does not collect or store email addresses.
- Sector cards currently navigate to the opportunity section; dedicated sector pages and real listings remain to be built.
- Images and web fonts are loaded from third-party hosted services and require internet access.

## Global product principles
- Design for users, companies and projects in multiple countries.
- Plan for localization, time zones, currencies and country-specific eligibility.
- Do not promise that every country can invest in every offering.
- Do not accept or route investment funds until the relevant legal structure, licensing, investor eligibility, KYC/AML, sanctions screening, payment, custody and disclosures are implemented and reviewed by qualified professionals.
- Keep stock trading and regulated investment products unavailable until the required permissions and controls exist.

## Next implementation phases
1. Confirm visual direction and build dedicated sector landing pages.
2. Add backend architecture, database schema, authentication, account roles and secure session management.
3. Build company profiles, project submissions, moderation and admin dashboard.
4. Add search, filters, saved listings, messaging and notifications.
5. Implement localization and currency display with clear exchange-rate timestamps.
6. Complete jurisdiction-specific legal/compliance design before enabling regulated financial activity.
7. Add automated tests, accessibility checks, performance checks, backups and production deployment.

## Deployment
The repository can be hosted as a static website by a static hosting provider. GitHub Pages configuration and a production domain are separate deployment steps and must be verified before announcing a live launch.