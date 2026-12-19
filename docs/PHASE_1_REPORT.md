# Phase 1 report

## Status

Phase 1 frontend development is complete. The application is a demonstration storefront only. No backend, payment gateway, real authentication, or Vercel deployment was started.

The Next.js project now lives at the repository root so Vercel can import and deploy it with the default settings. It was originally nested in `bristle-web` because the workspace folder name contains capital letters that `create-next-app` rejected.

## Technologies

- Next.js 16.5.3 with App Router
- React 19.3.1
- JavaScript and JSX
- Tailwind CSS 4.3.3
- Zustand 5.1.0
- Lucide React 1.94.0
- Framer Motion 15.0.3
- ESLint 10.17.0 with `eslint-config-next` 16.5.3
- npm

## Folder structure

```text
docs/
public/images/
scripts/generate-placeholders.mjs
src/
  app/
  components/
    account/
    cart/
    common/
    home/
    layout/
    product/
    subscription/
    wholesale/
  config/
  data/
  hooks/
  services/
  store/
  styles/
  utils/
README.md
```

## Pages implemented

Public storefront: `/`, `/shop`, `/category/[slug]`, `/product/[slug]`, `/search`, `/bundles`, `/bundles/[slug]`, `/subscriptions`, `/subscriptions/[slug]`, `/oral-health`, `/oral-health/[slug]`, `/about`, `/contact`, `/faq`.

B2B: `/wholesale`, `/wholesale/catalog`, `/wholesale/register`, `/wholesale/quote`.

Shopping: `/cart`, `/wishlist`, `/checkout`, `/order-confirmation`.

Account: `/login`, `/register`, `/account`, `/account/orders`, `/account/subscriptions`, `/account/addresses`.

Legal: `/privacy-policy`, `/terms-and-conditions`, `/shipping-policy`, `/return-policy`, `/subscription-policy`.

Also implemented: loading, error, and 404 states, plus `robots.txt`.

## Features

- Centralized brand configuration and CSS design tokens
- Fictional catalogue with local SVG placeholder imagery
- Product search, filters, sorting, load more, and mobile filter drawer
- Product details with variants, quantity, wishlist, and cart actions
- One-time bundles and quarterly subscription kits
- Persistent cart and wishlist
- Simulated Indian checkout without collecting payment credentials
- Demo account session that stores name and email only
- Wholesale catalogue, MOQ, tier pricing, registration, and quotation enquiry
- Draft legal pages marked for review
- `noindex` metadata and `robots.txt` disallow

## Mock data

- 43 products
- 8 fictional brands
- 13 categories
- 8 oral health concern collections
- 6 bundles
- 5 quarterly subscription plans
- Wholesale tiers on eligible products, with a default minimum order quantity of 12

## Verification executed

- ESLint: passed
- Production build: passed, 107 static pages generated; `/search` and `/wholesale/quote` are dynamic
- Browser checks against the production server at `http://localhost:3000`
- Responsive overflow checks at 360, 390, 768, 1024, 1280, and 1440 CSS pixels
- Catalogue filter, sort, empty search, cart persistence, wishlist, bundle add, subscription selection, demo account hydration, and wholesale catalogue preview

## Known limitations

- All commerce, authentication, subscriptions, and wholesale submissions are simulated
- Product imagery is placeholder SVG art
- Contact, GSTIN, and social links are placeholders
- Legal pages are drafts and must not be used commercially
- Framer Motion is installed; most motion currently uses CSS with reduced-motion support
- Desktop primary navigation appears from the extra-large breakpoint so search and account actions remain visible on laptop widths
- The demonstration site is marked `noindex` until commercial content is approved

## Local run

```bash
npm install
npm run dev
```

Production check:

```bash
npm run lint
npm run build
npm run start
```

## Vercel readiness

The production build succeeds. The app lives at the repository root, has no hardcoded localhost URLs, no required environment variables, local image assets, and a root `.gitignore`. Vercel can import the GitHub repository with the Next.js preset and default build settings. Deployment itself was not performed in this phase.

## Decisions made without explicit guidance

- Nested the app in `bristle-web` after the capitalized workspace name blocked scaffolding, then moved it to the repository root for Vercel
- Used fictional demonstration brands instead of real commercial brands
- Generated local SVG placeholders rather than external image URLs
- Set free shipping at ₹799, standard shipping at ₹49, and express shipping at ₹99
- Stored cart, wishlist, and non-sensitive demo session data in local storage
- Kept wholesale enquiries separate from consumer checkout

## Recommended next steps

Wait for approval before Phase 2. After review, test and refine the frontend, then prepare a Vercel preview only when explicitly requested.
