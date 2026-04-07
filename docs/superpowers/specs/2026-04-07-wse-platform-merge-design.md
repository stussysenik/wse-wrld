# WSE WRLD Platform Merge — Design Spec

> Merge wholesome-era-crew + auction-template + wse.world into a unified cross-platform application.

**Date:** 2026-04-07
**Status:** Approved
**Author:** Claude + stussysenik

---

## Objective

Unify three codebases — the existing WSE Svelte app (wholesome-era-crew), the auction platform (auction-template), and the live wse.world website — into a single monorepo. The result is a cross-platform Tauri application with a Svelte 5 frontend, Rails 8 + Phoenix backends, professional color pipeline, Mux video streaming, SCSS design tokens, and Prettier formatting.

**Success criteria:**
- All 25 pages render in Svelte 5 with SCSS
- Auction engine (4 modes) operational via Phoenix channels
- Rails admin, Stripe Connect, magic link auth working
- wse.world content captured (HTML, CSS, images, videos, fonts)
- Mux video streaming for show recaps and art content
- Color pipeline: K-means++ extraction in CIELAB with per-artwork theming
- Design tokens exportable to Figma via MCP
- Builds for web (Vite), desktop (Tauri macOS/Windows/Linux), mobile (Tauri iOS/Android)
- Prettier enforced project-wide
- All tests passing (Vitest, ExUnit, RSpec, Playwright)

---

## Architecture

```mermaid
flowchart TD
    subgraph Frontend["web/ — Svelte 5 + SCSS + JSDoc"]
        A[Pages — 25 routes] --> B[Components — 40+]
        B --> C[Stores — auth, cart, auction]
        C --> D[API Client — Rails REST]
        C --> E[WS Client — Phoenix Channels]
        B --> F[SCSS Design Tokens]
        B --> G[GLSL Shaders]
    end
    subgraph Rails["rails/ — Rails 8 (port 3000)"]
        H[Controllers] --> I[Services]
        I --> J[Models]
        I --> K[Stripe Connect]
        I --> L[ColorExtraction — K-means++ CIELAB]
        I --> M[MagicLink Auth]
        I --> N[Mux Video API]
        J --> O[(PostgreSQL)]
    end
    subgraph Phoenix["phoenix/ — Phoenix 1.8 (port 4000)"]
        P[Router] --> Q[Controllers]
        Q --> R[Contexts — Catalog, Artists, Events]
        R --> O
        P --> S[Channels — AuctionChannel]
        S --> T[Engine — GenServer per auction]
        T --> U[StateMachine + RateLimiter + DropQueue]
    end
    subgraph Infra["Infrastructure"]
        O[(PostgreSQL 16)]
        V[(Redis 7 — pub/sub)]
        W[Mux — video streaming]
    end
    D -->|HTTP/JSON| H
    E -->|WebSocket| S
    Rails -->|pub/sub| V
    Phoenix -->|pub/sub| V
    N -->|API| W
    A -->|Tauri| X[Desktop / iOS / Android]
    A -->|Vite| Y[Web Browser]
```

---

## Project Structure

