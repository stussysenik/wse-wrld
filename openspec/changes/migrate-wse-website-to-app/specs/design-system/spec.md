# Capability: Design System

## Related Capabilities
- [navigation](../navigation/spec.md) — nav styling depends on design tokens
- [show-pages](../show-pages/spec.md) — pages consume design tokens
- [asset-pipeline](../asset-pipeline/spec.md) — brand SVGs are design assets

## MODIFIED Requirements

### Requirement: Color Palette (REQ-DS-001)
The app MUST use the WSE warm cream/earth-tone color palette matching the website brand identity.

**CSS custom properties to set:**
- `--bg`: `#FFF8E5` (warm cream background)
- `--fg`: `#302E2E` (charcoal text)
- `--accent`: `#EE5340` (red-orange CTAs)
- `--accent2`: `#96B5A4` (sage green secondary)
- `--accent3`: `#647B6E` (olive green tertiary)
- `--muted`: `#64615C` (warm gray muted text)
- `--card`: `#CBC6B7` (warm gray cards)
- `--card-hover`: `#98938A` (medium warm gray hover)
- `--border`: `#C7DAD0` (sage border)

#### Scenario: Homepage renders with cream background
- **Given** the app loads the home page
- **When** the page is fully rendered
- **Then** the body background color is `#FFF8E5`
- **And** the primary text color is `#302E2E`
- **And** accent elements use `#EE5340`

#### Scenario: Cards use warm gray styling
- **Given** a product card is rendered on the Market page
- **When** the user views the card
- **Then** the card background is `#CBC6B7`
- **And** on hover the card background transitions to `#98938A`

### Requirement: Typography (REQ-DS-002)
The app MUST use the WSE font stack with appropriate fallbacks.

- Display/headings: Gaude (fallback: `'DM Serif Display', serif`)
- Body text: Neue Haas Unica Pro (fallback: `'Inter', sans-serif`)
- Utility text: DIN Next W01 Light (fallback: `'Space Grotesk', sans-serif`)

#### Scenario: Headings render in display font
- **Given** any page with an h1 or h2 heading
- **When** the page renders
- **Then** headings use the display font stack (Gaude or fallback)
- **And** body paragraphs use the body font stack

### Requirement: Button Styling (REQ-DS-003)
Buttons MUST match WSE website styling: green fill with cream text, inverting on hover.

#### Scenario: Primary button appearance
- **Given** a primary action button
- **When** rendered
- **Then** the button has background `#647B6E` and text color `#FFF8E5`
- **And** on hover the colors invert (cream bg, green text)

### Requirement: Dark Mode Preservation (REQ-DS-004)
The app MUST preserve the current dark theme as an optional dark mode toggle for future use, stored as an alternate set of CSS custom properties.

#### Scenario: Dark mode CSS variables exist
- **Given** the app.css file
- **When** a `[data-theme="dark"]` selector is present
- **Then** it contains the original dark theme values as an override set
