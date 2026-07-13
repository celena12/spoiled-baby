"use client";

import { useMemo, useState } from "react";
import { Star, Truck } from "lucide-react";
import { useCart } from "@/components/cart/cart-context";
import { formatMoney } from "@/lib/format";
import { StitchDivider } from "@/components/shared/stitch-divider";
import type { Product } from "@/lib/shopify/types";

export function PersonalizePanel({ product }: { product: Product }) {
  const { addLine, isLoading } = useCart();
  const [name, setName] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    product.options.forEach((opt) => (initial[opt.name] = opt.values[0]));
    return initial;
  });
  const [added, setAdded] = useState(false);

  const selectedVariant = useMemo(() => {
    return (
      product.variants.nodes.find((variant) =>
        variant.selectedOptions.every((so) => selectedOptions[so.name] === so.value)
      ) ?? product.variants.nodes[0]
    );
  }, [product.variants.nodes, selectedOptions]);

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    await addLine({
      merchandiseId: selectedVariant.id,
      quantity: 1,
      attributes: name ? [{ key: "Naam voor borduring", value: name }] : [],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div>
      <h1 className="font-display text-3xl md:text-4xl leading-tight">{product.title}</h1>

      <div className="flex items-center gap-2 mt-3">
        <div className="flex gap-0.5 text-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <span className="text-sm text-charcoal/60">128 reviews</span>
      </div>

      <p className="font-display text-2xl mt-5">{formatMoney(selectedVariant?.price)}</p>

      <StitchDivider className="my-6" />

      <div
        className="text-charcoal/75 leading-relaxed prose-sm [&_p]:mb-3"
        dangerouslySetInnerHTML={{ __html: product.descriptionHtml.split("</p>")[0] + "</p>" }}
      />

      {/* Personalisatie */}
      <div className="mt-8">
        <label htmlFor="personalize-name" className="block text-sm font-medium mb-2">
          Naam voor borduring
        </label>
        <input
          id="personalize-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={16}
          placeholder="Bijv. Sophie"
          className="w-full border border-beige rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-gold bg-warmwhite"
        />
        <p className="text-xs text-charcoal/50 mt-1.5">Maximaal 16 tekens. Je ziet de naam terug op de bevestiging.</p>
      </div>

      {/* Varianten */}
      {product.options.map((option) => (
        <div key={option.id} className="mt-6">
          <p className="text-sm font-medium mb-2">{option.name}</p>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => (
              <button
                key={value}
                onClick={() => setSelectedOptions((prev) => ({ ...prev, [option.name]: value }))}
                className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                  selectedOptions[option.name] === value
                    ? "border-gold bg-gold/10 text-gold-deep"
                    : "border-beige hover:border-gold"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="flex items-center gap-2 mt-6 text-sm text-charcoal/70">
        <Truck size={16} className="text-gold-deep" />
        <span>Verwerkt binnen 1-2 werkdagen · geleverd in 3-5 werkdagen</span>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={isLoading || !selectedVariant?.availableForSale}
        className="w-full mt-8 bg-charcoal text-warmwhite py-4 rounded-sm tracking-wide hover:bg-gold-deep transition-colors disabled:opacity-50"
      >
        {added ? "Toegevoegd aan winkelwagen" : "Toevoegen aan winkelwagen"}
      </button>

      <ul className="grid grid-cols-2 gap-3 mt-8 text-xs text-charcoal/60">
        <li>✦ Persoonlijk geborduurd</li>
        <li>✦ Met liefde gemaakt</li>
        <li>✦ Snelle verzending</li>
        <li>✦ Perfect kraamcadeau</li>
      </ul>
    </div>
  );
}
