# Grafterr Landing Page

React implementation of the Grafterr front-end technical assessment. The page is built as a responsive landing page with dynamic content loaded from a local JSON file through a simulated API layer.

## Chosen Stack

- React with Vite
- Functional components and hooks only
- Plain CSS with reusable design tokens in `src/styles/variables.css`

## Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Approach

- Kept all landing page copy and section configuration in `src/data/content.json`
- Loaded content through `src/services/api.js` using `fetch()` plus a simulated `1000-1500ms` delay
- Split the UI into small reusable components:
  - `GradientText`
  - `GradientButton`
  - `ProductCard`
  - `Carousel`
  - `Skeleton`
- Used custom hooks for:
  - `useContent` for async loading, retry handling, and local error state
  - `useCarousel` for responsive items-per-view logic, navigation, and mobile swipe gestures
- Added loading skeletons, retry UI, animated decorative shapes, and a 300ms carousel transition

## Implemented Sections

- Sticky navigation with dynamic links and CTA
- Hero section with gradient headline text, bordered subheadline, CTA, and floating decorative shapes
- Features section with accent title treatment, divider, responsive product carousel, and navigation arrows

## Assumptions

- The provided screenshot was used as the main visual reference because the live Figma values were not directly extracted in this environment.
- Product visuals are recreated with CSS-based mock device compositions to keep the implementation self-contained and local.
- Navigation content was included because it is part of the requested shared JSON structure, even though the screenshot focuses mainly on hero and features content.

## Verification

- `npm run lint`
- `npm run build`

## Screenshot Notes

- Add final desktop/mobile screenshots and the live deployment URL before submission.
- A comparison image against the Figma reference should also be attached in the final repository submission.
