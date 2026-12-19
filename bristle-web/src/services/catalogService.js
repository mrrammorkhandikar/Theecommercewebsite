import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { concerns } from "@/data/concerns";
import { products } from "@/data/products";
import { bundles } from "@/data/bundles";
import { subscriptionPlans } from "@/data/subscriptions";

function withBrandAndCategory(product) {
  return {
    ...product,
    brand: brands.find((brand) => brand.id === product.brandId) || null,
    category: categories.find((category) => category.id === product.categoryId) || null,
  };
}

export async function getBrands() {
  return brands;
}

export async function getCategories() {
  return categories;
}

export async function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug) || null;
}

export async function getConcerns() {
  return concerns;
}

export async function getConcernBySlug(slug) {
  return concerns.find((concern) => concern.slug === slug) || null;
}

export async function getProducts() {
  return products.map(withBrandAndCategory);
}

export async function getProductBySlug(slug) {
  const product = products.find((item) => item.slug === slug);
  return product ? withBrandAndCategory(product) : null;
}

export async function getProductById(id) {
  const product = products.find((item) => item.id === id);
  return product ? withBrandAndCategory(product) : null;
}

export async function getFeaturedProducts(limit = 8) {
  return products.filter((product) => product.featured).slice(0, limit).map(withBrandAndCategory);
}

export async function getRelatedProducts(product, limit = 4) {
  return products
    .filter(
      (item) =>
        item.id !== product.id &&
        (item.categoryId === product.categoryId || item.brandId === product.brandId)
    )
    .slice(0, limit)
    .map(withBrandAndCategory);
}

export async function searchProducts(query) {
  const term = String(query || "").trim().toLowerCase();
  if (!term) return [];
  return products
    .filter((product) => {
      const brand = brands.find((item) => item.id === product.brandId);
      const category = categories.find((item) => item.id === product.categoryId);
      return [product.name, product.description, product.sku, brand?.name, category?.name, ...(product.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(term);
    })
    .map(withBrandAndCategory);
}

export function filterProducts(list, filters = {}) {
  const {
    query = "",
    category = "",
    brands: brandIds = [],
    concerns: concernIds = [],
    minPrice = "",
    maxPrice = "",
    availability = "",
    sort = "featured",
  } = filters;

  let result = [...list];

  if (query) {
    const term = query.toLowerCase();
    result = result.filter((product) =>
      [product.name, product.description, product.brand?.name, product.category?.name]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }

  if (category) {
    result = result.filter((product) => product.categoryId === category || product.category?.slug === category);
  }

  if (brandIds.length) {
    result = result.filter((product) => brandIds.includes(product.brandId));
  }

  if (concernIds.length) {
    result = result.filter((product) => concernIds.some((concern) => product.concerns.includes(concern)));
  }

  if (minPrice !== "" && minPrice != null) {
    result = result.filter((product) => product.price >= Number(minPrice));
  }

  if (maxPrice !== "" && maxPrice != null) {
    result = result.filter((product) => product.price <= Number(maxPrice));
  }

  if (availability === "in-stock") {
    result = result.filter((product) => product.inStock);
  }

  if (availability === "out-of-stock") {
    result = result.filter((product) => !product.inStock);
  }

  if (sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else {
    result.sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name));
  }

  return result;
}

export async function getBundles() {
  return bundles;
}

export async function getBundleBySlug(slug) {
  return bundles.find((bundle) => bundle.slug === slug) || null;
}

export async function getFeaturedBundles() {
  return bundles.filter((bundle) => bundle.featured);
}

export async function getSubscriptionPlans() {
  return subscriptionPlans;
}

export async function getSubscriptionBySlug(slug) {
  return subscriptionPlans.find((plan) => plan.slug === slug) || null;
}

export async function getWholesaleProducts() {
  return products.filter((product) => product.wholesaleEligible).map(withBrandAndCategory);
}
