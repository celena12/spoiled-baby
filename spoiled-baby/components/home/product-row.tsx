import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { StitchDivider } from "@/components/shared/stitch-divider";
import type { ProductCard as ProductCardType } from "@/lib/shopify/types";

export function ProductRow({
  eyebrow,
  title,
  products,
  viewAllHref,
}: {
  eyebrow: string;
  title: string;
  products: ProductCardType[];
  viewAllHref: string;
}) {
  return (
    <section className="container-lux py-20 md:py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
          <StitchDivider className="mt-5" />
        </div>
        <Link
          href={viewAllHref}
          className="hidden sm:block text-sm tracking-wide border-b border-charcoal/30 hover:border-gold hover:text-gold-deep transition-colors pb-0.5"
        >
          Bekijk alles
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
