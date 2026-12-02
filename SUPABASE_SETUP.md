# TAYO SUPPORT — Supabase setup

The Supabase projects currently connected to this account are used by other work, including Restly. TAYO has not been attached to those projects. Create a dedicated TAYO Supabase project, then run `supabase/schema.sql` in that project's SQL Editor.

1. Register the first owner account at /signup.
2. Promote that account by running the commented SQL statement at the end of schema.sql with the actual owner email.
3. Set deployment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (publishable key is preferred; legacy anon key remains accepted), and NEXT_PUBLIC_SITE_URL.
4. Configure Auth URL allow-list for the production URL and /auth/callback.
5. Configure email delivery and confirmation before public launch.
6. Test RLS using two normal users and one admin.

Never expose a service-role or secret key in browser code or NEXT_PUBLIC variables.
