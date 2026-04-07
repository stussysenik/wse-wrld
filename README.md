# WSE WRLD

The digital home of the Wholesome Era crew -- an art collective platform built for artists, by artists.

Web, desktop, and mobile from a single codebase.

---

## Table of Contents

- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Commands](#commands)
- [Testing](#testing)
- [Deployment](#deployment)
- [Custom Domain](#custom-domain)
- [Contributing](#contributing)
- [License](#license)

---

## Quick Start

### Prerequisites

- **Node.js** 20+
- **Elixir** 1.15+ and **Erlang/OTP** 26+
- **SQLite3** (usually pre-installed on macOS/Linux)
- **Rust** (only if building with Tauri for desktop/mobile)

### Install

```bash
# Clone the repo
git clone https://github.com/stussysenik/wse-wrld.git
cd wse-wrld

# Frontend dependencies
npm install

# Backend dependencies
cd server
mix setup   # fetches deps, creates DB, runs migrations and seeds
cd ..
```

### Run

```bash
# Full stack (API + frontend, recommended)
npm run dev

# Frontend only (uses deployed API)
npm run dev:web

# API only
npm run dev:api
```

Frontend runs at `http://localhost:5173`. API runs at `http://localhost:4000`.

---

## Architecture

WSE WRLD is a decoupled SPA with three deployment targets:

```
Svelte 5 Frontend ──HTTP/JSON──> Phoenix API ──Ecto──> SQLite
      |
      ├── Vite ──> Web (browser)
      ├── Tauri ──> macOS / Windows / Linux desktop
      └── Tauri ──> iOS / Android mobile
```

**Frontend** -- Svelte 5 with runes (`$state`, `$derived`, `$effect`). Hash-based client-side routing. Vanilla JS with JSDoc type annotations. CSS custom properties for design tokens. Offline-first: falls back to static data when the API is unreachable, which keeps the Tauri apps functional without network access.

**Backend** -- Elixir/Phoenix 1.8.5 JSON API. Ecto with SQLite for a portable, single-file database. Contexts pattern (`Catalog`, `Artists`, `Events`) for domain logic. CORS-enabled for cross-origin frontend requests. Bandit web server.

**Desktop/Mobile** -- Tauri v2 wraps the Svelte frontend into native apps. No Electron, no embedded Chromium -- uses the system webview for minimal binary size and native performance.

---

## Project Structure

```
wholesome-era-crew/
├── src/                    # Svelte 5 frontend
│   ├── App.svelte          # Root component + router
│   ├── main.js             # Entry point
│   ├── app.css             # Global styles + design tokens
│   ├── lib/
│   │   ├── api.js          # Phoenix API client
│   │   ├── stores.js       # Svelte stores (API + offline fallback)
│   │   ├── router.js       # Hash router
│   │   ├── data.js         # Static fallback data
│   │   └── assets.js       # Asset catalog
│   ├── components/         # Reusable Svelte components
│   └── pages/              # Page-level Svelte components
├── server/                 # Elixir Phoenix API
│   ├── lib/wse_api/        # Contexts (Catalog, Artists, Events)
│   ├── lib/wse_api_web/    # Controllers, Router, Endpoint
│   ├── priv/repo/          # Migrations + seeds
│   └── config/             # Environment configs
├── src-tauri/              # Tauri v2 desktop/mobile config
├── public/assets/          # 139 product + artist images
├── tests/                  # Vitest + Playwright tests
├── docs/superpowers/specs/ # Design specifications
└── openspec/               # Change management
```

---

## Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Run API + frontend concurrently |
| `npm run dev:web` | Frontend dev server only |
| `npm run dev:api` | Phoenix API server only |
| `npm run build` | Production Vite build to `dist/` |
| `npm test` | Run all tests (Vitest + ExUnit) |
| `npm run test:web` | Frontend tests (Vitest + jsdom) |
| `npm run test:api` | Backend tests (ExUnit) |
| `npm run test:e2e` | End-to-end tests (Playwright) |
| `npm run tauri` | Tauri desktop app |

### Server-specific commands

```bash
cd server
mix setup          # Full setup (deps + DB + seeds)
mix ecto.reset     # Drop and re-create DB with seeds
mix phx.server     # Start API server
mix test           # Run ExUnit tests
mix precommit      # Compile warnings + format + test
```

---

## Testing

Three layers of testing cover the full stack:

- **Vitest** -- Frontend unit tests with jsdom. Tests component rendering, store logic, API client, and router behavior.
- **ExUnit** -- Backend unit tests. Tests contexts (catalog queries, artist lookups), controllers (JSON response shape), and data integrity.
- **Playwright** -- End-to-end browser tests. Verifies page navigation, data loading, and visual rendering across the full stack.

```bash
# Run everything
npm test

# Run with watch mode during development
npm run test:watch
```

---

## Deployment

WSE WRLD is deployed as two independent services:

| Service | Platform | URL |
|---------|----------|-----|
| Frontend | Vercel | https://wholesome-era-crew.vercel.app |
| API | Railway | https://spectacular-caring-production.up.railway.app |

The frontend is a static Vite build deployed to Vercel on push. The API is a Dockerized Phoenix app deployed to Railway with auto-migration and seeding on startup.

### API Endpoints

```
GET  /api/products       # All products (filterable by category)
GET  /api/products/:id   # Single product
GET  /api/artists        # All artists
GET  /api/artists/:id    # Single artist
GET  /api/events         # All events
GET  /api/faqs           # All FAQs
GET  /api/gallery        # Gallery images
GET  /api/health         # Health check
```

---

## Custom Domain

When ready to switch to the `wse.world` domain:

1. **Frontend** -- In Vercel project settings, add `wse.world` as a custom domain. Point DNS `A`/`CNAME` records to Vercel's servers (Vercel provides the exact values). Remove or redirect the `.vercel.app` subdomain.

2. **API** -- In Railway project settings, add `api.wse.world` as a custom domain. Add a `CNAME` record pointing `api.wse.world` to the Railway-provided domain. Update the `PHX_HOST` environment variable to `api.wse.world`.

3. **Frontend config** -- Update the `API_BASE` environment variable (or `.env`) in the Vercel deployment to point to `https://api.wse.world` instead of the Railway subdomain.

4. **CORS** -- Update the Phoenix CORS config in `server/lib/wse_api_web/endpoint.ex` to allow `https://wse.world` as an origin.

5. **SSL** -- Both Vercel and Railway provision TLS certificates automatically for custom domains. No manual cert management needed.

---

## Contributing

This is an independent art collective project. If you are part of the Wholesome Era crew or want to contribute:

1. Fork the repo
2. Create a feature branch (`git checkout -b your-feature`)
3. Make your changes -- follow JSDoc conventions for JS, standard Elixir conventions for the API
4. Run `npm test` and make sure everything passes
5. Open a pull request

Keep the vibe. This is an art platform, not enterprise software.

---

## License

All rights reserved. Art assets, product images, and artist content are property of the Wholesome Era collective and its artists.
