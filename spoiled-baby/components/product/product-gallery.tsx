"use client";

import { useState } from "react";
import { SmartImage } from "@/components/shared/smart-image";
import type { ShopifyImage } from "@/lib/shopify/types";

export function ProductGallery({ images, title }: { images: ShopifyImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="md:sticky md:top-28 h-fit">
      <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-champagne">
        {current && <SmartImage src={current.url} alt={current.altText ?? title} priority sizes="640px" />}
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 mt-4">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              onClick={() => setActive(i)}
              aria-label={`Toon afbeelding ${i + 1} van ${title}`}
              aria-current={active === i}
              className={`relative w-20 aspect-[4/5] rounded-sm overflow-hidden border transition-colors ${
                active === i ? "border-gold" : "border-beige"
              }`}
            >
              <SmartImage src={img.url} alt="" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
