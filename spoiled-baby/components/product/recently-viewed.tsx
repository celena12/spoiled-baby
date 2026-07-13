"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/product-card";
import { StitchDivider } from "@/components/shared/stitch-divider";
import type { ProductCard as ProductCardType } from "@/lib/shopify/types";

const STORAGE_KEY = "spoiled-baby-recently-viewed";
const MAX_ITEMS = 4;

/** Slaat het huidige product op als "recent bekeken", puur client-side (geen tracking). */
export function TrackRecentlyViewed({ product }: { product: ProductCardType }) {
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: ProductCardType[] = raw ? JSON.parse(raw) : [];
      const next = [product, ...list.filter((p) => p.handle !== product.handle)].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // localStorage niet beschikbaar; geen probleem, dit is puur cosmetisch
    }
  }, [product]);

  return null;
}

export function RecentlyViewed({ excludeHandle }: { excludeHandle: string }) {
  const [items, setItems] = useState<ProductCardType[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: ProductCardType[] = raw ? JSON.parse(raw) : [];
      setItems(list.filter((p) => p.handle !== excludeHandle));
    } catch {
      setItems([]);
    }
  }, [excludeHandle]);

  if (items.length === 0) return null;

  return (
    <section className="container-lux py-20">
      <p className="eyebrow mb-3">Eerder bekeken</p>
      <h2 className="font-display text-3xl mb-6">Recent bekeken producten</h2>
      <StitchDivider className="mb-8" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
        {items.map((p) => (
          <ProductCard key={p.handle} product={p} />
        ))}
      </div>
    </section>
  );
}
