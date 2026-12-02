# TAYO SUPPORT

Somali-first services and business platform for Somalia and East Africa.

## Stack

- Next.js 15 App Router
- React 19 + TypeScript
- Supabase Auth, PostgreSQL, RLS and private Storage
- GitHub Actions for typecheck, lint and build validation

## Implemented MVP modules

- Responsive Somali-first public website
- Email/password signup, login, sign-out, email confirmation callback and password recovery flows
- Authenticated user dashboard with live database counts
- Admin dashboard and protected user/business/job/ticket moderation routes
- Business directory and business registration with admin approval
- Job directory, employer job submission and job applications
- Customer support ticket submission and admin replies
- Services marketplace listing submission and public approved directory
- Events and courses submission with public approved directories
- Appointment requests
- Business task creation
- Advertising campaign submission
- Initial PostgreSQL schema, RLS policies, admin-only moderation functions and private document bucket

All new public listings are pending until an administrator approves them. Users cannot self-promote to admin or approve their own listings through the application.

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure a dedicated TAYO Supabase project using [SUPABASE_SETUP.md](./SUPABASE_SETUP.md).
5. Run `npm run dev` and open `http://localhost:3000`.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (preferred)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (legacy compatibility only)
- `NEXT_PUBLIC_SITE_URL`

Never expose service-role or secret keys in browser code or `NEXT_PUBLIC_` variables.

## Validation

- `npm run typecheck`
- `npm run lint`
- `npm run build`

GitHub Actions runs these checks on pushes to feature branches and pull requests. A successful workflow run is required before merge.

## Production gaps

This is an MVP implementation, not a fully launched production service. A dedicated TAYO Supabase project has not yet been selected or connected. The SQL schema has not been applied to a live database, and real sign-up, email delivery, RLS behavior, storage access and admin workflows have not been integration-tested.

Payment collection/payouts, SMS/WhatsApp/email notifications, CV upload UI and employer application review, course/event enrollment checkout, provider discovery and appointment availability, richer analytics, audit logs, rate limiting, automated browser tests and production hosting/domain configuration remain to be completed. Do not collect real customer payments or sensitive documents until these are implemented and tested.

## Planned ten service areas

1. Jobs and job seeking
2. Recruitment
3. Customer support
4. Services marketplace
5. Events
6. Training and courses
7. Business directory
8. Marketing and advertising
9. Appointments
10. Business management
