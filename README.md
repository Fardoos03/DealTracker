# DealTrack for micro-influencers (React + TS + Vite)

Ultra-slim SaaS frontend for tracking sponsorater: login, dashboard, sponsorship list/detail, and lightning-fast creation. Mocked API + localStorage for a real feel without a backend.

## Run it

```bash
npm install
npm run dev      # start Vite dev server
npm run build    # type-check + production bundle
```

## What’s mocked
- Auth is fake: any email + password works, persisted in `localStorage`.
- Sponsorship data is stored in `localStorage` (with a small seeded set on first load).
- No network calls; services live in `src/services/`.

## App flow
- `/login` and `/signup`: enter email/password to get a mock token.
- Protected area: `/dashboard`, `/sponsorships`, `/sponsorships/new`, `/sponsorships/:id`, `/settings`.
- Guard: missing token redirects to `/login`; logged-in users hitting auth pages are sent to `/dashboard`.

## Project structure (high level)
- `src/App.tsx` — Routes, guards, and providers.
- `src/main.tsx` — Entry + Router.
- `src/components/` — UI kit (Button, Input, Select, Badge, Modal, Toast, EmptyState, Skeleton), layout (`AppShell`, nav), sponsorship list/cards.
- `src/pages/` — Feature screens (Dashboard, Sponsorships list/detail, New, Login/Signup, Settings).
- `src/services/` — Mock auth + sponsorship CRUD using `localStorage`.
- `src/store/` — Zustand stores for auth and sponsorship state.
- `src/types/`, `src/utils/` — Shared types, date helpers, metrics, status styling, money formatter.

## Notes
- TailwindCSS + Space Grotesk for the premium minimalist look.
- React Hook Form + Zod handle validation; date-fns formats deadlines.
- Responsive: topbar + desktop sidebar, mobile bottom nav with quick “+” action.
- Empty states, skeletons, confirmation modals, and toasts included for polished UX.
