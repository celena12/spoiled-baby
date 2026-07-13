"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "./cart-context";
import { formatMoney } from "@/lib/format";
import { SmartImage } from "@/components/shared/smart-image";

export function CartDrawer() {
  const { cart, isOpen, closeCart, updateLine, removeLine, isLoading } = useCart();
  const lines = cart?.lines.nodes ?? [];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-charcoal/40"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-warmwhite shadow-soft flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Winkelwagen"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-beige">
              <h2 className="font-display text-2xl">Jouw winkelwagen</h2>
              <button onClick={closeCart} aria-label="Sluit winkelwagen" className="p-2 -mr-2">
                <X size={20} />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag size={36} className="text-gold" />
                <p className="font-display text-xl">Je winkelwagen is nog leeg</p>
                <p className="text-sm text-charcoal/60">
                  Ontdek onze gepersonaliseerde babycadeaus en maak er iets bijzonders van.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-2 px-6 py-3 bg-charcoal text-warmwhite text-sm tracking-wide rounded-sm hover:bg-gold-deep transition-colors"
                >
                  Verder winkelen
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4">
                      <div className="relative h-24 w-20 shrink-0 bg-champagne rounded-sm overflow-hidden">
                        {line.merchandise.product.featuredImage && (
                          <SmartImage
                            src={line.merchandise.product.featuredImage.url}
                            alt={line.merchandise.product.featuredImage.altText ?? line.merchandise.product.title}
                            sizes="80px"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-display text-lg leading-tight">
                          {line.merchandise.product.title}
                        </p>
                        <p className="text-sm text-charcoal/60">{line.merchandise.title}</p>
                        {line.attributes
                          .filter((a) => a.value)
                          .map((a) => (
                            <p key={a.key} className="text-xs text-gold-deep mt-1">
                              {a.key}: {a.value}
                            </p>
                          ))}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-beige rounded-full">
                            <button
                              aria-label="Verminder aantal"
                              disabled={isLoading}
                              onClick={() => updateLine(line.id, Math.max(0, line.quantity - 1))}
                              className="p-1.5"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm">{line.quantity}</span>
                            <button
                              aria-label="Verhoog aantal"
                              disabled={isLoading}
                              onClick={() => updateLine(line.id, line.quantity + 1)}
                              className="p-1.5"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-sm font-medium">{formatMoney(line.merchandise.price)}</span>
                        </div>
                        <button
                          onClick={() => removeLine(line.id)}
                          className="text-xs text-charcoal/50 hover:text-charcoal mt-2 underline"
                        >
                          Verwijderen
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-beige px-6 py-6 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-charcoal/70">Subtotaal</span>
                    <span className="font-medium">{formatMoney(cart?.cost.subtotalAmount)}</span>
                  </div>
                  <p className="text-xs text-charcoal/50">
                    Verzendkosten en eventuele kortingscodes worden bij het afrekenen berekend.
                  </p>
                  <a
                    href={cart?.checkoutUrl}
                    className="block w-full text-center bg-charcoal text-warmwhite py-4 rounded-sm tracking-wide hover:bg-gold-deep transition-colors"
                  >
                    Afrekenen
                  </a>
                  <p className="text-center text-xs text-charcoal/50">
                    Veilig afrekenen via Shopify Checkout
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
