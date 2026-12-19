# Frontend architecture

## Stack

- Next.js App Router
- React
- JavaScript and JSX
- Tailwind CSS
- Zustand
- Lucide React
- Framer Motion is available for restrained motion; most interactions currently use CSS transitions and reduced-motion support

## Folder structure

```text
src/
  app/                 Route pages, layouts, loading, error, and not-found states
  components/          UI grouped by feature
  config/              Brand, navigation, and commerce settings
  data/                Mock catalogue and content
  services/            Replaceable data-access functions
  store/               Cart, wishlist, UI, auth, and account state
  hooks/               Client hooks
  utils/               Currency, pricing, and validation
  styles/              Token notes
public/images/         Local placeholder imagery
docs/                  Project documentation
```

## Rendering approach

- Server components load catalogue and content through services
- Client components handle cart, filters, forms, drawers, and demo session state
- Mock services return promises so they can later be replaced with API calls

## State

- Cart: `src/store/cartStore.js`, persisted as `bristle-cart-v1`
- Wishlist: `src/store/wishlistStore.js`, persisted as `bristle-wishlist-v1`
- Demo session: `src/store/authStore.js`, stores name and email only
- Demo account records: `src/store/accountStore.js`
- Hydration: `src/store/hydrationStore.js` waits for persisted stores before empty states or account redirects

Persisted Zustand stores use `skipHydration`. `useHydratedStores` rehydrates them on the client so a full page reload does not flash empty cart, wishlist, or login states.

Passwords are never written to local storage.

## Future backend integration points

Replace service functions in `src/services/` with HTTP clients. Keep page and component contracts stable:

- `getProducts`, `getProductBySlug`, `searchProducts`, `filterProducts`
- `getBundles`, `getSubscriptionPlans`
- `getWholesaleProducts`
- `submitDemoOrder`, `submitDemoEnquiry`, `simulateLogin`
