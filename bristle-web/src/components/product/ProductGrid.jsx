import ProductCard from "@/components/product/ProductCard";
import EmptyState from "@/components/common/EmptyState";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <EmptyState
        title="No products found"
        description="Try clearing filters or searching for a different oral care product."
        actionHref="/shop"
        actionLabel="View all products"
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
