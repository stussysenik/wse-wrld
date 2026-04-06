# WSE WRLD — Implementation Plan

## Context

**Current state**: Vanilla JS SPA (541 LOC) + Tauri v2 + 139 images (7.6MB) + 32 passing tests
**Target state**: Svelte 5 frontend + Elixir/Phoenix API + Tauri v2 cross-platform
**Toolchain**: Elixir 1.19.5, Phoenix 1.8.5, Node 24.8, Rust 1.93, Vite 8

```mermaid
mindmap
  root((WSE WRLD Full Stack))
    Phase 1: Svelte Frontend
      Install Svelte 5 + Vite plugin
      Extract data to lib/data.js
      Build shared components
      Build all 9 pages
      Hash router in Svelte
      Tests pass
    Phase 2: Phoenix API
      Generate Phoenix API project
      Schemas + migrations
      Seed data from JS
      Controllers + JSON
      ExUnit tests pass
    Phase 3: Connect + Verify
      API client with offline fallback
      Svelte stores fetch from API
      Tauri build passes
      All tests green
```

## Dependency Graph

```
T1 (Svelte scaffold) ──→ T2 (data module) ──→ T3 (components) ──→ T4 (pages) ──→ T5 (router + app)
                                                                                        │
T6 (Phoenix scaffold) ──→ T7 (schemas + seeds) ──→ T8 (controllers) ──────────────→ T9 (connect)
                                                                                        │
                                                                                   T10 (verify all)
```

T1 and T6 are independent → run in parallel.
T2-T5 are sequential (frontend chain).
T7-T8 are sequential (backend chain).
T9 depends on both chains completing.
T10 is the final checkpoint.

## Phase 1: Svelte Frontend (T1–T5)

### T1: Scaffold Svelte 5 into existing Vite project
- Install `svelte` + `@sveltejs/vite-plugin-svelte`
- Update `vite.config.js` with Svelte plugin
- Create `src/App.svelte` as root component
- Update `src/main.js` to mount Svelte app
- Update `src/index.html` to remove `#app` div (Svelte handles it)
- **Verify**: `npm run dev` serves Svelte app with "WSE WRLD" visible

### T2: Extract data + assets into lib modules
- Create `src/lib/data.js` — move PRODUCTS, ARTISTS, EVENTS, FAQS, CATEGORIES from main.js (keep JSDoc)
- Keep `src/lib/assets.js` (existing assets.js, moved to lib/)
- Create `src/lib/router.js` — hash-based router as Svelte store
- **Verify**: data imports work, assets resolve

### T3: Build shared Svelte components
- `src/components/Nav.svelte` — sticky nav, mobile hamburger, active state
- `src/components/Footer.svelte` — links, copyright, motto
- `src/components/ProductCard.svelte` — image, tag, name, price, link
- `src/components/ArtistCard.svelte` — avatar image/fallback, name, role, bio
- `src/components/Timeline.svelte` — event timeline with dots
- `src/components/Marquee.svelte` — scrolling "NO CLOUT / NO HIERARCHY / ONLY ART"
- `src/components/FaqItem.svelte` — accordion Q&A
- `src/components/Gallery.svelte` — image grid with lazy loading
- Each component uses scoped CSS + props. Keep global design system in `app.css`.
- **Verify**: each component renders in isolation

### T4: Build all 9 page components
- `src/pages/Home.svelte` — hero, marquee, stats, featured products, latest show
- `src/pages/About.svelte` — manifesto, blockquotes, what we do, stats
- `src/pages/Market.svelte` — category pills (reactive filter), product grid
- `src/pages/Product.svelte` — detail view, related products, buy link
- `src/pages/Roster.svelte` — artist grid
- `src/pages/GalleryPage.svelte` — 40-image grid
- `src/pages/Community.svelte` — involvement info, monthly gallery, collaboration
- `src/pages/Events.svelte` — timeline of 7 shows
- `src/pages/Faq.svelte` — accordion FAQ + contact
- All pages import data from `lib/data.js` and components from `components/`
- **Verify**: each page renders correct content

### T5: Wire router + App.svelte + tests
- `App.svelte` — imports router store, switches page components, wraps in Nav/Footer
- Update `src/main.js` — mount App, keep JSDoc
- Rename `src/style.css` → `src/app.css`, import in App.svelte
- Write new Vitest tests for data module, router logic
- **Verify**: `npm test` passes, `npm run dev` shows full SPA, `npm run build` produces dist/

## Phase 2: Phoenix API (T6–T8)

### T6: Generate Phoenix API project
- `mix phx.new server --app wse_api --no-html --no-assets --no-mailer --no-dashboard --database sqlite3`
- Configure CORS in endpoint for `localhost:5173`
- Configure port 4000
- **Verify**: `cd server && mix test` passes (default Phoenix tests)

### T7: Schemas, migrations, seeds
- Product schema: id, name, slug, category, price_cents, image_key, description
- Artist schema: id, name, slug, initial, role, bio, image_key
- Event schema: id, title, date, description, tag, sort_order
- FAQ schema: id, question, answer, sort_order
- Migrations for all 4 tables
- `seeds.exs` — populate from the existing JS data (27 products, 8 artists, 7 events, 7 FAQs)
- **Verify**: `mix ecto.create && mix ecto.migrate && mix run priv/repo/seeds.exs` succeeds, `mix test` passes

### T8: Controllers + JSON responses
- `ProductController` — index (with ?category filter), show
- `ArtistController` — index, show
- `EventController` — index
- `FaqController` — index
- `GalleryController` — index (returns gallery image list)
- `HealthController` — returns `{ "status": "ok" }`
- Router: scope `/api` with all routes
- Context modules: `Catalog`, `Artists`, `Events` with list/get functions
- ExUnit tests for each controller (JSON structure, status codes, filtering)
- **Verify**: `mix test` passes, `curl localhost:4000/api/health` returns ok

## Phase 3: Connect + Verify (T9–T10)

### T9: API client + offline fallback + Svelte stores
- Create `src/lib/api.js` — fetch wrapper with base URL, error handling, JSDoc
- Create `src/lib/stores.js` — Svelte stores that try API first, fall back to static data
- Update page components to use stores instead of direct data imports
- Test: API running → data from server. API down → data from static fallback.
- **Verify**: app works with and without Phoenix running

### T10: Final verification checkpoint
- `npm test` — all frontend tests pass
- `npm run build` — Vite builds successfully
- `cd server && mix test` — all backend tests pass
- `npx tauri dev` — desktop app launches (if cargo available)
- `npm run dev` — web app works in browser
- Verify offline fallback (stop Phoenix, app still works)
- **Verify**: all green, both stacks healthy

## Parallelization Strategy

- **T1 + T6**: Independent → run in parallel (Svelte scaffold + Phoenix scaffold)
- **T2–T5**: Sequential frontend chain
- **T7–T8**: Sequential backend chain (but parallel with T2–T5)
- **T9**: Depends on both chains
- **T10**: Final gate

Optimal execution: 2 parallel streams converging at T9.
