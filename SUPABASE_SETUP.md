# TAYO SUPPORT — Supabase setup

**Do not connect TAYO to the existing Restly Supabase project.** The currently connected Supabase projects belong to other work. Create a dedicated TAYO project first, then apply the SQL below.

## Database

1. Open the new TAYO project's SQL Editor.
2. Run the complete contents of `supabase/schema.sql`.
3. Register your own first account at `/signup`.
4. Copy that account's UUID from Authentication > Users.
5. Promote only your trusted owner account by running this SQL with its actual UUID:

```sql
update public.profiles
set role = 'admin', status = 'active'
where id = 'YOUR_AUTH_USER_UUID';
```

Never promote a user based only on a signup form or user-editable metadata.

## Application environment

Set these variables in local `.env.local` and your hosting provider:

- `NEXT_PUBLIC_SUPABASE_URL` — project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — recommended public key
- `NEXT_PUBLIC_SITE_URL` — deployed website origin

The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also supported. Do not add a Supabase service-role or secret key to browser code or any `NEXT_PUBLIC_*` variable.

## Authentication settings

In Supabase Authentication > URL Configuration:

- Set Site URL to your deployed website URL.
- Add `https://YOUR_DOMAIN/auth/callback` to allowed redirect URLs.
- Configure email confirmation and a reliable SMTP provider before opening public registration.

## Before public launch

- Test signup, confirmation, login, logout and password reset.
- Test access using two separate normal accounts and one admin.
- Verify one user cannot read or modify another user's private records.
- Review Supabase Security and Performance advisors.
- Configure backups, monitoring, domain and deployment secrets.
- Add Storage policies before enabling CV, avatar or document uploads.

The repository includes the schema and application foundation, but it is not a production deployment until a dedicated Supabase project and hosting environment have been configured and all CI checks pass.
