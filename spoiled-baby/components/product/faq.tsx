"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-beige border-t border-b border-beige">
      {items.map((item, i) => (
        <div key={item.question}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="w-full flex items-center justify-between py-5 text-left"
          >
            <span className="font-display text-lg pr-6">{item.question}</span>
            <ChevronDown
              size={18}
              className={`shrink-0 transition-transform text-gold-deep ${open === i ? "rotate-180" : ""}`}
            />
          </button>
          {open === i && (
            <p className="text-charcoal/70 leading-relaxed pb-5 pr-8">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
