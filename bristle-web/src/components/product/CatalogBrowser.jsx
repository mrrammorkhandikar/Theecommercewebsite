"use client";

import { useMemo, useState } from "react";
import ProductGrid from "@/components/product/ProductGrid";
import Button from "@/components/common/Button";
import { filterProducts } from "@/services/catalogService";
import { useUiStore } from "@/store/uiStore";

const PAGE_SIZE = 12;

function FilterPanel({ brands, categories, concerns, filters, setFilters, lockedCategory }) {
  function toggleValue(key, value) {
    const current = filters[key];
    setFilters({
      ...filters,
      [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    });
  }

  return (
    <div className="space-y-6">
      {!lockedCategory ? (
        <label className="block text-sm font-semibold">
          Category
          <select
            className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-border bg-surface px-3"
            value={filters.category}
            onChange={(event) => setFilters({ ...filters, category: event.target.value })}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <fieldset>
        <legend className="text-sm font-semibold">Brand</legend>
        <div className="mt-2 space-y-2">
          {brands.map((brand) => (
            <label key={brand.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand.id)}
                onChange={() => toggleValue("brands", brand.id)}
              />
              {brand.name}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-semibold">Oral health concern</legend>
        <div className="mt-2 space-y-2">
          {concerns.map((concern) => (
            <label key={concern.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.concerns.includes(concern.id)}
                onChange={() => toggleValue("concerns", concern.id)}
              />
              {concern.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-sm font-semibold">
          Min price
          <input
            type="number"
            className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-border px-3"
            value={filters.minPrice}
            onChange={(event) => setFilters({ ...filters, minPrice: event.target.value })}
          />
        </label>
        <label className="text-sm font-semibold">
          Max price
          <input
            type="number"
            className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-border px-3"
            value={filters.maxPrice}
            onChange={(event) => setFilters({ ...filters, maxPrice: event.target.value })}
          />
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Availability
        <select
          className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-border bg-surface px-3"
          value={filters.availability}
          onChange={(event) => setFilters({ ...filters, availability: event.target.value })}
        >
          <option value="">All</option>
          <option value="in-stock">In stock</option>
          <option value="out-of-stock">Out of stock</option>
        </select>
      </label>
      <Button
        variant="outline"
        className="w-full"
        onClick={() =>
          setFilters({
            query: filters.query,
            category: lockedCategory || "",
            brands: [],
            concerns: [],
            minPrice: "",
            maxPrice: "",
            availability: "",
            sort: "featured",
          })
        }
      >
        Clear filters
      </Button>
    </div>
  );
}

export default function CatalogBrowser({
  products,
  brands,
  categories,
  concerns,
  initialQuery = "",
  lockedCategory = "",
  lockedConcern = "",
}) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const filterOpen = useUiStore((state) => state.filterOpen);
  const openFilters = useUiStore((state) => state.openFilters);
  const closeFilters = useUiStore((state) => state.closeFilters);
  const [filters, setFilters] = useState({
    query: initialQuery,
    category: lockedCategory,
    brands: [],
    concerns: lockedConcern ? [lockedConcern] : [],
    minPrice: "",
    maxPrice: "",
    availability: "",
    sort: "featured",
  });

  const filtered = useMemo(() => filterProducts(products, filters), [products, filters]);
  const shown = filtered.slice(0, visible);

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">
        <FilterPanel
          brands={brands}
          categories={categories}
          concerns={concerns}
          filters={filters}
          setFilters={setFilters}
          lockedCategory={lockedCategory}
        />
      </aside>
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">{filtered.length} products</p>
          <div className="flex gap-2">
            <Button variant="outline" className="lg:hidden" onClick={openFilters}>
              Filters
            </Button>
            <label className="text-sm">
              <span className="sr-only">Sort products</span>
              <select
                className="min-h-11 rounded-[var(--radius-sm)] border border-border bg-surface px-3"
                value={filters.sort}
                onChange={(event) => setFilters({ ...filters, sort: event.target.value })}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>
        <ProductGrid products={shown} />
        {visible < filtered.length ? (
          <div className="mt-8 text-center">
            <Button variant="outline" onClick={() => setVisible((count) => count + PAGE_SIZE)}>
              Load more
            </Button>
          </div>
        ) : null}
      </div>
      {filterOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close filters" onClick={closeFilters} />
          <div className="absolute right-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-surface p-5" role="dialog" aria-modal="true" aria-label="Product filters">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl">Filters</h2>
              <button type="button" onClick={closeFilters}>
                Close
              </button>
            </div>
            <FilterPanel
              brands={brands}
              categories={categories}
              concerns={concerns}
              filters={filters}
              setFilters={setFilters}
              lockedCategory={lockedCategory}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
