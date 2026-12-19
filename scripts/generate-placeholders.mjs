import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public", "images");

const palettes = {
  aurelle: ["#123D35", "#B9DCD0", "#F7F8F4"],
  nivara: ["#1F4E46", "#D7E8E1", "#F4F7F5"],
  mintwell: ["#245C4A", "#C9E4D8", "#F6FAF7"],
  pearlune: ["#2C4A45", "#E4F0EB", "#FBFCFA"],
  kidora: ["#1D5A62", "#C5E4E6", "#F5FBFC"],
  flossa: ["#314C3F", "#D5E6D8", "#F7FAF6"],
  brightarc: ["#163F4A", "#C9DDE3", "#F4F8F9"],
  orthiva: ["#3A4A42", "#D9E3DC", "#F8F9F7"],
};

function svgCard({ title, subtitle, brandId, kind }) {
  const [primary, secondary, background] = palettes[brandId] || palettes.aurelle;
  const shape =
    kind === "tube"
      ? `<rect x="168" y="78" width="84" height="168" rx="18" fill="${primary}"/><rect x="184" y="52" width="52" height="34" rx="8" fill="${secondary}"/>`
      : kind === "bottle"
        ? `<rect x="170" y="92" width="80" height="150" rx="22" fill="${primary}"/><rect x="190" y="62" width="40" height="36" rx="8" fill="${secondary}"/>`
        : kind === "kit"
          ? `<rect x="118" y="108" width="184" height="112" rx="16" fill="${primary}"/><rect x="138" y="88" width="144" height="28" rx="8" fill="${secondary}"/>`
          : kind === "electric"
            ? `<rect x="196" y="58" width="28" height="86" rx="12" fill="${secondary}"/><rect x="184" y="136" width="52" height="118" rx="20" fill="${primary}"/>`
            : `<rect x="198" y="56" width="24" height="132" rx="12" fill="${secondary}"/><rect x="188" y="176" width="44" height="78" rx="16" fill="${primary}"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="840" viewBox="0 0 420 420" role="img" aria-label="${title}">
  <rect width="420" height="420" fill="${background}"/>
  <circle cx="210" cy="196" r="118" fill="${secondary}" opacity="0.55"/>
  ${shape}
  <text x="210" y="352" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="${primary}">${title}</text>
  <text x="210" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="${primary}" opacity="0.75">${subtitle}</text>
</svg>`;
}

function writeSvg(relativePath, contents) {
  const fullPath = join(publicDir, relativePath);
  mkdirSync(dirname(fullPath), { recursive: true });
  writeFileSync(fullPath, contents, "utf8");
}

