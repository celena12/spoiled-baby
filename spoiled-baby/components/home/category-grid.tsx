import Link from "next/link";
import { PlaceholderVisual } from "@/components/shared/placeholder-visual";
import { StitchDivider } from "@/components/shared/stitch-divider";

const CATEGORIES = [
  { label: "Rompertjes", href: "/collecties/rompertjes", visual: "Geborduurd rompertje met naam" },
  { label: "Badjassen", href: "/collecties/badjassen", visual: "Zachte badjas met naam" },
  { label: "Knuffels", href: "/collecties/knuffels", visual: "Knuffel met geborduurde naam" },
  { label: "Kraamcadeaus", href: "/collecties/kraamcadeaus", visual: "Compleet kraampakket" },
];

export function CategoryGrid() {
  return (
    <section className="container-lux py-24 md:py-32">
      <div className="mb-14 text-center">
        <p className="eyebrow mb-3">Shop op categorie</p>
        <h2 className="font-display text-4xl md:text-5xl">Voor elk klein moment</h2>
        <StitchDivider className="mx-auto mt-6" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {CATEGORIES.map((cat) => (
          <Link key={cat.href} href={cat.href} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <PlaceholderVisual label={cat.visual} />
              </div>
            </div>
            <p className="font-display text-xl mt-4 text-center">{cat.label}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
