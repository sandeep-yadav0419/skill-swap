# SkillSwap AI — Frontend

Next.js 15 (App Router) + TypeScript + Tailwind CSS. Premium SaaS landing page plus a working
register/login flow wired to the real backend API.

## Design system
- **Base**: deep indigo (`#0B0E1A`), never pure black
- **Dual accent**: violet `#8B7CF6` ("offer / teach") and amber `#F5B342` ("want / learn") — the two
  sides of every swap, used consistently across the hero, cards, and buttons
- **Type**: Fraunces (display), Inter (body), IBM Plex Mono (labels/data)
- Signature element: the hero's animated exchange diagram — two skill cards connected by a dual arc,
  literalizing the "swap" in the product name

## Setup

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev   # http://localhost:3000
```

Requires the backend running (see `../backend/README.md`) for register/login to actually work.

## Structure

```
src/
  app/            App Router pages (/, /login, /register, /dashboard)
  components/
    landing/       Hero, features, pricing, FAQ, etc.
    layout/        Navbar, footer
    auth/           Shared auth page shell
    ui/             Button, Input primitives
  hooks/           useAuthStore (zustand), useAuth (React Query mutations)
  lib/             axios client with auto token-refresh, zod schemas, cn()
  types/           Shared TS types
```

## Known limitation (by design, flagged not hidden)
The dashboard currently redirects to `/login` on a hard refresh because the access token lives in
memory only (correct — it should never touch localStorage). The fix is a `GET /auth/me` call on app
load using the refresh cookie to silently re-hydrate the session; that hydration hook is the next
piece to build, not yet wired in this slice.

## Not yet built
OAuth buttons (Google/GitHub — backend routes not implemented yet either), profile pages, AI
matching UI, chat, swap flows, dashboard widgets beyond the placeholder cards, admin panel.
