# Business logic

## B2C purchasing

Customers can:

- Buy individual products
- Buy one-time bundles
- Buy oral care kits
- Choose quarterly subscription plans
- Discover products by category or oral health concern

Prices, MRP, discounts, and totals are calculated in `src/utils/pricing.js` and `src/utils/currency.js`.

## Quarterly subscriptions

Each plan shows:

- Included products and quantities
- One-time three-month kit price
- Subscription price per delivery
- Savings versus one-time purchase
- Delivery every three months

The charged subscription amount is the quarterly delivery price. A monthly equivalent is not presented as the amount charged.

Subscription management in the account area is a preview only. No recurring billing exists in Phase 1.

## Cart totals

Checkout distinguishes:

- One-time purchase subtotal
- Subscription amount due for the first delivery
- Future recurring subscription amount
- Estimated shipping
- Total payable in the simulated order

Shipping is free at or above the configured threshold in `src/config/commerce.js`.

## B2B purchasing

Wholesale stays separate from consumer checkout.

Business users can:

- Preview wholesale products
- See minimum order quantities
- See demonstration tier pricing
- Submit a simulated registration
- Request a quotation, including recurring supply enquiries

GSTIN is format-checked only. The demo never claims that a business or GSTIN was verified.
