# TAYO Support Mobile

Expo SDK 58 / React Native application for Android and iOS. It shares the existing TAYO Supabase project with the Next.js web app.

## Local setup

1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env`.
3. Set:
   - `EXPO_PUBLIC_SUPABASE_URL` to the existing TAYO Supabase project URL.
   - `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the project's publishable key. The legacy anon key is supported as a fallback.
   - Never use a service-role or secret key in a mobile app.
4. Install dependencies: `npm install`.
5. Start Expo: `npx expo start`.
6. Scan the QR code with a compatible Expo Go app, or run on a configured Android/iOS simulator.

## Current implementation

- Expo Router navigation for Home, Services, Jobs, Support and Profile.
- Somali-first mobile UI using TAYO's green and gold brand palette.
- Supabase authentication with signup, login, logout and persisted sessions using Expo SQLite localStorage.
- Live service catalogue from `service_catalog`.
- Published jobs from `job_posts` and job applications through `job_applications`.
- Customer support ticket creation, initial messages and ticket list through `support_tickets` and `ticket_messages`.
- No fake job or support records are displayed.

Events, courses, business directory, provider listings, appointments and organization dashboards remain to be connected in the next mobile milestones.

## Architecture

- `app/`: routes and navigation.
- `src/providers/auth-provider.tsx`: shared authentication state.
- `src/lib/supabase.ts`: mobile Supabase client and foreground token refresh.
- `src/theme.ts`: shared mobile design tokens.
- The web app remains in the repository root. Mobile is isolated in `apps/mobile`.

## Validation

GitHub Mobile CI runs Expo Doctor, TypeScript checks and Android/iOS JavaScript bundle exports. A cloud-device simulator session has not yet been run.

## Security

Only the Supabase publishable/anon key belongs in `EXPO_PUBLIC_*`. Never put a service-role or secret key in the app, repository, or Expo public environment.
