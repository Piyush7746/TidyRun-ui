# TidyRun UI

Next.js 16 (App Router, Cache Components) + React 19 frontend for TidyRun. Supabase for auth, TanStack Query + graphql-request for the GraphQL API.

## Setup

```bash
npm install
cp .env.example .env.local   # fill in Supabase + API URL
npm run dev                  # http://localhost:3000 (the API must be running on :3001)
```

Restart `npm run dev` after changing `next.config.mjs`.

## Scripts

- `npm run dev` / `build` / `start` (`build` prerenders catalog pages, so the API must be running)
- `npm run lint`
- `npm test` (Vitest + Testing Library)
- `npm run test:e2e` (Playwright)

## Routes

| Route | Rendering | Data |
| --- | --- | --- |
| `/` | Static, prerendered | Services via cached `getServices()` (`'use cache'`, hourly). Signed-in users are redirected to `/dashboard` |
| `/services`, `/plans`, `/shop` | Static, prerendered | Cached catalog (`src/lib/catalog.js`) |
| `/shop/[id]` | Prerendered per product (`generateStaticParams`) | Cached `getProduct(id)`, add-to-cart on the client |
| `/book/[slug]` | Prerendered per service; layout fetches the service + configurator options | Live server-priced quote via `useQuote` |
| `/book/[slug]/location`, `/schedule`, `/review`, `/payment` | Client steps (signed-in) | Addresses / phones / vehicles, availability, promo, `createBooking` |
| `/bookings/[id]/confirmation` | Client | `booking(id)`, reminder cadence, `.ics` download |
| `/bookings/[id]/invoice` | **Dynamic, per request** (reads the session cookie on the server) | `serverGql(BOOKING)`; print → PDF |
| `/dashboard` | **Dynamic, per request**: server prefetch → `HydrationBoundary` | Profile, rebook reminder, upcoming bookings |
| `/bookings`, `/profile`, `/profile/reminders`, `/inbox` | Client | TanStack Query hooks |
| `/cart`, `/shop/orders/[id]` | Client (cart is in localStorage) | `orderQuote`, `placeOrder` |
| `/about`, `/contact` | Static (+ contact form mutation) | |
| `/login`, `/auth/callback` | Email/password, Google OAuth, email confirmation | Supabase |

Protected paths (see `PROTECTED_PATHS` in `src/constants`) are redirected to `/login?next=…` by `src/proxy.js`; the API still enforces auth on every call.

## Structure

- `src/app` routes (table above)
- `src/components/ui` small design-system kit (Button, Card, OptionCard, Pill, Stepper, Segmented, Modal, PriceSummary…)
- `src/components/booking` booking flow: `ServiceContext`, `BookingFrame` (stepper), `StepLayout` (sticky quote / mobile bottom bar), per-service configurators
- `src/components/account/RecordForms.jsx` add/edit/delete modal for addresses, phones, vehicles
- `src/contexts` Auth, Cart (localStorage), BookingDraft (sessionStorage, per service), Toast, RealtimeBridge (Socket.IO → query invalidation)
- `src/lib/browserStore.js` `useSyncExternalStore` wrapper for local/session storage
- `src/lib/catalog.js` cached server-side catalog reads (`'use cache'` + `cacheLife` + `cacheTag('catalog')`)
- `src/lib/graphql` `client.js` (browser, `gqlRequest`), `server.js` (`serverGql` with the user's cookie), `fetcher.js`
- `src/lib/react-query` QueryClient, `QueryProvider` and central `queryKeys`
- `src/hooks` TanStack Query hooks per feature
- `src/graphql` GraphQL documents

## Demo-only behaviour

- Payments are mocked: the Stripe test card is prefilled and only its last 4 digits are sent. Wire Stripe Elements / PayPal before going live.
- "Mark completed (demo)" on `/bookings` simulates the crew finishing a job (creates the invoice + starts the rebook timer).

## Code structure (components)

The UI follows one rule: **dumb components draw, parents decide.**

| Layer | Where | What it does |
|---|---|---|
| UI kit | `src/components/ui/` | One tiny component per file (`Button`, `Card`, `TextField`, `PillGroup`, `OptionCard`, `PriceSummary`…). No data fetching. Import from `@/components/ui`. |
| Feature pieces | `src/components/<feature>/` | Small presentational parts for one area (`auth/SignUpForm`, `profile/ProfileEditForm`, `bookings/BookingCard`, `booking/steps/DayPicker`…). Data in via props, events out via callbacks. |
| Parents ("screens") | `src/app/**/<Name>Screen.jsx` and booking step `page.js` files | Call hooks (TanStack Query, contexts), hold state, and stitch the pieces together. |
| Pages | `src/app/**/page.js` | Thin: metadata, server data loading, and rendering one screen. |
| Hooks | `src/hooks/`, `src/components/booking/use*.js` | Data and shared logic (`useForm`, `useAuthRedirect`, `useStepGuard`, `usePromoCode`…). |

Forms use `useForm` (`src/hooks/useForm.js`) with zod schemas from `src/lib/validation.js`:

```jsx
const form = useForm({ schema: profileSchema, initialValues });
<form onSubmit={form.handleSubmit(save)}>
  <TextField label="Full name" {...form.field('fullName')} />
```

Pages: `/login`, `/signup`, `/dashboard`, `/profile` (with inline edit form), `/profile/reminders`,
`/bookings`, `/inbox`, `/services`, `/plans`, `/shop`, `/cart`, `/book/[slug]/…` (5-step booking flow).

Tests: `npm test` (unit + component), `npm run test:e2e` (Playwright). The signed-in e2e test runs when
`E2E_EMAIL` and `E2E_PASSWORD` are set.

## Deployment (Vercel)

Production: https://tidyrun-ui.vercel.app — talks to https://tidyrun-api.vercel.app.

- Production env vars: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public by design; protected by row-level security) and
  `NEXT_PUBLIC_REALTIME_ENABLED=false` (the serverless API can't hold sockets open).
- Deploy: `npx vercel deploy --prod`.
- Test a deployment: `E2E_BASE_URL=https://tidyrun-ui.vercel.app npm run test:e2e`.

