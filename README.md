# TAYO SUPPORT

Somali-first business services platform for Somalia and East Africa — one platform with ten services.

## Application modules

- Somali-first responsive public website and service catalogue
- Expo Android/iOS mobile application
- Supabase Auth: signup, email confirmation callback, login and logout
- User dashboard with live account activity
- Admin dashboard, moderation and support-ticket management
- Organization/business directory and business registration
- Job board, employer job publishing and job applications
- Customer support tickets and replies (in-app, WhatsApp, phone, email, live chat channels)
- Services marketplace
- Events and unpaid event reservations
- Training courses and free-course enrollment
- Appointments with providers who have published service listings
- Business tasks and marketing campaigns

## Technology

- Web: Next.js 15, React 19, TypeScript
- Mobile: Expo SDK 58, Expo Router, React Native 0.88
- Backend: Supabase Auth and PostgreSQL with Row Level Security
- CI: GitHub Actions (web typecheck/lint/build and mobile Expo Doctor/typecheck/native export)

## Existing backend

The TAYO Supabase project is already provisioned. Read [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) before configuring web environment variables. The live project uses a multi-organization schema with `organizations`, `user_roles`, `job_posts`, `support_tickets`, `service_listings`, `events`, `courses`, `appointments`, `marketing_campaigns` and related tables.

Do **not** apply the obsolete standalone draft in `supabase/schema.sql`. New additive schema changes are tracked in `supabase/migrations/` and applied to the existing TAYO Supabase project.

## Web local development

1. Use Node.js 22 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set the TAYO Supabase URL, publishable key and site URL as described in `SUPABASE_SETUP.md`.
5. Run `npm run dev` and open `http://localhost:3000`.

## Mobile local development

See [apps/mobile/README.md](apps/mobile/README.md). The mobile application lives in `apps/mobile` and uses the same Supabase project as the web application. No Vercel deployment is part of the current development workflow.

## Production readiness

The database is provisioned and core web workflows are connected, but this is not yet a verified public production launch. The first owner must be promoted to `super_admin`, email delivery and storage policies must be checked, and end-to-end testing must be completed for web and mobile.

Payment processing is not enabled. Paid event reservations remain unpaid and paid courses cannot be enrolled until a compliant payment provider is integrated. File upload, course/event capacity enforcement, advanced organization member management and full task/marketing analytics remain follow-up work.
