# BRISTLE frontend (Phase 1)

BRISTLE is a temporary project name for an oral healthcare e-commerce demonstration. The official brand identity has not been confirmed.

This repository currently contains the Phase 1 frontend only. There is no backend, payment gateway, or real authentication.

## Requirements

- Node.js 20.9 or later
- npm

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint
- `npm run generate:placeholders` regenerates local SVG placeholder images

## Demo notes

- Catalogue brands, prices, and product copy are fictional demonstration data
- Cart and wishlist persist in local storage
- Checkout, login, subscriptions, and wholesale forms are simulated
- Passwords are not stored
- The site is marked `noindex` until commercial content is approved

## Documentation

See the `docs` folder for architecture, design system, business logic, roadmap, and the Phase 1 report.