```
wse/
├── web/                              # Svelte 5 frontend
│   ├── src/
│   │   ├── main.js                  # Entry point (JSDoc)
│   │   ├── App.svelte               # Root component + hash router
│   │   ├── styles/
│   │   │   ├── _tokens.scss         # Design token primitives
│   │   │   ├── _semantic.scss       # Role-based token mappings
│   │   │   ├── _mixins.scss         # Responsive, animation, typography
│   │   │   ├── _reset.scss          # Normalize/reset
│   │   │   └── app.scss             # Global (imports all partials)
│   │   ├── components/
│   │   │   ├── Nav.svelte           # Navigation (merged: add auth, search)
│   │   │   ├── Footer.svelte        # Footer
│   │   │   ├── ProductCard.svelte   # Product/artwork card (merged with ArtworkCard)
│   │   │   ├── ArtistCard.svelte    # Artist profile card
│   │   │   ├── AuctionRoom.svelte   # Timed auction UI (React rebuild)
│   │   │   ├── DropRoom.svelte      # Live drop UI (React rebuild)
│   │   │   ├── Checkout.svelte      # Stripe Elements (React rebuild)
│   │   │   ├── ColorPalette.svelte  # K-means color swatches
│   │   │   ├── VideoPlayer.svelte   # Mux HLS player
│   │   │   ├── Timeline.svelte      # Event timeline
│   │   │   ├── Marquee.svelte       # Scrolling marquee
│   │   │   ├── FAQ.svelte           # FAQ accordion
│   │   │   ├── Gallery.svelte       # Image gallery grid
│   │   │   ├── AuthGuard.svelte     # Route guard wrapper
│   │   │   ├── DashboardLayout.svelte # Artist dashboard sidebar
│   │   │   └── ShaderCanvas.svelte  # GLSL ambient background
│   │   ├── pages/
│   │   │   ├── Home.svelte
│   │   │   ├── About.svelte
│   │   │   ├── Market.svelte
│   │   │   ├── Product.svelte
│   │   │   ├── Roster.svelte
│   │   │   ├── GalleryPage.svelte
│   │   │   ├── GalleryDetail.svelte
│   │   │   ├── Community.svelte
│   │   │   ├── Events.svelte
│   │   │   ├── Faq.svelte
│   │   │   ├── Archive.svelte
│   │   │   ├── ShowDetail.svelte
│   │   │   ├── StorePolicy.svelte
│   │   │   ├── ShippingReturns.svelte
│   │   │   ├── Production.svelte
│   │   │   ├── ArtIntelligence.svelte  # From wse.world/art-intellegience
│   │   │   ├── AuctionPage.svelte      # Auction room launcher
│   │   │   ├── ArtworkDetail.svelte    # Single artwork + color palette
│   │   │   ├── ArtistPortfolio.svelte  # Artist portfolio page
│   │   │   ├── Login.svelte            # Magic link auth
│   │   │   ├── Dashboard.svelte        # Artist dashboard
│   │   │   ├── ArtworkManagement.svelte
│   │   │   ├── CheckoutPage.svelte
│   │   │   ├── Admin.svelte            # Admin overview
│   │   │   └── AdminAuctions.svelte    # Admin auction management
│   │   ├── lib/
│   │   │   ├── api.js               # Unified API client (Rails + Phoenix)
│   │   │   ├── ws.js                # Phoenix channel WebSocket client
│   │   │   ├── stores.js            # Svelte stores (products, artists, events)
│   │   │   ├── authStore.js         # Auth state, JWT, session
│   │   │   ├── auctionStore.js      # Auction state via Phoenix channel
│   │   │   ├── router.svelte.js     # Hash router
│   │   │   ├── data.js              # Static fallback data (offline-first)
│   │   │   └── assets.js            # Asset catalog
│   │   └── assets/                  # SVGs, fonts, icons
│   ├── package.json
│   └── vite.config.js
│
├── rails/                            # Rails 8 backend
│   ├── app/
│   │   ├── models/
│   │   │   ├── user.rb              # Email, role (buyer/artist/admin)
│   │   │   ├── artist.rb            # Name, bio, Stripe Connect
│   │   │   ├── artwork.rb           # Title, medium, price, status, auction_mode
│   │   │   ├── artwork_image.rb     # Per-artwork images with position
│   │   │   ├── artwork_color.rb     # K-means palette (hex, Lab, coverage)
│   │   │   └── payment.rb           # Stripe transaction + escrow
│   │   ├── controllers/
│   │   │   ├── auth_controller.rb   # Magic link (login, verify, me, logout)
│   │   │   └── api/
│   │   │       ├── products_controller.rb
│   │   │       ├── artists_controller.rb
│   │   │       ├── artworks_controller.rb
│   │   │       ├── events_controller.rb
│   │   │       ├── galleries_controller.rb
│   │   │       ├── shows_controller.rb
│   │   │       ├── faqs_controller.rb
│   │   │       ├── videos_controller.rb     # Mux upload + playback URLs
│   │   │       ├── stripe_controller.rb
│   │   │       ├── payments_controller.rb
│   │   │       └── admin/
│   │   │           ├── artists_controller.rb
│   │   │           ├── artworks_controller.rb
│   │   │           ├── auctions_controller.rb
│   │   │           └── users_controller.rb
│   │   ├── services/
│   │   │   ├── magic_link_service.rb
│   │   │   ├── stripe_connect_service.rb
│   │   │   ├── escrow_service.rb
│   │   │   ├── checkout_service.rb
│   │   │   ├── color_extraction_service.rb  # Orchestrates K-means++
│   │   │   ├── kmeans_clustering.rb         # K-means++ in CIELAB
│   │   │   ├── color_math.rb               # CIELAB conversions, CIEDE2000
│   │   │   ├── image_processing_service.rb  # MiniMagick resize/optimize
│   │   │   ├── mux_service.rb              # Mux API: upload, assets, playback
│   │   │   └── session_service.rb
│   │   └── jobs/
│   │       ├── color_extraction_job.rb
│   │       ├── auto_release_job.rb
│   │       └── video_upload_job.rb          # Async Mux upload + transcode
│   ├── config/
│   │   ├── database.yml
│   │   ├── routes.rb
│   │   └── initializers/
│   │       ├── stripe.rb
│   │       └── mux.rb
│   ├── db/
│   │   ├── migrate/
│   │   ├── schema.rb
│   │   └── seeds.rb                 # Seed from existing data.js + auction data
│   ├── Gemfile
│   └── Rakefile
│
├── phoenix/                          # Phoenix real-time backend
│   ├── lib/
│   │   ├── auction/
│   │   │   ├── application.ex
│   │   │   ├── repo.ex
│   │   │   ├── schemas/
│   │   │   │   ├── auction.ex       # 4 modes, 6-state lifecycle
│   │   │   │   ├── bid.ex           # active/outbid/winning/won
│   │   │   │   ├── auction_event.ex # Immutable audit log
│   │   │   │   └── watcher.ex       # Notification subscriptions
│   │   │   ├── engine/
│   │   │   │   ├── state_machine.ex # Pure state graph (no side effects)
│   │   │   │   ├── server.ex        # GenServer per auction
│   │   │   │   ├── supervisor.ex    # DynamicSupervisor
│   │   │   │   ├── registry.ex      # Process routing
│   │   │   │   ├── rate_limiter.ex  # Per-user-per-auction
│   │   │   │   ├── drop_queue.ex    # FIFO for live_drop mode
│   │   │   │   └── event_publisher.ex
│   │   │   ├── catalog.ex           # Products context (from wholesome-era-crew)
│   │   │   ├── catalog/product.ex
│   │   │   ├── artists.ex
│   │   │   ├── artists/artist.ex
│   │   │   └── events.ex
│   │   └── auction_web/
│   │       ├── endpoint.ex
│   │       ├── router.ex
│   │       ├── controllers/
│   │       │   ├── auction_controller.ex
│   │       │   ├── product_controller.ex
│   │       │   ├── artist_controller.ex
│   │       │   ├── event_controller.ex
│   │       │   └── health_controller.ex
│   │       └── channels/
│   │           ├── auction_channel.ex  # Real-time bidding
│   │           └── community_channel.ex
│   ├── config/
│   │   ├── config.exs
│   │   ├── dev.exs
│   │   ├── prod.exs
│   │   └── test.exs
│   ├── priv/repo/
│   │   ├── migrations/
│   │   └── seeds.exs
│   ├── test/
│   └── mix.exs
│
├── desktop/                          # Tauri v2
│   ├── src/
│   │   ├── main.rs
│   │   └── lib.rs                   # Custom Rust commands
│   ├── capabilities/
│   │   └── default.json
│   ├── icons/
│   ├── tauri.conf.json              # Points to web/ build output
│   ├── Cargo.toml
│   └── Cargo.lock
│
├── shaders/                          # GLSL/WGSL shader library
│   ├── grain.frag                   # Film grain overlay
│   ├── glow.frag                    # Ambient glow from artwork dominant color
│   ├── generative.frag             # Generative art backgrounds
│   └── README.md                    # Shader documentation + usage
│
├── captured/                         # Raw wse.world download
│   ├── html/                        # Page HTML snapshots
│   ├── css/                         # Stylesheets
│   ├── images/                      # All images (logos, gallery, promo)
│   ├── videos/                      # Show recap videos
│   └── fonts/                       # Web fonts
│
├── public/assets/                    # 139 optimized product/artist images
│
├── e2e/                              # Playwright E2E tests
│   ├── tests/
│   ├── pages/                       # Page Object Model
│   ├── fixtures/
│   └── playwright.config.js
│
├── docker-compose.yml                # PostgreSQL + Redis + Rails + Phoenix
├── package.json                      # Root: dev scripts, prettier
├── .prettierrc                       # Prettier config
├── .prettierignore
└── docs/
    └── specs/
```

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Frontend | Svelte 5 (runes) | ^5.x | Reactive UI, all components |
| Styling | SCSS + CSS custom properties | latest | Design tokens, mixins, scoped styles |
| JS | Vanilla JS + JSDoc + `@ts-check` | ES2022 | Type safety without TypeScript |
| Formatting | Prettier | ^3.x | Project-wide (JS, Svelte, SCSS, JSON, MD) |
| Bundler | Vite | ^8.x | Dev server, HMR, production build |
| Desktop/Mobile | Tauri v2 | ^2.x | macOS, Windows, Linux, iOS, Android |
| Backend (CRUD) | Rails 8 | ^8.x | Admin, Stripe, auth, CRUD, color extraction, Mux |
| Backend (RT) | Phoenix | ^1.8 | Auctions, WebSockets, GenServer, catalog API |
| Language | Elixir | ^1.16 | Phoenix backend |
| Language | Ruby | ^3.3 | Rails backend |
| Language | Rust | stable | Tauri native commands |
| Database | PostgreSQL 16 | ^16 | Shared, clear ownership per service |
| Message Bus | Redis 7 | ^7 | Pub/sub between Rails and Phoenix |
| Video | Mux | API v1 | Upload, HLS streaming, thumbnails, analytics |
| Payments | Stripe Connect | latest | Artist payouts, escrow, checkout |
| Auth | Magic link + JWT | custom | Passwordless, cross-service sessions |
| Color | K-means++ CIELAB | custom | Per-artwork palette extraction |
| Shaders | GLSL | 300 es | Film grain, ambient glow, generative art |
| Testing | Vitest + ExUnit + RSpec + Playwright | latest | Full coverage per layer |

