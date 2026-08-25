import { ProductCard } from "@/components/insurance/product-card";
import { groupProducts } from "@/data/insurance";
import type { InsuranceProduct } from "@/types/content";

export function ProductGrid({ products }: { products: InsuranceProduct[] }) {
  return (
    <div className="space-y-10">
      {groupProducts(products).map((group) => (
        <section key={group.title}>
          <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-ink">{group.title}</h2>
              <p className="mt-1 text-sm text-muted">{group.description}</p>
            </div>
            <span className="text-sm font-semibold text-brand">{group.products.length} produtos</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
