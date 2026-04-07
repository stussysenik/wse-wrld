# Migrate WSE Website to App

## Change ID
`migrate-wse-website-to-app`

## Status
`applied`

## Summary
Bring the full content, assets, and design language of https://www.wse.world/ into the existing Svelte 5 + Phoenix + Tauri app. The website is currently a Wix-hosted site with 37 routes, rich gallery content, event show pages, an e-commerce storefront, and a warm earth-tone design system. The app currently has 10 pages with a dark theme and 139 assets. This change bridges that gap.

## Why
The crew needs a native app experience that faithfully represents the WSE brand as it exists on the web. The current app has solid infrastructure (Svelte 5 + Phoenix API + Tauri) but diverges from the website in design language, content depth, and asset coverage. Users visiting the app should feel the same brand identity as the website. The Wix site has accumulated rich content (7 art shows, monthly galleries, crew profiles, 37 pages) that the app doesn't yet surface — this migration closes that gap before official launch.

## Scope

### In Scope
1. **Design system overhaul** — Migrate from dark theme to WSE warm cream/earth-tone palette, adopt Gaude + Neue Haas Unica Pro typography
2. **Show/event detail pages** — Individual pages for each art show (Wholesome Era, WE2, WE3, Wholesome Holidayz, Sunnier Days Ahead, Art Intelligence)
3. **Archive page** — Browse past shows and content
4. **Monthly gallery pages** — Rotating curated galleries with date organization
5. **Content pages** — Store Policy, Shipping & Returns, Production & Collaboration
6. **Enhanced crew roster** — Add SIM (Creative Director/Founder, Bangkok) and ARICK (Garment Constructor, Baltimore) with accurate bios
7. **Asset pipeline** — Download all missing Wix static assets (SVGs, banners, crew photos, GIFs) into `public/assets/`
8. **Navigation overhaul** — Match website nav structure (Home, About, Roster, Community, Market, Archive)
9. **SVG branding** — Integrate WSE vector logos and brand elements
10. **Phoenix API extensions** — New endpoints for shows, galleries, store policies
11. **Build verification** — FlowDeck iOS simulator build + Maestro E2E tests

### Out of Scope
- Member login/account system (Wix Members integration)
- Payment processing / checkout flow (link to wse.world per SPEC.md)
- Wix Stores migration (products stay in Phoenix DB)
- Search functionality (deferred)
- Side cart popup (purchases external)

## Impact
- **Frontend**: ~8 new pages, design system rewrite, nav restructure
- **Backend**: 3 new Phoenix contexts (Shows, Galleries, Policies), new API endpoints
- **Assets**: ~30-50 additional images/SVGs to download
- **Database**: New tables for shows, gallery_months, policies
- **Tests**: New Vitest + ExUnit + Maestro tests for all additions

## Risks
1. **Font licensing**: Gaude and Neue Haas Unica Pro are commercial fonts — may need web font licenses or fallbacks
2. **Wix asset availability**: Static URLs may change; we download and self-host all assets
3. **Design system migration**: Touching every component — risk of visual regressions
4. **Build size**: Additional assets increase bundle size for Tauri mobile builds

## Dependencies
- Design system must land before any new page work
- Asset download must complete before pages that reference new images
- Phoenix API extensions can parallel with frontend work using static data fallback
