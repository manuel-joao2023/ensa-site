import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { InsuranceProduct } from "@/types/content";

export function ProductCard({ product, compact = false }: { product: InsuranceProduct; compact?: boolean }) {
  return (
    <Link
      className="group flex h-full flex-col rounded-md border border-border bg-white p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-[var(--shadow-soft)]"
      href={`/seguros/${product.slug}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-brand/10 text-brand">
          <Icon className="h-5 w-5" name={product.icon} />
        </span>
        <span className="rounded-sm bg-surface-strong px-2 py-1 text-xs font-semibold text-muted">{product.category}</span>
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug text-ink">{product.name}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{product.shortDescription}</p>
      {!compact ? (
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Conhecer seguro
          <Icon className="h-4 w-4 transition group-hover:translate-x-1" name="arrow-right" />
        </span>
      ) : null}
    </Link>
  );
}
