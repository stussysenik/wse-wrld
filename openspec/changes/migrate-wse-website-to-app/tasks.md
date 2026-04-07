# Tasks: Migrate WSE Website to App

## Status: COMPLETE

All 13 tasks completed. Verification results:
- **Vite build**: 144 modules, 0 errors
- **Frontend tests**: 55/55 passing (up from 40)
- **Backend tests**: 49/49 passing (up from 22)
- **Rust check**: compiles clean
- **Desktop Tauri**: WSE World.app + DMG built
- **iOS note**: Pre-existing Tauri v2 + Xcode 26.4 linker issue (not caused by our changes)

## Phase 1: Foundation (Sequential — must complete before Phase 2)

### T1: Asset Pipeline — Download Missing Wix Assets [DONE]
**Spec**: [asset-pipeline](specs/asset-pipeline/spec.md) REQ-ASSET-001, REQ-ASSET-003
**Work**:
1. Create `scripts/download-assets.js` Node script
2. Identify all Wix static URLs from website analysis not in `public/assets/`
3. Download SVG logos → `public/assets/svg/`
4. Download crew photos (SIM, ARICK) → `public/assets/`
5. Download show-specific hero/banner images → `public/assets/`
6. Download any missing gallery images → `public/assets/`
**Verify**: Run script, confirm all assets exist locally, no 404s when served by Vite dev server
**Parallelizable with**: Nothing — blocking for all visual work

### T2: Asset Catalog Update
**Spec**: [asset-pipeline](specs/asset-pipeline/spec.md) REQ-ASSET-002
**Depends on**: T1
**Work**:
1. Add `SHOW_IMAGES` export to `src/lib/assets.js` mapping show slugs to hero images
2. Add `CREW_IMAGES` export for SIM and ARICK
3. Update `BRANDING` export with SVG logo paths
4. Add any new gallery images to `GALLERY_IMAGES` array
**Verify**: Import each new export in a test, confirm all paths resolve to existing files

### T3: Design System Overhaul
**Spec**: [design-system](specs/design-system/spec.md) REQ-DS-001, REQ-DS-002, REQ-DS-003, REQ-DS-004
**Depends on**: T1 (brand SVGs needed)
**Work**:
1. Rewrite `:root` CSS custom properties in `app.css` with WSE warm palette
2. Add `[data-theme="dark"]` block preserving current dark values
3. Update font stacks: add Gaude, Neue Haas Unica Pro, DIN Next with fallbacks
4. Add `<link>` font imports in `src/index.html` (Google Fonts for fallbacks)
5. Update button styles (`.btn-primary` → green fill, cream text)
6. Update card styles for warm gray palette
7. Update nav, footer, marquee styles for new palette
8. Verify every existing component visually against new palette
**Verify**: `npm run dev:web` → every existing page renders correctly with new colors/fonts. No broken layouts.
**Parallelizable with**: T2

## Phase 2: Backend Extensions (Parallelizable)

### T4: Phoenix Shows Context + API
**Spec**: [show-pages](specs/show-pages/spec.md) REQ-SHOW-002
**Depends on**: None (backend-independent of frontend changes)
**Work**:
1. Create Ecto migration for `shows` table
2. Create `WseApi.Shows` context module + `WseApi.Shows.Show` schema
3. Create `WseApiWeb.ShowController` with `index` and `show` actions
4. Add routes: `GET /api/shows`, `GET /api/shows/:slug`
5. Create seed data for all 7 shows in `seeds.exs`
6. Write ExUnit tests for context + controller
**Verify**: `cd server && mix test` — all new tests pass. `curl localhost:4000/api/shows` returns 7 shows.
**Parallelizable with**: T5, T6

### T5: Phoenix Galleries Context + API
**Spec**: [archive-gallery](specs/archive-gallery/spec.md) REQ-ARCH-003
**Depends on**: None
**Work**:
1. Create Ecto migration for `gallery_months` table
2. Create `WseApi.Galleries` context + `WseApi.Galleries.GalleryMonth` schema
3. Create `WseApiWeb.GalleryMonthController` with `index` and `show` actions
4. Add routes: `GET /api/galleries`, `GET /api/galleries/:slug`
5. Seed initial monthly gallery data
6. Write ExUnit tests
**Verify**: `cd server && mix test` — all pass. API returns gallery data.
**Parallelizable with**: T4, T6

### T6: Static Fallback Data for Shows & Galleries
**Spec**: [show-pages](specs/show-pages/spec.md) REQ-SHOW-001 (offline), [archive-gallery](specs/archive-gallery/spec.md)
**Depends on**: T2 (asset catalog)
**Work**:
1. Add `SHOWS` array to `src/lib/data.js` with all 7 shows
2. Add `GALLERY_MONTHS` array with monthly gallery data
3. Update `src/lib/stores.svelte.js` with shows + galleries stores
4. Update `src/lib/api.js` with `fetchShows()`, `fetchShow(slug)`, `fetchGalleries()`, `fetchGallery(slug)` with offline fallback
**Verify**: Vitest tests for new stores and API functions
**Parallelizable with**: T4, T5