---

## Design Token System

### Token Architecture (3 layers, Figma-exportable)

```
Primitives (raw values)
    ↓ mapped by
Semantic (role-based)
    ↓ consumed by
Component (per-component overrides)
```

### Primitives (`_tokens.scss`)

```scss
// Colors
$color-cream: #FFF8E5;
$color-charcoal: #302E2E;
$color-red: #EE5340;
$color-sage: #96B5A4;
$color-teal: #647B6E;
$color-neon: #39FF14;
$color-black: #0A0A0A;
$color-white: #F0F0F0;

// Typography
$font-display: 'DM Serif Display', serif;
$font-body: 'Inter', sans-serif;
$font-mono: 'Space Mono', monospace;

$text-xs: 0.6875rem;     // 11px
$text-sm: 0.8125rem;     // 13px
$text-base: 1rem;        // 16px
$text-lg: 1.25rem;       // 20px
$text-xl: 1.5rem;        // 24px
$text-2xl: 2rem;         // 32px
$text-3xl: 3rem;         // 48px
$text-hero: 5rem;        // 80px

// Spacing (8pt grid)
$space-xs: 0.25rem;      // 4px
$space-sm: 0.5rem;       // 8px
$space-md: 1rem;         // 16px
$space-lg: 1.5rem;       // 24px
$space-xl: 2rem;         // 32px
$space-2xl: 3rem;        // 48px
$space-3xl: 4rem;        // 64px
$space-4xl: 6rem;        // 96px

// Radius
$radius-sm: 6px;
$radius-md: 10px;
$radius-lg: 16px;
$radius-pill: 999px;

// Shadows
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
$shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);

// Animation
$duration-instant: 0ms;
$duration-fast: 120ms;
$duration-base: 240ms;
$duration-slow: 400ms;
$ease-out: cubic-bezier(0.16, 1, 0.3, 1);
$ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
$ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

// Breakpoints
$bp-sm: 640px;
$bp-md: 768px;
$bp-lg: 1024px;
$bp-xl: 1280px;
```

