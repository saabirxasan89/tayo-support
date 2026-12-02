# TAYO Support Mobile

Expo / React Native application for Android and iOS. It shares the existing TAYO Supabase project with the Next.js web app.

## Local setup

1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env`.
3. Set:
   - `EXPO_PUBLIC_SUPABASE_URL` to the existing TAYO Supabase project URL.
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY` to the project's publishable key (or legacy anon key). Never use a service-role key in a mobile app.
4. Install dependencies: `npm install`.
5. Start Expo: `npx expo start`.
6. Scan the QR code with Expo Go, or run on a configured Android/iOS simulator.

## Current implementation

- Expo Router navigation for Home, Services, Jobs and Profile.
- Somali-first mobile UI using TAYO's green and gold brand palette.
- Supabase authentication with signup, login, logout and persisted sessions in SecureStore.
- No fake job or business records are displayed. Jobs are clearly marked as awaiting the live query integration.

## Architecture

- `app/`: routes and navigation.
- `src/providers/auth-provider.tsx`: shared authentication state.
- `src/lib/supabase.ts`: mobile Supabase client.
- The web app remains in the repository root. Mobile is isolated in `apps/mobile`.

## Security

Only the Supabase publishable/anon key belongs in `EXPO_PUBLIC_*`. Never put a service-role or secret key in the app, repository, or Expo public environment.