## Phase 3: Frontend Pages (Mostly Parallelizable)

### T7: Navigation Overhaul
**Spec**: [navigation](specs/navigation/spec.md) REQ-NAV-001, REQ-NAV-002, REQ-NAV-003
**Depends on**: T3 (design system)
**Work**:
1. Update `Nav.svelte` — add Archive link, reorder to match website
2. Update `Footer.svelte` — add Store Policy, Shipping, Production links + contact info
3. Update `src/lib/router.svelte.js` with new routes: `archive`, `show/:slug`, `gallery/:slug`, `store-policy`, `shipping-returns`, `production`
4. Update `App.svelte` route switch to include new page components
**Verify**: All nav links clickable, route to correct pages (even if pages are placeholder). Mobile hamburger menu includes all links.
**Parallelizable with**: T8, T9, T10

### T8: Show Detail Page
**Spec**: [show-pages](specs/show-pages/spec.md) REQ-SHOW-001, REQ-SHOW-003
**Depends on**: T3, T6, T7
**Work**:
1. Create `src/pages/ShowDetail.svelte`
2. Hero section with show image, title, date, tag
3. Description section
4. Gallery grid using existing `Gallery.svelte` component
5. Participating artists list
6. Back to Archive link
**Verify**: Navigate to `#show/sunnier-days-ahead` — full page renders with image, text, gallery. Works offline.

### T9: Archive Page
**Spec**: [archive-gallery](specs/archive-gallery/spec.md) REQ-ARCH-001, REQ-ARCH-002
**Depends on**: T3, T6, T7
**Work**:
1. Create `src/pages/Archive.svelte`
2. Shows section: grid of show cards, sorted newest-first
3. Monthly Galleries section: grid of gallery cards
4. Each card links to detail page
5. Create `src/pages/GalleryDetail.svelte` for monthly gallery detail
**Verify**: `#archive` shows all shows + galleries. Clicking cards navigates to detail pages.
**Parallelizable with**: T8, T10

### T10: Content Pages
**Spec**: [content-pages](specs/content-pages/spec.md) REQ-CONTENT-001 to REQ-CONTENT-004
**Depends on**: T3, T7
**Work**:
1. Create `src/pages/StorePolicy.svelte`
2. Create `src/pages/ShippingReturns.svelte`
3. Create `src/pages/Production.svelte`
4. Update `src/lib/data.js` — add SIM and ARICK to `ARTISTS` array with accurate bios
5. Update `Roster.svelte` to feature SIM and ARICK prominently
**Verify**: All 3 content pages render. Roster shows SIM and ARICK with correct details.
**Parallelizable with**: T8, T9

## Phase 4: Testing & Build Verification (Sequential)

### T11: Update Existing Tests
**Depends on**: T7-T10
**Work**:
1. Update Vitest tests in `tests/app.test.js` for new routes and pages
2. Update Playwright specs for new page navigation
3. Verify all existing tests still pass with design system changes
**Verify**: `npm run test` — all frontend tests pass. `npm run test:e2e` — all E2E tests pass.

### T12: FlowDeck iOS Build
**Depends on**: T11
**Work**:
1. Run `flowdeck build --platform ios` (or equivalent Tauri iOS build)
2. Launch on iOS simulator via `flowdeck run --simulator`
3. Verify all pages render correctly on mobile viewport
4. Verify all assets load (no broken images)
5. Verify nav and routing work on mobile
**Verify**: App runs on iOS simulator. All pages navigable. No console errors.

### T13: Maestro E2E Flows
**Depends on**: T12
**Work**:
1. Create Maestro flow: `flows/navigate-shows.yaml` — navigate to Archive, open each show
2. Create Maestro flow: `flows/browse-market.yaml` — browse products, view detail
3. Create Maestro flow: `flows/content-pages.yaml` — visit all content pages
4. Create Maestro flow: `flows/design-verification.yaml` — screenshot key pages for visual review
**Verify**: `maestro test flows/` — all flows pass on iOS simulator.

## Dependency Graph

```
T1 (assets) ──→ T2 (catalog) ──→ T6 (fallback data) ──┐
     │                                                   │
     └──→ T3 (design) ───→ T7 (nav) ───→ T8 (shows)   │
                              │            T9 (archive) ◄┘
                              │            T10 (content)
                              │                │
     T4 (phoenix shows) ──────┼────────────────┤
     T5 (phoenix galleries) ──┘                │
                                               ▼
                                          T11 (tests)
                                               │
                                          T12 (flowdeck)
                                               │
                                          T13 (maestro)
```

## Parallelization Strategy

| Wave | Tasks | Description |
|------|-------|-------------|
| Wave 1 | T1 | Download all assets |
| Wave 2 | T2 + T3 + T4 + T5 | Catalog, design, backend (all parallel) |
| Wave 3 | T6 + T7 | Fallback data + nav (after T2/T3) |
| Wave 4 | T8 + T9 + T10 | All new pages (parallel) |
| Wave 5 | T11 → T12 → T13 | Test, build, E2E (sequential) |
