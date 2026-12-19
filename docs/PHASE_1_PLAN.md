# BRISTLE Phase 1 Implementation Plan

## Workspace inspection

- The workspace was empty at the start of Phase 1.
- No existing application files, backend, or brand assets were present.
- Node.js 22 and npm were available.

## Scope

Build a frontend-only oral healthcare e-commerce experience for the temporary brand **BRISTLE**.

Phase 1 includes:

- B2C storefront, product discovery, bundles, and quarterly subscriptions
- B2B wholesale landing, catalogue preview, registration, and quotation flows
- Cart, wishlist, simulated checkout, and demo account pages
- Draft legal placeholders, documentation, linting, and production build

Phase 1 excludes backend APIs, real authentication, payments, billing, deployment, and commercial launch.

## Technical decisions

- Next.js App Router with JavaScript and JSX
- Tailwind CSS with centralized design tokens
- Zustand for cart, wishlist, UI, and simulated session state
- Lucide React for icons
- Framer Motion for restrained motion, with reduced-motion support
- Mock data modules and a replaceable service layer
- Local SVG product imagery stored in `public/images`
- `noindex` metadata until commercial content is approved
- Simulated transactions only; no card, UPI, or password storage

## Delivery order

1. Initialize the Next.js project
2. Create brand configuration and design system
3. Add mock data and services
4. Implement storefront, product, subscription, and wholesale flows
5. Implement cart, checkout, account, support, and legal pages
6. Test responsiveness, lint, and production build
7. Complete documentation and the Phase 1 report
