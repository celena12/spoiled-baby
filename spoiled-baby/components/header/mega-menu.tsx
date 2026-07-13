"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { PlaceholderVisual } from "@/components/shared/placeholder-visual";

const MENU_CONTENT: Record<
  string,
  { columns: { title: string; links: { label: string; href: string }[] }[]; image: string; imageAlt: string }
> = {
  rompertjes: {
    columns: [
      {
        title: "Shop op type",
        links: [
          { label: "Rompertje met naam", href: "/producten/rompertje-met-naam" },
          { label: "Rompertjes sets", href: "/collecties/rompertjes-sets" },
          { label: "Geborduurde rompertjes", href: "/geborduurde-babykleding" },
        ],
      },
      {
        title: "Gelegenheid",
        links: [
          { label: "Kraamcadeau met naam", href: "/kraamcadeau-met-naam" },
          { label: "Babycadeau meisje", href: "/babycadeau-meisje" },
          { label: "Babycadeau jongen", href: "/babycadeau-jongen" },
        ],
      },
    ],
    image: "/placeholders/menu-rompertjes.jpg",
    imageAlt: "Geborduurd rompertje met naam, warm en persoonlijk",
  },
  badjassen: {
    columns: [
      {
        title: "Shop op type",
        links: [
          { label: "Badjas met naam", href: "/badjas-met-naam" },
          { label: "Baby handdoeken", href: "/collecties/handdoeken" },
        ],
      },
      {
        title: "Populair",
        links: [
          { label: "Bestsellers", href: "/collecties/bestsellers" },
          { label: "Nieuwe collectie", href: "/collecties/nieuw" },
        ],
      },
    ],
    image: "/placeholders/menu-badjassen.jpg",
    imageAlt: "Zachte badjas met geborduurde naam",
  },
  knuffels: {
    columns: [
      {
        title: "Shop op type",
        links: [
          { label: "Knuffel met naam", href: "/knuffel-met-naam" },
          { label: "Speenkoorden", href: "/collecties/speenkoorden" },
        ],
      },
    ],
    image: "/placeholders/menu-knuffels.jpg",
    imageAlt: "Gepersonaliseerde knuffel met naam",
  },
  kraamcadeaus: {
    columns: [
      {
        title: "Cadeausets",
        links: [
          { label: "Complete kraampakketten", href: "/collecties/kraampakketten" },
          { label: "Rugtas met naam", href: "/rugtas-met-naam" },
        ],
      },
      {
        title: "Gelegenheid",
        links: [
          { label: "Kraamcadeau met naam", href: "/kraamcadeau-met-naam" },
          { label: "Gepersonaliseerd babycadeau", href: "/gepersonaliseerd-babycadeau" },
        ],
      },
    ],
    image: "/placeholders/menu-kraamcadeaus.jpg",
    imageAlt: "Luxe kraampakket met geborduurde items",
  },
  nieuw: {
    columns: [
      {
        title: "Nieuw binnen",
        links: [
          { label: "Nieuwe collectie", href: "/collecties/nieuw" },
          { label: "Bestsellers", href: "/collecties/bestsellers" },
        ],
      },
    ],
    image: "/placeholders/menu-nieuw.jpg",
    imageAlt: "Nieuwste collectie Spoiled Baby",
  },
};

export function MegaMenu({
  activeHandle,
  onClose,
}: {
  activeHandle: string | null;
  onClose: () => void;
}) {
  const content = activeHandle ? MENU_CONTENT[activeHandle] : null;

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block absolute left-0 top-full w-full bg-warmwhite border-t border-beige shadow-soft"
        >
          <div className="container-lux grid grid-cols-[1fr_1fr_1.2fr] gap-12 py-10">
            {content.columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow mb-4">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="font-display text-lg hover:text-gold-deep transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="relative rounded-sm overflow-hidden aspect-[4/3]">
              <PlaceholderVisual label={content.imageAlt} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
