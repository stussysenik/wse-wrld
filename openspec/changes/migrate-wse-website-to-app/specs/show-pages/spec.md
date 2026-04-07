# Capability: Show/Event Detail Pages

## Related Capabilities
- [design-system](../design-system/spec.md) — pages consume design tokens
- [archive-gallery](../archive-gallery/spec.md) — archive links to show pages
- [asset-pipeline](../asset-pipeline/spec.md) — show hero images and gallery photos
- [navigation](../navigation/spec.md) — shows accessible from Archive nav

## ADDED Requirements

### Requirement: Show Detail Page (REQ-SHOW-001)
The app MUST have individual detail pages for each WSE art show, accessible via `#show/:slug`.

Shows to include:
1. `wholesome-era` — Wholesome Era 1 (2022)
2. `we2` — WE2 (2023)
3. `21-hours-wishes` — 21 Hours Wishes (2023)
4. `wholesome-holidayz` — Wholesome Holidayz (2023)
5. `art-intelligence` — Art Intelligence Show Series (2024)
6. `we3-art-show` — WE3 Art Show (2024)
7. `sunnier-days-ahead` — Sunnier Days Ahead (2025)

#### Scenario: Navigate to show detail
- **Given** the user clicks a show card on the Archive page
- **When** the route changes to `#show/sunnier-days-ahead`
- **Then** the Sunnier Days Ahead detail page renders
- **And** it displays: title, date, description, hero image, photo gallery, participating artists

#### Scenario: Show page renders offline
- **Given** the Phoenix API is unreachable
- **When** the user navigates to a show detail page
- **Then** the page renders using static fallback data

### Requirement: Show Data Model (REQ-SHOW-002)
The Phoenix API MUST expose show data via `GET /api/shows` and `GET /api/shows/:slug`.

Each show record includes: `id`, `slug`, `title`, `date`, `description`, `tag`, `hero_image`, `gallery_images`, `artists`.

#### Scenario: API returns show list
- **Given** a GET request to `/api/shows`
- **When** the server responds
- **Then** the response contains a JSON array of all 7 shows
- **And** each show has `slug`, `title`, `date`, `description`, `tag`

#### Scenario: API returns show by slug
- **Given** a GET request to `/api/shows/sunnier-days-ahead`
- **When** the server responds
- **Then** the response contains the full show record including `gallery_images` and `artists`

### Requirement: Show Gallery Integration (REQ-SHOW-003)
Each show detail page MUST display a photo gallery of the event using the existing Gallery component.

#### Scenario: Show gallery renders images
- **Given** a show with 12 gallery images
- **When** the show detail page renders
- **Then** the Gallery component displays all 12 images in a responsive grid
- **And** images lazy-load as the user scrolls