### Semantic (`_semantic.scss`)

```scss
@use 'tokens' as *;

// Surface hierarchy
$bg: $color-cream;
$bg-elevated: lighten($color-cream, 3%);
$bg-sunken: darken($color-cream, 3%);

// Text
$text-primary: $color-charcoal;
$text-secondary: lighten($color-charcoal, 20%);
$text-muted: $color-teal;

// Interactive
$cta: $color-red;
$cta-hover: darken($color-red, 8%);
$success: $color-sage;
$auction-accent: $color-neon;

// CSS custom properties export (runtime theming + Figma sync)
:root {
  --color-bg: #{$bg};
  --color-bg-elevated: #{$bg-elevated};
  --color-bg-sunken: #{$bg-sunken};
  --color-text: #{$text-primary};
  --color-text-secondary: #{$text-secondary};
  --color-text-muted: #{$text-muted};
  --color-cta: #{$cta};
  --color-cta-hover: #{$cta-hover};
  --color-success: #{$success};
  --color-auction: #{$auction-accent};
  --font-display: #{$font-display};
  --font-body: #{$font-body};
  --font-mono: #{$font-mono};
  // Per-artwork dynamic tokens (set by JS from color pipeline)
  --artwork-primary: #{$cta};
  --artwork-secondary: #{$success};
  --artwork-accent: #{$color-teal};
}

// White-label: swap one block to rebrand
[data-theme="dark"] {
  --color-bg: #{$color-black};
  --color-text: #{$color-white};
}

[data-theme="auction"] {
  --color-cta: #{$auction-accent};
}
```

### SCSS Mixins (`_mixins.scss`)

```scss
@use 'tokens' as *;

@mixin respond($bp) {
  @if $bp == sm { @media (min-width: $bp-sm) { @content; } }
  @if $bp == md { @media (min-width: $bp-md) { @content; } }
  @if $bp == lg { @media (min-width: $bp-lg) { @content; } }
  @if $bp == xl { @media (min-width: $bp-xl) { @content; } }
}

@mixin reduced-motion {
  @media (prefers-reduced-motion: reduce) { @content; }
}

@mixin font-display { font-family: $font-display; }
@mixin font-body { font-family: $font-body; }
@mixin font-mono { font-family: $font-mono; }

@mixin gpu-accelerated {
  will-change: transform, opacity;
  transform: translateZ(0);
}

@mixin wide-gamut($property, $srgb, $p3) {
  #{$property}: #{$srgb};
  @supports (color: color(display-p3 1 1 1)) {
    #{$property}: color(display-p3 #{$p3});
  }
}
```

---

## Color Pipeline

Inspired by dcal (SMPTE-grade color science) and OpenColorIO (industry-standard transforms).

### Extraction Flow

```
Artwork image uploaded to Rails
    ↓
ColorExtractionJob (async)
    ↓
ImageProcessingService
    ├── Download + resize to 256x256 (perf)
    ├── Extract pixel array
    ↓
KmeansClustering (K-means++ in CIELAB)
    ├── Convert sRGB → XYZ → CIELAB
    ├── K-means++ initialization (smart centroids)
    ├── 32 clusters, max 20 iterations
    ├── Coverage % per cluster
    ↓
ColorMath
    ├── CIEDE2000 deduplication (merge ΔE < 2.0)
    ├── Sort by coverage (dominant first)
    ├── Convert back CIELAB → sRGB hex for display
    ├── Bradford chromatic adaptation (D50 ↔ D65)
    ↓
Store in artwork_colors table
    ├── hex, lab_l, lab_a, lab_b, coverage_pct, sort_order
    ↓
Frontend receives palette via API
    ├── Top 3 → --artwork-primary, --artwork-secondary, --artwork-accent
    ├── WCAG AA contrast validation against background
    ├── GLSL shader: glow.frag uses dominant color
    └── Wide-gamut: color(display-p3 ...) for DCI-P3 displays
```

### Color Space Awareness

| Stage | Color Space | Reason |
|-------|------------|--------|
| Storage | CIELAB (L*, a*, b*) | Perceptually uniform; distances = perceived differences |
| Comparison | CIEDE2000 | Industry standard (Sharma et al. reference) |
| Adaptation | Bradford (D50 ↔ D65) | Match illuminant between print and screen |
| Display (web) | sRGB | Universal browser support |
| Display (wide) | DCI-P3 via `color()` | Apple displays, modern monitors |
| Shader input | Linear RGB | GPU expects linear for correct blending |

### Figma Integration

Tokens export as JSON for `figma:figma-generate-library`:

