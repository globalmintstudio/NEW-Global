# NEW Global — Product Plan

## 1. Product goal

Create a global business operating platform where people and companies can discover opportunities, publish listings, connect with counterparties, and manage business workflows.

## 2. Initial modules

| Module | Initial capability |
| --- | --- |
| Home & discovery | Search, featured categories, and recent listings |
| Real estate | Property and land listings |
| Construction | Company directory and project opportunities |
| Trade & logistics | Products, suppliers, and logistics services |
| Equipment | Equipment listings and rental enquiries |
| Agriculture | Agricultural land and produce listings |
| Energy & mining | Company and project information listings |
| Robotics | Robotics products, rentals, and service enquiries |
| User accounts | Profile and role-based account foundation |
| Admin | Moderation, reports, and platform configuration |

## 3. Later modules

- Business subscriptions and company dashboards
- Secure messaging and document workflows
- AI-assisted search, matching, translation, and analytics
- Project due diligence workspaces
- Payments for ordinary marketplace services, subject to provider and jurisdiction approval

## 4. Regulated features — blocked until approved

Any securities trading, pooled investment, fractional ownership, investment solicitation, custody, or return-promising feature must remain disabled until the company obtains jurisdiction-specific legal advice and all required licenses, registrations, regulated partners, KYC/AML controls, disclosures, and investor protections.

A project listing or investor-information page is not authorization to accept investments.

## 5. Suggested implementation phases

1. **Foundation:** app shell, navigation, design system, category discovery, and static sample content.
2. **Marketplace MVP:** account system, listings, search/filter, enquiries, moderation, and admin tools.
3. **Business tools:** company profiles, subscriptions, team access, and document workflows.
4. **AI layer:** semantic search, matching, translation, and analytics with clear user consent.
5. **Regional rollout:** security review, privacy/legal review, localization, operational monitoring, and support.
6. **Google Play:** release build, signing, privacy disclosures, data-safety declarations, store assets, and testing.

## 6. Non-functional requirements

- Mobile-first responsive experience
- Accessible navigation and readable typography
- Server-side authorization for every protected operation
- Input validation and abuse prevention
- Audit logs for sensitive administrative actions
- Backups, monitoring, incident response, and disaster recovery
- No secrets or production personal data in Git

## 7. Decisions still required

- Backend and database provider
- Authentication provider and supported identity methods
- First launch country and legal operating entity
- Marketplace fee/subscription policy
- Data retention and privacy policy
- Moderation and customer-support process
- Final brand assets, domain, and store listing
