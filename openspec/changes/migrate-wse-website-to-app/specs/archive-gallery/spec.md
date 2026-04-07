# Capability: Archive & Monthly Galleries

## Related Capabilities
- [show-pages](../show-pages/spec.md) — archive links to show detail pages
- [design-system](../design-system/spec.md) — pages consume design tokens
- [asset-pipeline](../asset-pipeline/spec.md) — gallery images

## ADDED Requirements

### Requirement: Archive Page (REQ-ARCH-001)
The app MUST have an Archive page (`#archive`) that displays all past shows and monthly galleries in reverse chronological order.

#### Scenario: Archive page lists all shows
- **Given** the user navigates to `#archive`
- **When** the page renders
- **Then** all 7 shows are displayed as cards with title, date, tag, and hero image
- **And** shows are ordered newest-first
- **And** clicking a show card navigates to `#show/:slug`

#### Scenario: Archive page lists monthly galleries
- **Given** monthly galleries exist in the database
- **When** the Archive page renders
- **Then** monthly gallery entries appear in a separate section
- **And** clicking a gallery card navigates to `#gallery/:slug`

### Requirement: Monthly Gallery Page (REQ-ARCH-002)
The app MUST have a monthly gallery detail page (`#gallery/:slug`) displaying a curated set of images for that month.

#### Scenario: Monthly gallery renders
- **Given** the user navigates to `#gallery/january-2025`
- **When** the page renders
- **Then** the gallery title and date are displayed
- **And** all images for that month render in a responsive masonry-style grid

### Requirement: Gallery API Endpoints (REQ-ARCH-003)
The Phoenix API MUST expose monthly gallery data via `GET /api/galleries` and `GET /api/galleries/:slug`.

#### Scenario: API returns gallery list
- **Given** a GET request to `/api/galleries`
- **When** the server responds
- **Then** the response contains a JSON array of gallery months with `slug`, `title`, `month`, `year`

#### Scenario: API returns gallery detail
- **Given** a GET request to `/api/galleries/january-2025`
- **When** the server responds
- **Then** the response contains the full gallery record including `images` array
