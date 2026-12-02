# TAYO SUPPORT

Somali-first business services platform for Somalia and East Africa.

## Current implementation

This repository now contains a **Next.js 15 + React 19 + TypeScript** MVP foundation on the `feat/tayo-mvp-foundation` branch.

- Somali-first responsive landing page
- Ten service categories
- Navigation sections for jobs, businesses and customer support
- Supabase browser-client helper using only public environment variables
- Environment template and TypeScript/Next.js configuration

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and publishable/anon key if you have configured Supabase. The landing page can be viewed without Supabase credentials.
5. Run `npm run dev` and open `http://localhost:3000`.

## Environment variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Never put a Supabase service-role key or other private secret in client-side code or commit it to Git.

## Important: what is not live yet

This is an MVP frontend foundation, not a complete production platform. Authentication, database schema/migrations, role-based access, job applications, business listings, support ticket persistence, file uploads, notifications, payments, admin tools and automated tests still need implementation and verification. The visible support form is intentionally disabled until a secure backend endpoint is available. Demo/example records must not be treated as real listings.

## Planned modules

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
