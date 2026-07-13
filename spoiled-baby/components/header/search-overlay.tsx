"use client";

import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-warmwhite"
      role="dialog"
      aria-modal="true"
      aria-label="Zoeken"
    >
      <div className="container-lux h-24 flex items-center justify-between">
        <span className="font-display text-xl">Waar ben je naar op zoek?</span>
        <button onClick={onClose} aria-label="Sluit zoeken" className="p-2">
          <X size={22} />
        </button>
      </div>
      <div className="container-lux">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-4 border-b-2 border-charcoal pb-4"
        >
          <Search size={22} className="text-charcoal/60" />
          <input
            ref={inputRef}
            type="search"
            placeholder="Zoek op product, bijvoorbeeld ‘rompertje met naam’"
            className="w-full bg-transparent font-display text-2xl md:text-3xl placeholder:text-charcoal/40 focus:outline-none"
          />
        </form>
        <p className="eyebrow mt-8 mb-4">Populaire zoekopdrachten</p>
        <div className="flex flex-wrap gap-3">
          {["Rompertje met naam", "Badjas met naam", "Kraamcadeau", "Knuffel met naam"].map(
            (term) => (
              <button
                key={term}
                className="px-4 py-2 rounded-full border border-beige text-sm hover:border-gold hover:text-gold-deep transition-colors"
              >
                {term}
              </button>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
