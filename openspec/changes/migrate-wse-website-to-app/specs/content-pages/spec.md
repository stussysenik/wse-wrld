# Capability: Content Pages

## Related Capabilities
- [design-system](../design-system/spec.md) — pages consume design tokens
- [navigation](../navigation/spec.md) — footer links to content pages

## ADDED Requirements

### Requirement: Store Policy Page (REQ-CONTENT-001)
The app MUST have a Store Policy page (`#store-policy`) with WSE purchasing terms.

#### Scenario: Store policy renders
- **Given** the user navigates to `#store-policy`
- **When** the page renders
- **Then** the page displays store policy content covering returns, exchanges, and disclaimers

### Requirement: Shipping and Returns Page (REQ-CONTENT-002)
The app MUST have a Shipping & Returns page (`#shipping-returns`) with shipping information.

#### Scenario: Shipping page renders
- **Given** the user navigates to `#shipping-returns`
- **When** the page renders
- **Then** the page displays shipping rates, timelines, international shipping info, and return policy

### Requirement: Production and Collaboration Page (REQ-CONTENT-003)
The app MUST have a Production & Collaboration page (`#production`) describing how WSE creates and collaborates.

#### Scenario: Production page renders
- **Given** the user navigates to `#production`
- **When** the page renders
- **Then** the page describes the WSE production process, collaboration opportunities, and contact info

### Requirement: Enhanced Crew Roster (REQ-CONTENT-004)
The Roster page MUST include the founding crew members with accurate details from the website:
- **SIM** — Creative Director & Founder, Bangkok, Thailand. Skills: Illustration, Fine Art, Graphic Design
- **ARICK** — Garment Constructor & Creative Marketing, Baltimore, Maryland. Skills: Screen Printing, Garment Construction, Digital Marketing

#### Scenario: Founding crew members visible
- **Given** the user navigates to `#roster`
- **When** the page renders
- **Then** SIM and ARICK appear as featured crew members with their roles, locations, and skills
- **And** their profile images are loaded from local assets
