# TAYO SUPPORT — Supabase configuration

TAYO already has a dedicated Supabase backend connected to this project:

- Project ref: `krjolfjzvxsghnqduqjb`
- Region: `eu-west-1`
- Existing migrations: initial TAYO schema, platform-admin access, role helper hardening, profile bootstrap and ticket policy restrictions.
- The database contains the ten-service catalog, organizations, users/roles, job posts, support tickets, services, events, courses, appointments, business tasks, marketing campaigns, notifications and audit logs.

**Do not run the old `supabase/schema.sql` draft against this database.** It describes an earlier standalone schema and does not match the live TAYO multi-organization schema. The source of truth is the existing Supabase migration history. New additive migrations belong in `supabase/migrations/`.

## Environment variables

Set these in local `.env.local` and the hosting project:

- `NEXT_PUBLIC_SUPABASE_URL=https://krjolfjzvxsghnqduqjb.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — use the project's publishable key.
- `NEXT_PUBLIC_SITE_URL` — the deployed website origin.

The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` remains supported. Never expose a service-role or secret key in browser code or any `NEXT_PUBLIC_*` variable.

## First platform administrator

The database currently has no user profiles or role assignments. After the owner registers and confirms their account, run this SQL in the TAYO project's SQL Editor using the owner's exact email:

```sql
insert into public.user_roles (user_id, role)
select id, 'super_admin'::app_role
from auth.users
where lower(email) = lower('YOUR_OWNER_EMAIL')
on conflict (user_id, role) do nothing;
```

The super_admin role is required to assign platform-level roles. Normal users cannot promote themselves.

## Authentication settings

In Supabase Authentication > URL Configuration:

- Set Site URL to the deployed website origin.
- Add `https://YOUR_DOMAIN/auth/callback` to allowed redirect URLs.
- Keep email confirmation enabled and configure reliable SMTP delivery before public registration.

## Launch checks

- Test signup, email confirmation, login, logout and password recovery.
- Test user isolation using at least two normal accounts and one super_admin.
- Confirm only published organizations, jobs, services, events and courses are publicly visible.
- Review Supabase Security and Performance issues.
- Configure Storage policies before enabling CV, avatar or document uploads.
- Configure deployment environment variables and domain before announcing the service.
