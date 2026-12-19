# BRISTLE frontend (Phase 1)

BRISTLE is a temporary project name for an oral healthcare e-commerce demonstration. The official brand identity has not been confirmed.

This repository contains the Phase 1 frontend only. There is no backend, payment gateway, or real authentication.

## Requirements

- Node.js 22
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

## Deploy on Vercel

This is a standard Next.js App Router project at the repository root, so Vercel can import it with the default settings.

1. Push this repository to GitHub
2. In Vercel, choose **Add New Project** and import `Theecommercewebsite`
3. Leave Framework Preset as **Next.js**
4. Leave Root Directory as the repository root
5. Leave Build Command and Output Directory as the defaults
6. No environment variables are required
7. Deploy

The project pins Node.js 22 in `package.json` so Vercel uses a supported runtime.

## Demo notes

- Catalogue brands, prices, and product copy are fictional demonstration data
- Cart and wishlist persist in local storage
- Checkout, login, subscriptions, and wholesale forms are simulated
- Passwords are not stored
- The site is marked `noindex` until commercial content is approved

## Documentation

See the `docs` folder for architecture, design system, business logic, roadmap, and the Phase 1 report.
