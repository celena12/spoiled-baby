"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { motion } from "framer-motion";

export function MobileNav({
  items,
  onClose,
}: {
  items: { label: string; handle: string }[];
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <div className="absolute inset-0 bg-charcoal/40" onClick={onClose} />
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0 h-full w-[82%] max-w-sm bg-warmwhite shadow-soft flex flex-col"
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-beige">
          <span className="font-display text-xl">Menu</span>
          <button onClick={onClose} aria-label="Sluit menu" className="p-2 -mr-2">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobiel hoofdmenu">
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.handle}>
                <Link
                  href={`/collecties/${item.handle}`}
                  onClick={onClose}
                  className="block py-3 font-display text-2xl border-b border-beige/70"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-3 text-sm text-charcoal/70">
            <li><Link href="/account" onClick={onClose}>Mijn account</Link></li>
            <li><Link href="/favorieten" onClick={onClose}>Favorieten</Link></li>
            <li><Link href="/klantenservice" onClick={onClose}>Klantenservice</Link></li>
          </ul>
        </nav>
      </motion.div>
    </div>
  );
}
