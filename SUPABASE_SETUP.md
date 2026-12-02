# TAYO SUPPORT — Supabase setup

TAYO must use its own Supabase project. The Supabase projects currently connected to this account include Restly and another existing project; this repository has **not** been connected to either one. Do not reuse them for TAYO without an explicit decision.

## 1. Create the dedicated project

Create a new Supabase project named **TAYO Support** in the account/organization you choose. Select a region suitable for your users and confirm any recurring cost before creating it.

## 2. Create the database schema

1. Open the new TAYO project's SQL Editor.
2. Open `supabase/schema.sql` from this repository.
3. Review it, then run it once on the empty TAYO database.
4. It creates the core profiles, businesses, jobs, applications, support tickets/messages, marketplace listings, events, courses, enrollments, appointments, business tasks and ad campaigns tables, with RLS policies and a private file bucket.

The SQL file is an initial schema setup, not a repeatable migration. Do not run it twice on an existing database.

## 3. Create the first administrator

1. Register your owner account through `/signup`.
2. In Supabase SQL Editor, run the one-time owner bootstrap SQL commented at the end of `supabase/schema.sql`, replacing `YOUR_OWNER_EMAIL` with the exact email address used for the owner account.
3. Confirm that the profile role is `admin`. Do not make admin role assignment available to ordinary users.

## 4. Configure application environment

Copy `.env.example` to `.env.local` locally and configure these values in the hosting provider:

- `NEXT_PUBLIC_SUPABASE_URL` — TAYO project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — TAYO publishable key. The older `NEXT_PUBLIC_SUPABASE_ANON_KEY` is accepted only for compatibility.
- `NEXT_PUBLIC_SITE_URL` — exact deployed origin, e.g. `https://your-tayo-domain.example`.

Never put a Supabase service-role key or secret key in a `NEXT_PUBLIC_` variable or browser code.

## 5. Configure Auth

In Supabase Authentication URL Configuration, set the production Site URL and allow the production `/auth/callback` URL. Configure email confirmation and a reliable SMTP provider before public launch. Add local development callback URLs when testing locally.

## 6. Verify before launch

- Test sign-up, email confirmation, sign-in, sign-out, forgot-password and reset-password.
- Test user A cannot read or modify user B's private records.
- Test an ordinary user cannot approve their own business/job or promote themselves to admin.
- Test the admin can moderate listings, change roles and reply to support tickets.
- Test private storage paths with two users.
- Run the GitHub Actions CI workflow and resolve all failures.

## Not connected yet

The repository has no production Supabase project URL/key configured, no live SMTP provider, no payment gateway credentials, no deployed domain, and no verified production deployment. Payment collection, payout handling, SMS/WhatsApp notifications, CV upload UI, and provider discovery/availability for appointments require additional provider configuration and implementation.
