# TAYO SUPPORT

Somali-first business services platform for Somalia and East Africa.

## Implemented foundation

- Next.js 15, React 19 and TypeScript
- Responsive Somali-first public landing page
- Supabase Auth signup, login, logout, email confirmation callback and password recovery
- Authenticated user dashboard with live database counts
- Admin dashboard and management views for users, businesses, jobs and support tickets
- Business directory with pending/approved/rejected moderation
- Job listings, employer job submission and job applications
- Customer support tickets and threaded ticket messages
- Supabase PostgreSQL schema with Row Level Security policies and admin-only RPC functions
- GitHub Actions CI workflow for typecheck, lint and production build

## Local development

1. Use Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure a dedicated TAYO Supabase project using [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) and `supabase/schema.sql`.
5. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL`.
6. Run `npm run dev` and open `http://localhost:3000`.

## Security notes

- Never expose Supabase service-role or secret keys in browser code or any `NEXT_PUBLIC_*` variable.
- User roles are stored in the database and cannot be chosen from signup metadata.
- Public business and job listings are limited to approved records.
- Admin operations are protected server-side and by database policies.
- Review RLS policies and test with multiple accounts before production.

## Not yet production-complete

The foundation is in place, but a real production launch still requires: a dedicated TAYO Supabase project and credentials, a deployed hosting environment and domain, configured email delivery, end-to-end testing, security review, storage setup for CVs and media, and complete implementation of the remaining modules (marketplace, events, courses, advertising, appointments and business task management). Payment processing is intentionally not enabled until a provider and compliance requirements are selected.

See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for the backend setup steps.
