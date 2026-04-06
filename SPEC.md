# WSE WRLD — Full Stack Spec

## Objective

Evolve the WSE WRLD Tauri app from a vanilla JS SPA into a full-stack cross-platform application using **Svelte 5** for the frontend and **Elixir/Phoenix** for the backend API. The app must remain deployable as a desktop app (Tauri), iOS app (Tauri iOS), and web app (browser), while gaining a live backend for product catalog, artist data, events, and real-time community features.

**Target users**: WSE crew members, art collectors, community followers, and potential buyers.

**Success criteria**: The app renders all existing pages (Home, About, Market, Product Detail, Roster, Gallery, Community, Events, FAQ) using Svelte 5 components, fetches data from a Phoenix JSON API, and runs on desktop + mobile + web.

## Architecture

```mermaid
flowchart TD
    subgraph Client["Svelte 5 + Tauri"]
        A[Svelte Pages] --> B[Stores / State]
        B --> C[API Client]
        A --> D[Components]
        D --> E[Assets]
    end
    subgraph Server["Elixir / Phoenix"]
        F[Router] --> G[Controllers]
        G --> H[Contexts]
        H --> I[Repo / SQLite]
        F --> J[Channels / PubSub]
    end
    C -->|HTTP/JSON| F
    C -->|WebSocket| J
    A -->|Tauri| K[Desktop / iOS / Android]
    A -->|Vite| L[Web Browser]
```

## Project Structure

```
wholesome-era-crew/
├── src/                        # Svelte 5 frontend
│   ├── App.svelte              # Root component + router
│   ├── main.js                 # Entry point (JSDoc)
│   ├── app.css                 # Global styles (migrated from style.css)
│   ├── lib/
│   │   ├── api.js              # Phoenix API client (JSDoc)
│   │   ├── assets.js           # Asset catalog (existing, kept)
│   │   ├── stores.js           # Svelte stores for state (JSDoc)
│   │   ├── router.js           # Hash router (JSDoc)
│   │   └── data.js             # Static fallback data (JSDoc)
│   ├── components/
│   │   ├── Nav.svelte          # Navigation bar
│   │   ├── Footer.svelte       # Footer
│   │   ├── ProductCard.svelte  # Product card
│   │   ├── ArtistCard.svelte   # Artist card
│   │   ├── Timeline.svelte     # Event timeline
│   │   ├── Marquee.svelte      # Scrolling marquee
│   │   ├── FAQ.svelte          # FAQ accordion
│   │   └── Gallery.svelte      # Image gallery grid
│   └── pages/
│       ├── Home.svelte
│       ├── About.svelte
│       ├── Market.svelte
│       ├── Product.svelte
│       ├── Roster.svelte
│       ├── GalleryPage.svelte
│       ├── Community.svelte
│       ├── Events.svelte
│       └── Faq.svelte
├── server/                     # Elixir Phoenix API
│   ├── mix.exs
│   ├── config/
│   │   ├── config.exs
│   │   ├── dev.exs
│   │   ├── prod.exs
│   │   └── test.exs
│   ├── lib/
│   │   ├── wse_api/
│   │   │   ├── application.ex
│   │   │   ├── repo.ex
│   │   │   ├── catalog.ex        # Products context
│   │   │   ├── catalog/
│   │   │   │   └── product.ex    # Product schema
│   │   │   ├── artists.ex        # Artists context
│   │   │   ├── artists/
│   │   │   │   └── artist.ex     # Artist schema
│   │   │   └── events.ex         # Events context
│   │   └── wse_api_web/
│   │       ├── endpoint.ex
│   │       ├── router.ex
│   │       ├── controllers/
│   │       │   ├── product_controller.ex
│   │       │   ├── artist_controller.ex
│   │       │   └── event_controller.ex
│   │       └── channels/
│   │           └── community_channel.ex
│   ├── priv/
│   │   └── repo/
│   │       ├── migrations/
│   │       └── seeds.exs
│   └── test/
│       ├── wse_api/
│       │   ├── catalog_test.exs
│       │   └── artists_test.exs
│       └── wse_api_web/
│           └── controllers/
├── src-tauri/                  # Tauri (existing, unchanged)
├── public/assets/              # 139 optimized images (existing)
├── tests/                      # Frontend tests (Vitest + jsdom)
│   └── app.test.js
├── package.json
├── vite.config.js
└── SPEC.md
```

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend | Svelte 5 | ^5.x | Reactive UI with runes |
| Bundler | Vite | ^8.x | Dev server + build |
| Desktop/Mobile | Tauri v2 | ^2.x | Native app wrapper |
| Backend | Elixir | ^1.16 | Server language |
| Framework | Phoenix | ^1.7 | API + channels |
| Database | SQLite | via Ecto | Embedded DB (portable) |
| Testing | Vitest + ExUnit | latest | Frontend + backend tests |

## Code Style

- **Frontend**: Svelte 5 with runes (`$state`, `$derived`, `$effect`). All `.js` files use JSDoc type annotations. No TypeScript — vanilla JS with JSDoc only.
- **Backend**: Standard Elixir/Phoenix conventions. Contexts pattern for domain logic. JSON:API responses.
- **CSS**: Single `app.css` with CSS custom properties (design system). No CSS frameworks.
- **Components**: Each Svelte component is self-contained with scoped styles. Shared styles in `app.css`.

## API Endpoints

```
GET    /api/products           # List all products (filterable by category)
GET    /api/products/:id       # Single product detail
GET    /api/artists            # List all artists
GET    /api/artists/:id        # Single artist detail
GET    /api/events             # List all events
GET    /api/faqs               # List all FAQs
GET    /api/gallery            # Gallery images list
GET    /api/health             # Health check
```

## Testing Strategy

- **Frontend**: Vitest with jsdom. Test component rendering, store logic, API client, router.
- **Backend**: ExUnit. Test contexts (catalog, artists, events), controllers (JSON responses), channels.
- **Integration**: API client tests against mock server responses.
- **E2E**: Visual verification via Tauri dev + browser.

## Boundaries

### Always Do
- Keep JSDoc on all JS functions
- Use Svelte 5 runes (not legacy `$:` syntax)
- Fallback to static data when API is unreachable (offline-first for Tauri)
- Keep all 139 existing image assets
- Maintain mobile-first responsive design
- Seed Phoenix DB with existing product/artist/event data

### Never Do
- Don't use TypeScript — JSDoc only
- Don't add authentication (not needed yet)
- Don't add payment processing (link to wse.world for purchases)
- Don't remove the Tauri desktop/mobile capability
- Don't add SSR (SPA only — Tauri needs client-side rendering)

### Ask First About
- Adding new product categories beyond the existing 5
- Changing the visual design system / color palette
- Adding user-generated content features
