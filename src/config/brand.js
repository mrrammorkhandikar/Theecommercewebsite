export const brand = {
  name: "BRISTLE",
  shortName: "BRISTLE",
  legalName: "BRISTLE",
  tagline: "Thoughtful oral care for homes and clinics.",
  description:
    "A demonstration oral healthcare storefront for individual shoppers, families, and business buyers in India.",
  locale: "en-IN",
  currency: "INR",
  country: "India",
  logo: {
    type: "wordmark",
    ariaLabel: "BRISTLE home",
  },
  contact: {
    email: "hello@bristle.example",
    phone: "+91 00000 00000",
    supportHours: "Monday to Saturday, 10:00–18:00 IST",
    addressLines: [
      "Placeholder business address",
      "Bengaluru, Karnataka 560001",
      "India",
    ],
  },
  social: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
  business: {
    market: "India",
    gstPlaceholder: "GSTIN to be confirmed",
    supportNote:
      "Contact details are placeholders until the official brand identity is confirmed.",
  },
  seo: {
    titleTemplate: "%s | BRISTLE",
    defaultTitle: "BRISTLE | Oral care for homes and clinics",
    noIndex: true,
  },
};

export function pageTitle(title) {
  return title;
}
