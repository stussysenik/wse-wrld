# Tech Stack

The reasoning behind every technology choice in WSE WRLD.

---

## Table of Contents

- [Frontend](#frontend)
- [Backend](#backend)
- [Cross-Platform](#cross-platform)
- [Infrastructure](#infrastructure)
- [Design System](#design-system)
- [Testing](#testing)
- [Offline-First Architecture](#offline-first-architecture)

---

## Frontend

### Svelte 5 (not React, not Vue)

Svelte compiles away at build time. There is no virtual DOM, no runtime diffing, no framework overhead shipped to the browser. For an art platform where visual performance and page weight matter, this is the right trade-off.

Svelte 5 specifically brings runes -- `$state`, `$derived`, `$effect` -- which replace the old reactive `$:` syntax with explicit, predictable reactivity. State management becomes a first-class language feature instead of a bolt-on library. No Redux, no Zustand, no Pinia. Just runes.

React was rejected because its runtime weight and component re-rendering model adds complexity without benefit for this use case. Vue was rejected because Svelte achieves the same developer experience with less abstraction and smaller output.

### Vite 8 (not Webpack, not Rollup directly)

Vite provides instant hot module replacement during development and optimized Rollup-based builds for production. Startup time is measured in milliseconds, not seconds. For a project that runs on web, desktop, and mobile from the same source, fast iteration speed is non-negotiable.

Webpack was never considered. Life is too short.

### JSDoc (not TypeScript)

TypeScript adds a compilation step, a `tsconfig.json` to maintain, and type gymnastics that slow down a small team working on a creative project. JSDoc provides type hints, editor autocompletion, and documentation in a single layer -- without a build step, without `.d.ts` files, without generics hell.

Every JS function in the codebase is annotated with JSDoc. The types are there for anyone reading the code. The compiler just is not standing in the way.

### CSS Custom Properties (not Tailwind, not Sass)

The design system uses CSS custom properties (variables) and a single `app.css` file. Design tokens -- colors, spacing, typography -- are defined once and referenced everywhere. Scoped styles in Svelte components handle the rest.

Tailwind was rejected because it optimizes for speed of writing CSS at the cost of readable markup. An art platform's markup should be clean and semantic. `class="flex items-center gap-4 px-6 py-3 bg-cream-50 text-charcoal-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"` is not that.

Sass was unnecessary. CSS custom properties handle theming and design tokens natively. CSS nesting is now supported in browsers. The extra tooling adds nothing.

---

## Backend

### Phoenix / Elixir (not Node, not Rails, not Go)

Phoenix on the BEAM VM gives us fault-tolerant concurrency, WebSocket channels for real-time features, and a battle-tested framework for JSON APIs. The future roadmap includes live auction bidding and community chat -- Phoenix Channels handle that natively without bolting on Socket.IO or a separate WebSocket server.

Elixir's pattern matching and context-based architecture (Catalog, Artists, Events) keeps domain logic clean and separated. The `mix` tooling is excellent. The deployment story is simple.

Node was rejected because callback-based concurrency and the npm ecosystem add maintenance burden. Rails was rejected because Ruby's concurrency story is weaker for real-time features. Go was rejected because it optimizes for raw throughput over developer productivity, and this project does not need to serve millions of requests per second.

### SQLite (not Postgres, not MySQL)

SQLite is a single file. No database server to run, no connection pooling to configure, no managed database bill to pay. The data set is small -- 27 products, 8 artists, a handful of shows and events. SQLite handles this trivially.

The database file ships with the Docker container on Railway. Migrations run on startup. Seeds populate it with the full product catalog. If the data set grows significantly, migrating to Postgres via Ecto is a one-line adapter swap.

### Ecto

Ecto provides schemas, changesets, and query composition. The `Product`, `Artist`, and `Event` schemas define the data shape. Changesets validate input. Migrations version the database. Seeds populate it. Ecto is the standard data layer for Elixir, and there is no reason to use anything else.

---

## Cross-Platform

### Tauri v2 (not Electron, not React Native, not Flutter)

Tauri uses the system's native webview (WebKit on macOS/iOS, WebView2 on Windows, WebKitGTK on Linux) instead of bundling Chromium. A Tauri app is 5-10 MB. An equivalent Electron app is 150+ MB. For an art collective distributing an app to its community, download size matters.

Tauri v2 adds first-class iOS and Android support, meaning the same Svelte frontend runs on desktop and mobile without a separate React Native or Flutter codebase. One frontend, three platforms.

Electron was rejected on principle. Shipping a full Chromium browser inside every app is wasteful. React Native was rejected because it requires a completely separate UI layer. Flutter was rejected for the same reason -- and because Dart is an additional language to maintain.

---

## Infrastructure

### Vercel (frontend hosting)

The Svelte frontend compiles to static HTML, CSS, and JS via Vite. Vercel deploys this on push to `main`, provisions a CDN, handles SSL, and costs nothing at this scale. Preview deployments on every PR make visual review easy.

### Railway (API hosting)

The Phoenix API runs as a Dockerized container on Railway. Auto-deploys on push. Environment variables for `DATABASE_PATH`, `PHX_HOST`, `SECRET_KEY_BASE`, and `PORT` are configured in the Railway dashboard. The SQLite database lives inside the container's persistent volume.

### GitHub

Source of truth. Single repo (`stussysenik/wse-wrld`) contains both the Svelte frontend and the Phoenix API. Vercel and Railway both deploy from this repo.

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Cream | `#FFF8E5` | Background, warmth, editorial feel |
| Charcoal | `#302E2E` | Text, contrast, grounding |
| Red | `#EE5340` | Accents, CTAs, energy |
| Sage | `#96B5A4` | Secondary accents, calm |
| Teal | `#647B6E` | Tertiary, depth |

The palette is warm and intentional. Cream backgrounds instead of white. Charcoal text instead of black. The goal is an editorial, gallery-like feel -- not a generic SaaS dashboard with blue buttons and gray cards.

### Typography

| Font | Role |
|------|------|
| DM Serif Display | Headings -- editorial, high contrast |
| Inter | Body text -- clean, readable at all sizes |
| Space Mono | Monospace accents -- prices, codes, details |

Three fonts is the maximum. Each serves a distinct purpose. DM Serif Display gives headings the weight and personality of a printed art catalog. Inter handles readability. Space Mono adds technical texture where needed.

### Spacing

An 8pt grid system. All spacing values are multiples of 8 (`8px`, `16px`, `24px`, `32px`, `48px`, `64px`). This keeps vertical rhythm consistent and makes responsive adjustments predictable.

---

## Testing

### Three-Layer Strategy

| Layer | Tool | Scope |
|-------|------|-------|
| Frontend unit | Vitest + jsdom | Component rendering, store logic, API client, router |
| Backend unit | ExUnit | Context queries, controller responses, data integrity |
| End-to-end | Playwright | Full-stack page navigation, data loading, visual rendering |

Vitest was chosen over Jest because it shares Vite's transform pipeline -- same config, same module resolution, no duplicate tooling. ExUnit is the built-in Elixir test framework and needs no justification. Playwright was chosen over Cypress for its multi-browser support and headless reliability in CI.

---

## Offline-First Architecture

The Svelte frontend implements an offline-first data strategy designed primarily for Tauri desktop and mobile apps, where network access is not guaranteed.

**How it works:**

1. On page load, stores attempt to fetch data from the Phoenix API (`/api/products`, `/api/artists`, etc.).
2. If the API responds, data is used directly and the app functions as a normal connected SPA.
3. If the API is unreachable (network down, Tauri offline, API server not running), stores fall back to static data defined in `src/lib/data.js`.
4. The fallback data mirrors the API response shape exactly -- same product objects, same artist objects, same structure. Components do not need to know where the data came from.

This means the Tauri app works immediately after install, before the user has any network connection. The full product catalog, artist roster, and event archive are baked into the frontend build. When the API becomes available, live data takes over seamlessly.
