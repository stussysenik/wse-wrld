# Capability: Navigation

## Related Capabilities
- [design-system](../design-system/spec.md) — nav styling uses design tokens
- [show-pages](../show-pages/spec.md) — shows accessible from Archive
- [content-pages](../content-pages/spec.md) — footer links to content pages
- [archive-gallery](../archive-gallery/spec.md) — Archive in primary nav

## MODIFIED Requirements

### Requirement: Primary Navigation (REQ-NAV-001)
The app navigation MUST match the website structure:

**Header nav links**: Home, About, Roster, Market, Archive, Community

#### Scenario: Nav renders all links
- **Given** the app loads
- **When** the navigation bar renders
- **Then** it displays links for: Home, About, Roster, Market, Archive, Community
- **And** the current page link is highlighted as active

#### Scenario: Archive link added
- **Given** the navigation bar
- **When** the user clicks Archive
- **Then** the route changes to `#archive`
- **And** the Archive page renders

### Requirement: Footer Navigation (REQ-NAV-002)
The footer MUST include links to content pages and external resources.

**Footer links**: FAQ, Store Policy, Shipping and Returns, Production and Collaboration
**Contact**: wholesomeera.us@gmail.com
**Social**: Instagram (@wsecrew)

#### Scenario: Footer renders all links
- **Given** any page in the app
- **When** the footer renders
- **Then** it displays links to FAQ, Store Policy, Shipping and Returns, Production and Collaboration
- **And** it displays the email contact and Instagram link

### Requirement: Router Extensions (REQ-NAV-003)
The hash router MUST support these new routes:
- `#archive` — Archive page
- `#show/:slug` — Show detail page
- `#gallery/:slug` — Monthly gallery page
- `#store-policy` — Store Policy page
- `#shipping-returns` — Shipping and Returns page
- `#production` — Production and Collaboration page

#### Scenario: New routes resolve correctly
- **Given** the user navigates to `#show/sunnier-days-ahead`
- **When** the router processes the hash
- **Then** the ShowDetail component renders with slug `sunnier-days-ahead`
