# TAYO SUPPORT — Supabase configuration

## Connected project

- Project name: `TAYO Support`
- Project ref: `iiohxpvuquksduzpgqod`
- Region: `eu-west-1`
- Status: `ACTIVE_HEALTHY`
- Initial schema migration: `20261202203514_initial_tayo_support_schema`

The dedicated TAYO Support database is separate from Restly. Do not change Restly's Supabase project.

## Environment variables

Set these in local `.env.local` and Vercel Production, Preview and Development environments:

- `NEXT_PUBLIC_SUPABASE_URL=https://iiohxpvuquksduzpgqod.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — use the project's active `sb_publishable_...` key.
- `NEXT_PUBLIC_SITE_URL` — the canonical deployed website origin.

The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is supported as a fallback. Never use a service-role or secret key in browser code or any `NEXT_PUBLIC_*` variable.

## Database and security

The initial migration creates the TAYO service catalogue and core tables for profiles, roles, organizations, jobs, applications, support tickets and messages, marketplace listings, events and bookings, courses and enrollments, appointments, business tasks, campaigns, notifications and audit logs.

Row Level Security is enabled on every public table. Publication and organization verification status can only be changed by platform administrators. Customers can only read their own private tickets, messages, bookings and enrollments; providers and employers receive scoped access to their own records.

Apply future schema changes as ordered SQL files under `supabase/migrations/`. Do not use the old standalone `supabase/schema.sql` draft.

## First platform administrator

The project currently has no registered users. After the owner creates an account and confirms their email, run this SQL in the TAYO project's SQL Editor using the owner's exact email:

```sql
insert into public.user_roles (user_id, role)
select id, 'super_admin'
from auth.users
where lower(email) = lower('YOUR_OWNER_EMAIL')
on conflict (user_id, role) do nothing;
```

Do not assign this role to an unverified or unrelated account. Only the super admin can assign platform roles.

## Authentication configuration

In Supabase Authentication > URL Configuration:

- Set Site URL to the production website origin.
- Add the production `/auth/callback` URL to allowed redirect URLs.
- Add the preview callback URLs needed for testing.
- Keep email confirmation enabled.
- Configure custom SMTP before public launch; default email delivery limits are not suitable for a growing production service.

## Launch checklist

- Test signup, email confirmation, login, logout and password recovery.
- Test access with two customer accounts, one provider/employer and one super admin.
- Confirm public pages show only approved records.
- Review Supabase Security Advisor and database performance.
- Configure storage policies before enabling CV, avatar or document uploads.
- Configure payments only after selecting and testing a supported payment provider.
- Do not mark paid bookings or enrollments as paid until a trusted payment webhook confirms settlement.