const products = [
  ["aurelle-soft-daily-toothbrush", "Soft Daily Brush", "Aurelle", "aurelle", "brush"],
  ["nivara-charcoal-manual-toothbrush", "Charcoal Manual Brush", "Nivara", "nivara", "brush"],
  ["mintwell-sensitive-manual-brush", "Sensitive Manual Brush", "Mintwell", "mintwell", "brush"],
  ["aurelle-medium-daily-toothbrush", "Medium Daily Brush", "Aurelle", "aurelle", "brush"],
  ["brightarc-sonic-electric-toothbrush", "Sonic Electric Brush", "Brightarc", "brightarc", "electric"],
  ["aurelle-rechargeable-electric-brush", "Rechargeable Brush", "Aurelle", "aurelle", "electric"],
  ["aurelle-electric-brush-heads", "Replacement Brush Heads", "Aurelle", "aurelle", "brush"],
  ["nivara-fluoride-daily-toothpaste", "Daily Fluoride Paste", "Nivara", "nivara", "tube"],
  ["mintwell-sensitive-toothpaste", "Sensitive Toothpaste", "Mintwell", "mintwell", "tube"],
  ["pearlune-gum-care-toothpaste", "Gum Care Toothpaste", "Pearlune", "pearlune", "tube"],
  ["brightarc-cavity-care-toothpaste", "Cavity Care Toothpaste", "Brightarc", "brightarc", "tube"],
  ["pearlune-enamel-care-toothpaste", "Enamel Care Toothpaste", "Pearlune", "pearlune", "tube"],
  ["nivara-mild-mint-toothpaste", "Mild Mint Toothpaste", "Nivara", "nivara", "tube"],
  ["mintwell-alcohol-free-mouthwash", "Alcohol-Free Rinse", "Mintwell", "mintwell", "bottle"],
  ["nivara-fresh-breath-rinse", "Fresh Breath Rinse", "Nivara", "nivara", "bottle"],
  ["pearlune-whitening-mouthwash", "Whitening Mouthwash", "Pearlune", "pearlune", "bottle"],
  ["flossa-waxed-dental-floss", "Waxed Dental Floss", "Flossa", "flossa", "kit"],
  ["flossa-expanding-floss", "Expanding Floss", "Flossa", "flossa", "kit"],
  ["flossa-tape-floss", "Dental Floss Tape", "Flossa", "flossa", "kit"],
  ["flossa-interdental-brush-pack", "Interdental Brush Pack", "Flossa", "flossa", "brush"],
  ["orthiva-interdental-brush-set", "Ortho Interdental Set", "Orthiva", "orthiva", "brush"],
  ["aurelle-copper-tongue-cleaner", "Tongue Cleaner", "Aurelle", "aurelle", "brush"],
  ["nivara-tongue-cleaner", "Everyday Tongue Cleaner", "Nivara", "nivara", "brush"],
  ["pearlune-whitening-toothpaste", "Whitening Toothpaste", "Pearlune", "pearlune", "tube"],
  ["brightarc-whitening-strips", "Whitening Strips", "Brightarc", "brightarc", "kit"],
  ["kidora-kids-toothbrush", "Kids Toothbrush", "Kidora", "kidora", "brush"],
  ["kidora-fluoride-kids-toothpaste", "Kids Toothpaste", "Kidora", "kidora", "tube"],
  ["kidora-kids-mouthwash", "Kids Mouthwash", "Kidora", "kidora", "bottle"],
  ["kidora-kids-floss-picks", "Kids Floss Picks", "Kidora", "kidora", "kit"],
  ["nivara-denture-cleanser-tablets", "Denture Cleanser", "Nivara", "nivara", "kit"],
  ["nivara-denture-brush", "Denture Brush", "Nivara", "nivara", "brush"],
  ["orthiva-ortho-toothbrush", "Orthodontic Brush", "Orthiva", "orthiva", "brush"],
  ["orthiva-ortho-wax", "Orthodontic Wax", "Orthiva", "orthiva", "kit"],
  ["orthiva-ortho-floss-threader", "Floss Threaders", "Orthiva", "orthiva", "kit"],
  ["orthiva-retainer-cleaning-tablets", "Retainer Tablets", "Orthiva", "orthiva", "kit"],
  ["aurelle-travel-case", "Travel Brush Case", "Aurelle", "aurelle", "kit"],
  ["mintwell-brush-stand", "Brush Stand", "Mintwell", "mintwell", "kit"],
  ["flossa-floss-holder", "Floss Holder", "Flossa", "flossa", "brush"],
  ["mintwell-gum-massage-brush", "Gum Massage Brush", "Mintwell", "mintwell", "brush"],
  ["aurelle-daily-oral-care-kit", "Daily Oral Care Kit", "Aurelle", "aurelle", "kit"],
  ["mintwell-sensitive-care-kit", "Sensitive Care Kit", "Mintwell", "mintwell", "kit"],
  ["pearlune-complete-care-kit", "Complete Care Kit", "Pearlune", "pearlune", "kit"],
  ["kidora-family-starter-kit", "Family Starter Kit", "Kidora", "kidora", "kit"],
];

for (const [slug, title, brand, brandId, kind] of products) {
  writeSvg(`products/${slug}.svg`, svgCard({ title, subtitle: `${brand} · Demo image`, brandId, kind }));
  writeSvg(`products/${slug}-alt.svg`, svgCard({ title, subtitle: "Alternate view · Demo", brandId, kind: kind === "brush" ? "kit" : "brush" }));
}

const categories = [
  ["toothbrushes", "Toothbrushes", "aurelle"],
  ["electric-toothbrushes", "Electric brushes", "brightarc"],
  ["toothpaste", "Toothpaste", "nivara"],
  ["mouthwash", "Mouthwash", "mintwell"],
  ["dental-floss", "Dental floss", "flossa"],
  ["interdental-brushes", "Interdental", "flossa"],
  ["tongue-cleaners", "Tongue cleaners", "aurelle"],
  ["teeth-whitening", "Whitening", "pearlune"],
  ["kids-oral-care", "Kids care", "kidora"],
  ["denture-care", "Denture care", "nivara"],
  ["orthodontic-care", "Orthodontic", "orthiva"],
  ["oral-care-accessories", "Accessories", "mintwell"],
  ["oral-care-kits", "Oral care kits", "pearlune"],
];

for (const [slug, title, brandId] of categories) {
  writeSvg(`categories/${slug}.svg`, svgCard({ title, subtitle: "Category placeholder", brandId, kind: "kit" }));
}

writeSvg("hero/home-hero.svg", svgCard({ title: "Oral care edit", subtitle: "Placeholder campaign image", brandId: "aurelle", kind: "kit" }));
writeSvg("hero/subscription-hero.svg", svgCard({ title: "Quarterly kits", subtitle: "Placeholder subscription image", brandId: "pearlune", kind: "kit" }));
writeSvg("hero/wholesale-hero.svg", svgCard({ title: "Clinic supply", subtitle: "Placeholder wholesale image", brandId: "brightarc", kind: "kit" }));
writeSvg("bundles/bundle-placeholder.svg", svgCard({ title: "Care bundle", subtitle: "Placeholder bundle image", brandId: "mintwell", kind: "kit" }));
writeSvg("subscriptions/plan-placeholder.svg", svgCard({ title: "Subscription kit", subtitle: "Placeholder plan image", brandId: "aurelle", kind: "kit" }));

console.log(`Wrote placeholder images to ${publicDir}`);
