# WSE WRLD — Task List

## Phase 1: Svelte Frontend

- [x] **T1**: Scaffold Svelte 5 into Vite project
- [x] **T2**: Extract data + assets into lib modules
- [x] **T3**: Build shared Svelte components (8 components)
- [x] **T4**: Build all 9 page components
- [x] **T5**: Wire router + App.svelte + update tests (37 → 40 tests)

## Checkpoint 1: Frontend Complete ✓
- [x] All pages render in browser
- [x] 40 tests pass
- [x] Vite build succeeds (222ms)

## Phase 2: Phoenix API

- [x] **T6**: Generate Phoenix API project in server/
- [x] **T7**: Schemas, migrations, seeds (27 products, 8 artists, 7 events, 7 FAQs)
- [x] **T8**: Controllers + JSON API (6 controllers, 22 ExUnit tests)

## Checkpoint 2: Backend Complete ✓
- [x] All endpoints return correct JSON
- [x] 22 ExUnit tests pass
- [x] Seeds populate database

## Phase 3: Integration

- [x] **T9**: API client + Svelte stores + offline fallback
- [x] **T10**: Final verification — all stacks green

## Checkpoint 3: Full Stack Complete ✓
- [x] Frontend: 40 Vitest tests pass, Vite builds in 222ms
- [x] Backend: 22 ExUnit tests pass
- [x] Tauri: Rust compiles clean
- [x] Cross-platform: desktop + iOS + web ready
