# Design: Migrate WSE Website to App

## Architecture Overview

```mermaid
mindmap
  root((WSE Website → App Migration))
    Design System
      Color palette swap
      Typography migration
      Component restyling
      Brand SVG integration
    New Pages
      Show detail pages x6
      Archive browser
      Monthly galleries
      Store policy
      Shipping & returns
      Production & collab
    Asset Pipeline
      Wix static download
      SVG logos
      Crew photos
      Banner images
      GIF animations
    Backend Extensions
      Shows context + API
      Galleries context + API
      Policies context + API
      DB migrations
    Navigation
      Restructured nav
      Show sub-routes
      Shop category routes
    Verification
      FlowDeck iOS build
      Maestro E2E flows
      Visual regression
```

## Design System Migration

### Current App (Dark Theme)
```
--bg: #0a0a0a          (near black)
--fg: #f5f0eb          (warm white)
--accent: #ff5c35      (red-orange)
--accent2: #7b61ff     (purple)
--accent3: #00d4aa     (teal)
--font: Space Grotesk
--mono: Space Mono
```

### Target (WSE Website Theme)
```
--bg: #FFF8E5          (warm cream)
--fg: #302E2E          (near-black charcoal)
--accent: #EE5340      (red-orange — similar!)
--accent2: #96B5A4     (sage green)
--accent3: #647B6E     (olive/forest green)
--muted: #64615C       (warm gray)
--card: #CBC6B7        (warm gray card)
--card-hover: #98938A  (medium warm gray)
--border: #C7DAD0      (sage border)
--font-display: Gaude, sans-serif
--font-body: 'Neue Haas Unica Pro', sans-serif
--font-utility: 'DIN Next W01 Light', sans-serif
```

### Migration Strategy
The accent color (#EE5340 vs #ff5c35) is very close — minimal disruption. The biggest shift is background (dark → cream) and text (light → dark). CSS custom properties make this a single-file change in `app.css`, but every component needs visual verification.

**Font fallback plan**: If commercial fonts aren't available, use:
- Gaude → `'DM Serif Display', serif` (similar display serif)
- Neue Haas Unica Pro → `'Inter', sans-serif` (similar humanist sans)
- DIN Next → `'Space Grotesk', sans-serif` (already in use, similar feel)

## Page Architecture

### Show Detail Pages
Each show gets a dedicated page with:
- Hero image/banner
- Show title + date + description
- Photo gallery grid (reuse Gallery component)
- Artist list (who participated)
- Link back to Archive

**Data model**: `shows` table with `slug`, `title`, `date`, `description`, `tag`, `hero_image`, `gallery_images` (JSON array).

**Router**: `#show/:slug` → `ShowDetail.svelte`

### Archive Page
Grid/list of all past shows, sorted by date descending. Each card links to show detail. Reuses the card component pattern.

### Monthly Gallery
Curated monthly gallery pages. Data model: `gallery_months` table with `month`, `year`, `title`, `images` (JSON array). Router: `#gallery/:id`.

### Content Pages (Store Policy, Shipping, Production)
Static content pages. Data stored as markdown in the policies table or as static Svelte components (simpler). These are rarely-changing content — static Svelte files are sufficient.

## Database Schema Extensions

```sql
-- Shows (art exhibitions)
CREATE TABLE shows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  description TEXT,
  tag TEXT,
  hero_image TEXT,
  gallery_images TEXT DEFAULT '[]',  -- JSON array of image filenames
  artists TEXT DEFAULT '[]',          -- JSON array of artist names
  inserted_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Monthly Galleries
CREATE TABLE gallery_months (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  month INTEGER NOT NULL,
  year INTEGER NOT NULL,
  images TEXT DEFAULT '[]',  -- JSON array of image filenames
  inserted_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

Content pages (Store Policy, Shipping, Production & Collaboration) will be static Svelte components — no DB needed.

## Navigation Structure

```
HOME | ABOUT | ROSTER | MARKET | ARCHIVE | COMMUNITY
                                    |
                        ┌───────────┼───────────┐
                    Show pages   Monthly      Past events
                    (detail)     Galleries    timeline
```

Footer adds: Store Policy, Shipping & Returns, Production & Collaboration, FAQ

## Asset Pipeline

1. **Download script**: Node script that fetches all missing Wix static assets via `https://static.wixstatic.com/media/{id}~mv2.{ext}/v1/fill/w_600,h_600/{id}.{ext}`
2. **SVG extraction**: Download the 2 main SVG brand assets and save to `public/assets/svg/`
3. **New crew photos**: Download SIM and ARICK photos
4. **Banner images**: Download all page hero/banner images not yet in assets

All assets self-hosted in `public/assets/` — no runtime dependency on Wix CDN.

## Build & Test Strategy

### FlowDeck
- Build: `flowdeck build --platform ios`
- Run simulator: `flowdeck run --simulator`
- Verify: all pages render, assets load, nav works

### Maestro E2E
- New flows for: show detail navigation, archive browsing, gallery swiping, content page rendering
- Verify design system: screenshot comparison for key pages

### Existing Tests
- Update Vitest tests for new pages and design system changes
- Update ExUnit tests for new Phoenix contexts/controllers
- Update Playwright/Cypress specs for new routes