```json
{
  "color": {
    "bg": { "value": "#FFF8E5", "type": "color" },
    "text": { "value": "#302E2E", "type": "color" },
    "cta": { "value": "#EE5340", "type": "color" },
    "success": { "value": "#96B5A4", "type": "color" },
    "muted": { "value": "#647B6E", "type": "color" },
    "auction": { "value": "#39FF14", "type": "color" }
  },
  "font": {
    "display": { "value": "DM Serif Display", "type": "fontFamily" },
    "body": { "value": "Inter", "type": "fontFamily" },
    "mono": { "value": "Space Mono", "type": "fontFamily" }
  },
  "spacing": {
    "xs": { "value": "4", "type": "spacing" },
    "sm": { "value": "8", "type": "spacing" },
    "md": { "value": "16", "type": "spacing" },
    "lg": { "value": "24", "type": "spacing" },
    "xl": { "value": "32", "type": "spacing" }
  }
}
```

---

## Video Pipeline (Mux)

### Architecture

```
Video uploaded (admin/artist dashboard)
    ↓
Rails VideoUploadJob (async)
    ↓
MuxService.create_asset(file_url)
    ├── Mux Direct Upload or URL ingest
    ├── Returns: asset_id, playback_id
    ├── HLS transcoding (adaptive bitrate)
    ├── Thumbnail generation (poster frame)
    └── MP4 static rendition (fallback)
    ↓
Store in videos table
    ├── mux_asset_id, mux_playback_id
    ├── title, description, duration
    ├── thumbnail_url (from Mux)
    ├── associated_to (show, event, artwork, page)
    ↓
Frontend: VideoPlayer.svelte
    ├── Mux HLS stream URL: https://stream.mux.com/{playback_id}.m3u8
    ├── Poster: https://image.mux.com/{playback_id}/thumbnail.webp
    ├── Native <video> with HLS.js polyfill (non-Safari)
    └── Responsive: quality auto-adapts to bandwidth
```

### Mux Integration Points

| Feature | Mux API | Rails Endpoint |
|---------|---------|---------------|
| Upload video | `POST /video/v1/assets` | `POST /api/videos` |
| Get playback URL | Asset → playback_ids | `GET /api/videos/:id` |
| Thumbnails | `image.mux.com/{id}/thumbnail.webp` | Included in video JSON |
| Animated GIF preview | `image.mux.com/{id}/animated.gif` | Included in video JSON |
| Analytics | Mux Data (optional) | Dashboard metrics |

### Content to Serve via Mux

- Art Intelligence show recaps (3 videos from wse.world/art-intellegience)
- Future show documentation
- Artist process videos
- Event highlights

---

## Page Inventory (25 routes)

### From wholesome-era-crew (existing, migrate to SCSS)

| Page | Route | Description |
|------|-------|-------------|
| Home | `#/` | Landing, marquee, featured products |
| About | `#/about` | WSE crew story |
| Market | `#/market` | Product catalog, category filters |
| Product Detail | `#/product/:id` | Single product, images, description |
| Roster | `#/roster` | Artist grid |
| Gallery | `#/gallery` | Monthly curated galleries |
| Gallery Detail | `#/gallery-detail/:slug` | Single gallery |
| Community | `#/community` | Community page |
| Events | `#/events` | Event timeline |
| FAQ | `#/faq` | FAQ accordion |
| Archive | `#/archive` | Show archive |
| Show Detail | `#/show/:slug` | Single show with gallery |
| Store Policy | `#/store-policy` | Legal |
| Shipping & Returns | `#/shipping-returns` | Legal |
| Production | `#/production` | Production info |
| Admin | `#/admin` | Admin CRUD dashboard |

### From auction-template (React → Svelte rebuild)

| Page | Route | Description |
|------|-------|-------------|
| Auction Room | `#/auction/:id` | Timed/open bidding UI |
| Drop Room | `#/drop/:id` | Live drop queue + claim |
| Artwork Detail | `#/artwork/:id` | Artwork + color palette + auction info |
| Artist Portfolio | `#/artist/:id` | Artist bio + all artworks |
| Login | `#/login` | Magic link email form |
| Dashboard | `#/dashboard` | Artist overview (stats, sales) |
| Artwork Management | `#/dashboard/artworks` | Artist artwork CRUD |
| Checkout | `#/checkout/:id` | Stripe payment flow |
| Admin Auctions | `#/admin/auctions` | Manage auctions |

### From wse.world (captured + rebuilt)

| Page | Route | Description |
|------|-------|-------------|
| Art Intelligence | `#/art-intelligence` | Show series: 3 videos, gallery, MetroCard, credits |

---

## Component Migration Map

### React → Svelte Rebuilds

| React (TypeScript) | Svelte (JSDoc) | Key Changes |
|-------------------|----------------|-------------|
| `AuctionRoom` | `AuctionRoom.svelte` | Phoenix channel via `ws.js`, $state for countdown |
| `DropRoom` | `DropRoom.svelte` | Queue position store, claim action |
| `CheckoutFlow` | `Checkout.svelte` | Stripe Elements, $effect for payment state |
| `ColorPalette` | `ColorPalette.svelte` | Swatch grid, coverage %, click-to-copy hex |
| `ArtworkCard` | Merged into `ProductCard.svelte` | Add auction badge, color accent border |
| `Navigation` | Merged into `Nav.svelte` | Add auth state, search input, mobile menu |
| `DashboardLayout` | `DashboardLayout.svelte` | Sidebar nav, artist context |
| `RequireAuth` | `AuthGuard.svelte` | Redirect to #/login if no JWT |
| `useAuction` hook | `auctionStore.js` | Svelte store wrapping Phoenix channel |
| `useCurrentUser` hook | `authStore.js` | Svelte store for JWT + user role |
| `useTheme` hook | CSS-only via `[data-theme]` | No JS needed — SCSS handles it |

