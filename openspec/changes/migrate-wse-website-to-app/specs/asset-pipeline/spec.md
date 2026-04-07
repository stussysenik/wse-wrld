# Capability: Asset Pipeline

## Related Capabilities
- [design-system](../design-system/spec.md) — brand SVGs are design assets
- [show-pages](../show-pages/spec.md) — show hero images and galleries
- [content-pages](../content-pages/spec.md) — crew member photos

## ADDED Requirements

### Requirement: Download Missing Wix Assets (REQ-ASSET-001)
All images and media referenced on wse.world that are not already in `public/assets/` MUST be downloaded and self-hosted.

Asset categories to download:
1. **SVG logos** — 2 main brand SVGs to `public/assets/svg/`
2. **Crew photos** — SIM and ARICK portraits to `public/assets/`
3. **Banner images** — Page heroes not yet downloaded to `public/assets/`
4. **Show gallery images** — Event photos not in the 139 existing to `public/assets/`
5. **GIF animations** — Animated elements to `public/assets/`

#### Scenario: All assets self-hosted
- **Given** the app is built for Tauri
- **When** any page loads
- **Then** zero image requests go to `static.wixstatic.com`
- **And** all images load from `public/assets/` or `assets/` relative paths

### Requirement: Asset Catalog Update (REQ-ASSET-002)
The `src/lib/assets.js` module MUST be updated with entries for all new assets, maintaining the existing naming convention.

#### Scenario: New assets registered in catalog
- **Given** new show hero images are downloaded
- **When** `assets.js` is loaded
- **Then** `SHOW_IMAGES` export contains mappings for all 7 show hero images
- **And** `CREW_IMAGES` export contains mappings for SIM and ARICK
- **And** `BRANDING` export includes SVG logo paths

### Requirement: Asset Download Script (REQ-ASSET-003)
A Node.js script (`scripts/download-assets.js`) MUST exist to automate downloading missing Wix static assets.

#### Scenario: Script downloads missing assets
- **Given** the script is run via `node scripts/download-assets.js`
- **When** it completes
- **Then** all missing assets are saved to `public/assets/`
- **And** a summary is printed showing downloaded count and any failures
