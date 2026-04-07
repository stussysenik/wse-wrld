# Vision

What WSE WRLD is, where it is going, and why it exists.

---

## What This Is

WSE WRLD is the digital platform for the Wholesome Era crew -- an art collective making prints, tie-dye, capsule collections, upcycled pieces, and original works. Eight artists. Twenty-seven products. Seven past shows. One place to find all of it.

This is not a Shopify store with a logo swapped in. It is a purpose-built platform that reflects the collective's identity in every pixel -- the cream palette, the editorial typography, the gallery-like presentation. The technology serves the art, not the other way around.

---

## Why This Exists

The Wholesome Era crew's digital presence was scattered across multiple codebases, platforms, and half-finished projects. A Tauri desktop app here, a web experiment there, product data duplicated in three places.

WSE WRLD consolidates everything into a single full-stack application that deploys everywhere -- web browser, macOS desktop, Windows desktop, iOS, Android -- from one repository. One source of truth for products, artists, shows, and events. One design system. One codebase.

The goal is simple: give the collective a platform that is as intentional as the art it showcases.

---

## What It Does Today

- **Art Market** -- Browse 27 products across five categories: prints, tie-dye, capsule collections, upcycled pieces, and original artworks. Each product has detail pages with images, descriptions, pricing, and sizing.
- **Artist Roster** -- Profiles for all 8 artists in the collective. Bios, portraits, featured work.
- **Gallery** -- Monthly curated collections. A rotating exhibition space inside the app.
- **Show Archive** -- Documentation of 7 past shows with dates, venues, and context.
- **Event Timeline** -- Upcoming and past events in chronological order.
- **Community Page** -- A gathering point for the crew's extended network.
- **Admin Dashboard** -- CRUD operations for managing products, artists, and events through the API.
- **Offline Mode** -- The Tauri apps work without network access, falling back to a baked-in data layer.

---

## Design Philosophy

### Warm, Not Clinical

The cream (`#FFF8E5`) background is deliberate. White backgrounds feel sterile. Cream feels like paper, like a zine, like something you would pick up at an art show. Charcoal (`#302E2E`) text instead of pure black softens the contrast without sacrificing readability.

### Editorial, Not Generic

DM Serif Display headings give the platform the weight of a printed catalog. Inter body text keeps things readable without feeling corporate. Space Mono adds texture in the details -- prices, product codes, metadata. Three fonts, each earning its place.

### Gallery, Not Dashboard

Product pages are designed to present work, not sell widgets. Large images. Breathing room. The layout says "this is art worth looking at" instead of "add to cart and check out in 30 seconds."

### The Anti-SaaS Aesthetic

No gradient hero sections. No floating chat bubbles. No cookie consent banners covering half the viewport. No blue primary buttons. The design language is specific to the Wholesome Era crew's identity, not borrowed from a UI kit.

---

## Platform Vision

One codebase serves three platforms:

- **Web** -- Vite builds the Svelte frontend to static files. Deployed to Vercel. Accessible to anyone with a browser.
- **Desktop** -- Tauri v2 wraps the same frontend in a native window using the system webview. 5-10 MB download instead of a 150 MB Electron blob. Works offline.
- **Mobile** -- Tauri v2's iOS and Android support means the same Svelte frontend runs natively on phones and tablets. No separate React Native or Flutter app to maintain.

The Phoenix API serves all three. The Svelte stores handle the offline fallback. The design system scales from mobile viewports to desktop windows. One team, one repo, everywhere.

---

## Community and Artist Focus

This platform exists to serve artists, not to extract value from them. Every technical decision loops back to that:

- Offline-first so artists can demo work at shows without depending on venue Wi-Fi.
- Lightweight Tauri builds so the app downloads fast on any connection.
- Static data fallback so the catalog is always available, even when the server is down.
- A design system that presents work with the care it deserves.

The artists are not "content creators" generating engagement metrics. They are people making things with their hands, and this platform is built to honor that.

---

## Roadmap

What comes next, roughly in order of priority.

### Auction System

Four bidding modes to support different types of sales:

1. **Timed Auction** -- Standard countdown. Highest bid at close wins.
2. **Buy It Now** -- Fixed price, instant purchase. Simple and clear.
3. **Reserve Auction** -- Minimum price must be met. If not, the piece does not sell.
4. **Silent Auction** -- Sealed bids. No one sees what others bid. Winner revealed at close.

Real-time bid updates via Phoenix Channels. Live state synchronized across all connected clients.

### Stripe Connect

Each artist gets their own connected Stripe account. When a piece sells, payment goes directly to the artist with a platform fee split. No manual invoicing, no waiting for the collective to redistribute funds. Artists get paid immediately.

### Magic Link Authentication

No passwords. Enter your email, get a link, click it, you are in. Session tokens with expiration. Simple, secure, and nobody has to remember a password for an art platform.

### Color Pipeline

Algorithmic color extraction from product images using K-means++ clustering in CIELAB color space. Every product gets an automatically generated palette that reflects its actual visual content. These palettes feed into:

- Dynamic product page theming (the page adapts to the art)
- Color-based search and filtering (find pieces by palette)
- Visual cohesion across gallery layouts

CIELAB is used instead of RGB because it is perceptually uniform -- colors that look similar to human eyes are numerically close in CIELAB space. K-means++ ensures stable, representative cluster selection.

### Mux Video Streaming

Video content for artist process documentation, show recaps, and studio tours. Mux handles adaptive bitrate streaming, so video works on fast connections and slow ones without manual encoding.

### GLSL Shaders

Custom WebGL shader effects for interactive visual elements. Generative backgrounds, transition effects, and art-driven UI moments that go beyond what CSS can do. The platform itself becomes a canvas.

---

## The Long Game

WSE WRLD is not trying to be the next big marketplace. It is trying to be the best possible digital home for one specific art collective. Every feature, every design decision, every technology choice is evaluated against a single question: does this serve the artists and the community around them?

If the answer is no, it does not ship.
