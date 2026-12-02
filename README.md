# TAYO SUPPORT

Somali-first business services platform for Somalia and East Africa — one platform with ten services.

## Application modules

- Somali-first responsive public website and service catalogue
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

- Next.js 15, React 19, TypeScript
- Supabase Auth and PostgreSQL with Row Level Security
- GitHub Actions CI (typecheck, lint and production build)
- Vercel hosting (deployment configuration still required)

## Existing backend

The TAYO Supabase project is already provisioned. Read [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) before configuring local or production environment variables. The live project uses a multi-organization schema with `organizations`, `user_roles`, `job_posts`, `support_tickets`, `service_listings`, `events`, `courses`, `appointments`, `marketing_campaigns` and related tables.

Do **not** apply the obsolete standalone draft in `supabase/schema.sql`. New additive schema changes are tracked in `supabase/migrations/` and applied to the existing TAYO Supabase project.

## Local development

1. Use Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set the TAYO Supabase URL, publishable key and site URL as described in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md).
5. Run `npm run dev` and open `http://localhost:3000`.

## Production readiness

The database is provisioned and core workflows are connected, but this is not yet a verified public production launch. GitHub CI must pass, a production Vercel project and environment variables must be configured, the first owner must be promoted to `super_admin`, email delivery and storage policies must be checked, and end-to-end testing must be completed.

Payment processing is not enabled. Paid event reservations remain unpaid and paid courses cannot be enrolled until a compliant payment provider is integrated. File upload, course/event capacity enforcement, advanced organization member management and full task/marketing analytics remain follow-up work.