### New Components

| Component | Purpose |
|-----------|---------|
| `VideoPlayer.svelte` | Mux HLS playback with poster + controls |
| `ShaderCanvas.svelte` | GLSL ambient background (grain, glow) |
| `ColorPalette.svelte` | K-means swatch display with WCAG badges |

---

## Database Schema

### Rails-Owned Tables

```sql
users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR NOT NULL UNIQUE,
  role VARCHAR DEFAULT 'buyer',  -- buyer, artist, admin
  artist_id BIGINT REFERENCES artists,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

artists (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  nationality VARCHAR,
  bio TEXT,
  stripe_account_id VARCHAR,
  stripe_connect_status VARCHAR DEFAULT 'pending',
  profile_image_url VARCHAR,
  location VARCHAR,
  skills TEXT[],
  suspended BOOLEAN DEFAULT false,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

artworks (
  id BIGSERIAL PRIMARY KEY,
  artist_id BIGINT NOT NULL REFERENCES artists,
  title VARCHAR NOT NULL,
  description TEXT,
  medium VARCHAR,
  year INTEGER,
  dimensions VARCHAR,
  starting_price_cents INTEGER,
  currency VARCHAR DEFAULT 'usd',
  status VARCHAR DEFAULT 'draft',  -- draft, listed, sold, archived
  auction_mode VARCHAR,  -- timed, live_drop, open_bidding, fixed_price
  created_at TIMESTAMP, updated_at TIMESTAMP
)

artwork_images (
  id BIGSERIAL PRIMARY KEY,
  artwork_id BIGINT NOT NULL REFERENCES artworks,
  url VARCHAR NOT NULL,
  position INTEGER DEFAULT 0,
  alt_text VARCHAR,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

artwork_colors (
  id BIGSERIAL PRIMARY KEY,
  artwork_id BIGINT NOT NULL REFERENCES artworks,
  hex VARCHAR(7) NOT NULL,
  lab_l FLOAT, lab_a FLOAT, lab_b FLOAT,
  coverage_pct FLOAT,
  sort_order INTEGER,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

payments (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users,
  artwork_id BIGINT REFERENCES artworks,
  amount_cents INTEGER NOT NULL,
  currency VARCHAR DEFAULT 'usd',
  status VARCHAR DEFAULT 'pending',
  stripe_payment_intent_id VARCHAR,
  stripe_transfer_id VARCHAR,
  platform_fee_cents INTEGER DEFAULT 0,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

videos (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR NOT NULL,
  description TEXT,
  mux_asset_id VARCHAR NOT NULL,
  mux_playback_id VARCHAR NOT NULL,
  duration_seconds FLOAT,
  thumbnail_url VARCHAR,
  associated_type VARCHAR,  -- show, event, artwork, page
  associated_id BIGINT,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

-- Existing wholesome-era-crew tables (migrated from SQLite)
products (
  id VARCHAR PRIMARY KEY,
  name VARCHAR NOT NULL,
  category VARCHAR NOT NULL,
  price VARCHAR NOT NULL,
  img VARCHAR,
  description TEXT,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

events (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR NOT NULL,
  date VARCHAR,
  description TEXT,
  tag VARCHAR,
  created_at TIMESTAMP, updated_at TIMESTAMP
)

shows (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR NOT NULL UNIQUE,
  title VARCHAR NOT NULL,
  date VARCHAR,
  description TEXT,
  tag VARCHAR,
  hero_image VARCHAR,
  gallery_images TEXT[],
  artists TEXT[],
  created_at TIMESTAMP, updated_at TIMESTAMP
)

galleries (
  id BIGSERIAL PRIMARY KEY,
  slug VARCHAR NOT NULL UNIQUE,
  title VARCHAR NOT NULL,
  month INTEGER,
  year INTEGER,
  images TEXT[],
  created_at TIMESTAMP, updated_at TIMESTAMP
)

faqs (
  id BIGSERIAL PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP, updated_at TIMESTAMP
)
```

### Phoenix-Owned Tables

