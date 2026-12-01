# TidyRun UI

Next.js (App Router) + React frontend for TidyRun. Supabase for auth, TanStack Query + graphql-request for the GraphQL API.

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
- `src/lib/graphql/client.js` `gqlRequest()` sends GraphQL operations with the Supabase token
- `src/lib/react-query` QueryClient, `QueryProvider` (+ Devtools in dev) and central `queryKeys`
- `src/hooks` TanStack Query hooks per feature (e.g. `useMyProfile`, `useUpdateProfile`)
- `src/graphql` GraphQL queries and mutations (`gql` documents)
- `src/config/api.js` GraphQL endpoint URL
