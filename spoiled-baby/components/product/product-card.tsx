import Link from "next/link";
import { SmartImage } from "@/components/shared/smart-image";
import { formatMoney } from "@/lib/format";
import type { ProductCard as ProductCardType } from "@/lib/shopify/types";

export function ProductCard({ product }: { product: ProductCardType }) {
  const hasDiscount =
    product.compareAtPriceRange &&
    Number(product.compareAtPriceRange.minVariantPrice.amount) >
      Number(product.priceRange.minVariantPrice.amount);

  return (
    <Link href={`/producten/${product.handle}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
          {product.featuredImage && (
            <SmartImage src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} />
          )}
        </div>
        {!product.availableForSale && (
          <span className="absolute top-3 left-3 bg-charcoal text-warmwhite text-[11px] tracking-wide px-3 py-1.5 rounded-full">
            Uitverkocht
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <p className="font-display text-lg leading-tight">{product.title}</p>
      </div>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm text-charcoal/80">
          {formatMoney(product.priceRange.minVariantPrice)}
        </span>
        {hasDiscount && (
          <span className="text-sm text-charcoal/40 line-through">
            {formatMoney(product.compareAtPriceRange!.minVariantPrice)}
          </span>
        )}
      </div>
    </Link>
  );
}