```sql
auction_auctions (
  id BIGSERIAL PRIMARY KEY,
  artwork_id BIGINT NOT NULL,
  artist_id BIGINT NOT NULL,
  mode VARCHAR NOT NULL,  -- timed, live_drop, open_bidding, fixed_price
  status VARCHAR DEFAULT 'draft',  -- draft, scheduled, active, closing, closed, settled
  starting_price_cents INTEGER NOT NULL,
  currency VARCHAR DEFAULT 'usd',
  current_price_cents INTEGER,
  duration_minutes INTEGER,
  starts_at TIMESTAMP,
  ends_at TIMESTAMP,
  inventory_count INTEGER DEFAULT 1,
  min_bid_increment_cents INTEGER DEFAULT 100,
  anti_snipe_seconds INTEGER DEFAULT 30,
  anti_snipe_extension_seconds INTEGER DEFAULT 60,
  inserted_at TIMESTAMP, updated_at TIMESTAMP
)

auction_bids (
  id BIGSERIAL PRIMARY KEY,
  auction_id BIGINT NOT NULL REFERENCES auction_auctions,
  user_id BIGINT NOT NULL,
  amount_cents INTEGER NOT NULL,
  currency VARCHAR DEFAULT 'usd',
  status VARCHAR DEFAULT 'active',  -- active, outbid, winning, won
  inserted_at TIMESTAMP, updated_at TIMESTAMP
)

auction_events (
  id BIGSERIAL PRIMARY KEY,
  auction_id BIGINT NOT NULL REFERENCES auction_auctions,
  event_type VARCHAR NOT NULL,
  metadata JSONB,
  actor_id BIGINT,
  inserted_at TIMESTAMP
)

auction_watchers (
  id BIGSERIAL PRIMARY KEY,
  auction_id BIGINT NOT NULL REFERENCES auction_auctions,
  user_id BIGINT NOT NULL,
  inserted_at TIMESTAMP,
  UNIQUE(auction_id, user_id)
)
```

### Products vs Artworks

The `products` table holds the existing WSE catalog (prints, tie-dye, capsules, upcycled — fixed-price items sold via wse.world link). The `artworks` table holds auction-eligible pieces (originals with color palettes, artist attribution, auction modes). Over time, products may migrate to artworks as the auction system matures, but both coexist initially to avoid breaking existing data.

### Ownership Rules

| Service | Writes | Reads (cross-service) |
|---------|--------|----------------------|
| Rails | users, artists, artworks, artwork_images, artwork_colors, payments, videos, products, events, shows, galleries, faqs | auction_auctions, auction_bids (analytics) |
| Phoenix | auction_auctions, auction_bids, auction_events, auction_watchers | artists, artworks, users (read-only) |

Cross-service communication via Redis pub/sub — no direct cross-writes.

---

## API Endpoints

### Rails (port 3000)

```
# Auth
POST   /auth/login              # Send magic link email
POST   /auth/verify              # Verify token, return JWT
GET    /auth/me                  # Current user
DELETE /auth/logout              # Invalidate session

# Catalog (from wholesome-era-crew)
GET    /api/products             # List products (filterable by category)
GET    /api/products/:id         # Single product
GET    /api/artists              # List artists
GET    /api/artists/:id          # Single artist
GET    /api/events               # List events
GET    /api/shows                # List shows
GET    /api/shows/:slug          # Single show
GET    /api/galleries            # List galleries
GET    /api/galleries/:slug      # Single gallery
GET    /api/faqs                 # List FAQs

# Artworks (from auction-template)
GET    /api/artworks             # List artworks (filterable)
GET    /api/artworks/:id         # Single artwork + colors
POST   /api/artworks             # Create (artist/admin)
PATCH  /api/artworks/:id         # Update (artist/admin)
POST   /api/artworks/:id/publish # Publish (artist/admin)
POST   /api/artworks/:id/archive # Archive (artist/admin)

# Videos (Mux)
GET    /api/videos               # List videos
GET    /api/videos/:id           # Single video (playback URL)
POST   /api/videos               # Upload (admin) — triggers MuxService
DELETE /api/videos/:id           # Delete (admin)

# Payments
POST   /api/checkout             # Create Stripe PaymentIntent
GET    /api/payments             # Payment history (artist)

# Stripe Connect
POST   /api/stripe/onboard       # Start Connect onboarding
GET    /api/stripe/status         # Check onboard status

# Admin
GET    /api/admin/stats           # Dashboard metrics
CRUD   /api/admin/artists         # Manage artists
CRUD   /api/admin/artworks        # Manage artworks
CRUD   /api/admin/users           # Manage users

# Health
GET    /api/health                # Health check
```

### Phoenix (port 4000)

```
# Auctions
GET    /api/auctions              # List active auctions
GET    /api/auctions/:id          # Single auction state
POST   /api/auctions              # Create (admin)
PATCH  /api/auctions/:id/status   # Update status (admin)

# Catalog (read API, also served by Phoenix)
GET    /api/products              # List products
GET    /api/products/:id          # Single product
GET    /api/artists               # List artists
GET    /api/events                # List events
GET    /api/faqs                  # List FAQs
GET    /api/gallery               # Gallery images

# Health
GET    /health                    # Health check

# WebSocket
WS     /socket/websocket          # Phoenix channels
  - auction:{id}                  # Real-time auction state
    - new_bid, claim, purchase, close, queue:join
  - community:lobby               # Community chat
```

---

## Four Auction Modes

| Mode | Mechanic | UI Component |
|------|----------|-------------|
| **Timed** | Countdown clock; highest bid wins; anti-snipe extends if bid in last 30s | `AuctionRoom.svelte` |
| **Live Drop** | First-come-first-served; queue pre-drop; rate-limited claims | `DropRoom.svelte` |
| **Open Bidding** | No deadline; artist manually closes; bids accumulate | `AuctionRoom.svelte` (no timer) |
| **Fixed Price** | Instant purchase; inventory tracker; no bidding | `Product.svelte` (buy button) |

State machine (all modes):
```
draft → scheduled → active → closing → closed → settled
```

---

## Authentication Flow

