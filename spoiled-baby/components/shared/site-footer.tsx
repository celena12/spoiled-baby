import Link from "next/link";
import { StitchDivider } from "./stitch-divider";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Rompertje met naam", href: "/rompertje-met-naam" },
      { label: "Badjas met naam", href: "/badjas-met-naam" },
      { label: "Knuffel met naam", href: "/knuffel-met-naam" },
      { label: "Rugtas met naam", href: "/rugtas-met-naam" },
    ],
  },
  {
    title: "Cadeau-inspiratie",
    links: [
      { label: "Kraamcadeau met naam", href: "/kraamcadeau-met-naam" },
      { label: "Gepersonaliseerd babycadeau", href: "/gepersonaliseerd-babycadeau" },
      { label: "Babycadeau meisje", href: "/babycadeau-meisje" },
      { label: "Babycadeau jongen", href: "/babycadeau-jongen" },
    ],
  },
  {
    title: "Klantenservice",
    links: [
      { label: "Contact", href: "/klantenservice" },
      { label: "Verzending & levertijd", href: "/verzending" },
      { label: "Retourneren", href: "/retourneren" },
      { label: "Veelgestelde vragen", href: "/veelgestelde-vragen" },
    ],
  },
  {
    title: "Over Spoiled Baby",
    links: [
      { label: "Ons verhaal", href: "/over-ons" },
      { label: "Duurzaamheid", href: "/duurzaamheid" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-champagne border-t border-beige mt-32">
      <div className="container-lux py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl mb-3">Spoiled Baby</p>
            <StitchDivider className="mb-4" />
            <p className="text-sm text-charcoal/70 leading-relaxed max-w-[220px]">
              Persoonlijke babycadeaus, met liefde geborduurd. Een blijvende herinnering
              voor het kleinste lid van de familie.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm hover:text-gold-deep transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-beige/80 mt-14 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-charcoal/50">
            © {new Date().getFullYear()} Spoiled Baby. Alle rechten voorbehouden.
          </p>
          <div className="flex gap-6 text-xs text-charcoal/50">
            <Link href="/privacybeleid">Privacybeleid</Link>
            <Link href="/algemene-voorwaarden">Algemene voorwaarden</Link>
            <Link href="/cookiebeleid">Cookiebeleid</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
