# TidyRun UI

Next.js (App Router) + React frontend for TidyRun, using Supabase for auth.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in Supabase + API URL
npm run dev                  # http://localhost:3000
```

## Scripts

- `npm run dev` / `build` / `start`
- `npm run lint`
- `npm test` (Vitest + Testing Library)
- `npm run test:e2e` (Playwright)

## Structure

- `src/app` routes (`/`, `/login`, `/dashboard`)
- `src/proxy.js` refreshes the Supabase session and guards `/dashboard` (Next 16 renamed middleware to proxy)
- `src/lib/supabase` browser and server Supabase clients
- `src/contexts/AuthContext.jsx` auth state + `useAuth()`
- `src/backend/apiUtils.js` `apiRequest()` for calls to TidyRun-API with the user's token
- `src/config/api.js` API base URL