```
1. User enters email on Login page
    ↓
2. POST /auth/login → Rails generates magic link token
    ↓
3. Email sent with verify link
    ↓
4. User clicks → POST /auth/verify?token=xxx
    ↓
5. Rails returns JWT (signed with AUTH_SECRET shared with Phoenix)
    ↓
6. Frontend stores JWT in localStorage → authStore.js
    ↓
7. API requests: Authorization: Bearer {jwt}
8. WebSocket: Phoenix channel join sends jwt in params
    ↓
9. Phoenix validates JWT → assigns user_id + role to socket
```

---

## Offline-First Strategy

The existing static data fallback (`data.js`) remains for Tauri desktop/mobile:

- **API reachable:** Fetch from Rails/Phoenix, cache in stores
- **API unreachable:** Fall back to `data.js` static arrays (25 products, 8 artists, events, FAQs)
- **Auction features:** Gracefully show "Live auctions require internet connection"
- **Videos:** Show poster thumbnail, "Video unavailable offline"

---

## wse.world Capture Plan

Using Chrome DevTools MCP to download:

| Asset Type | Source | Destination |
|-----------|--------|-------------|
| HTML | Homepage + art-intellegience page | `captured/html/` |
| CSS | Wix Thunderbolt stylesheets | `captured/css/` |
| Images | Logos, gallery photos, promo graphics | `captured/images/` |
| Videos | 3 show recap videos | `captured/videos/` → upload to Mux |
| Fonts | Wix-served web fonts | `captured/fonts/` |

After capture, the best visual elements get rebuilt natively in Svelte + SCSS. The raw captures stay as reference.

---

## Prettier Config

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "plugins": ["prettier-plugin-svelte"],
  "overrides": [
    { "files": "*.svelte", "options": { "parser": "svelte" } }
  ]
}
```

Applied to: `.js`, `.svelte`, `.scss`, `.json`, `.md`

---

## Docker Compose (Local Dev)

```yaml
services:
  postgres:
    image: postgres:16
    ports: ["5432:5432"]
    environment:
      POSTGRES_USER: wse
      POSTGRES_PASSWORD: wse_dev
      POSTGRES_DB: wse_dev
    volumes: [pgdata:/var/lib/postgresql/data]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]

  rails:
    build: ./rails
    ports: ["3000:3000"]
    depends_on: [postgres, redis]
    environment:
      DATABASE_URL: postgres://wse:wse_dev@postgres/wse_dev
      REDIS_URL: redis://redis:6379
      AUTH_SECRET: dev_shared_secret
      MUX_TOKEN_ID: ${MUX_TOKEN_ID}
      MUX_TOKEN_SECRET: ${MUX_TOKEN_SECRET}
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}

  phoenix:
    build: ./phoenix
    ports: ["4000:4000"]
    depends_on: [postgres, redis]
    environment:
      DATABASE_URL: postgres://wse:wse_dev@postgres/wse_dev
      REDIS_URL: redis://redis:6379
      AUTH_SECRET: dev_shared_secret

volumes:
  pgdata:
```

Frontend (Svelte) runs locally via `cd web && npm run dev` (port 5173).

---

## Testing Strategy

| Layer | Tool | Scope |
|-------|------|-------|
| Frontend unit | Vitest + jsdom | Components, stores, API client, router |
| Frontend E2E | Playwright | Full user flows (browse → bid → checkout) |
| Rails unit | RSpec | Models, services, controllers |
| Rails integration | RSpec + request specs | API endpoints, auth flow |
| Phoenix unit | ExUnit | Schemas, contexts, engine |
| Phoenix integration | ExUnit + channel tests | WebSocket flows, auction lifecycle |
| Visual | Maestro (mobile) | Tauri iOS/Android verification |
| Cross-service | Playwright | Rails auth → Phoenix auction → Stripe checkout |

---

## Deployment

| Service | Platform | Notes |
|---------|----------|-------|
| Rails | Railway / Fly.io | Web server + Solid Queue workers |
| Phoenix | Railway / Fly.io | Web server + GenServer supervision |
| PostgreSQL | Managed (Railway/Supabase) | Shared, single instance |
| Redis | Managed (Railway/Upstash) | Pub/sub only |
| Frontend (web) | Vercel / Cloudflare Pages | Static Vite build |
| Desktop | Tauri build | macOS, Windows, Linux binaries |
| Mobile | Tauri iOS/Android | App Store / Play Store |
| Video | Mux | HLS streaming, no self-hosting |

---

## Boundaries

### Always Do
- JSDoc on all JS functions
- Svelte 5 runes (`$state`, `$derived`, `$effect`)
- SCSS with design tokens (no inline hex colors)
- Prettier on save
- Offline-first fallback for Tauri
- K-means++ in CIELAB for color extraction
- WCAG AA contrast check on generated palettes
- Mux for all video content
- PostgreSQL with clear Rails/Phoenix ownership
- Redis pub/sub for cross-service events

### Never Do
- TypeScript (JSDoc only)
- CSS frameworks (no Tailwind, no Bootstrap)
- Direct cross-service database writes
- Store secrets in code (use environment variables)
- Skip offline fallback in Tauri builds
- Use Wix output directly in production (rebuild in Svelte)

### Ask First About
- Adding user-generated content features
- Changing the warm cream palette
- Adding SSR (breaks Tauri)
- New auction modes beyond the 4 defined
- Live streaming (beyond Mux VOD)
