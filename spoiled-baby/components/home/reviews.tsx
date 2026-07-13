import { Star } from "lucide-react";
import { StitchDivider } from "@/components/shared/stitch-divider";

const REVIEWS = [
  {
    name: "Sanne, Utrecht",
    text: "Het rompertje was nog mooier dan op de foto's. De borduring is zo netjes afgewerkt — echt een cadeau om te bewaren.",
  },
  {
    name: "Michael, Antwerpen",
    text: "Besteld als kraamcadeau voor mijn nichtje en binnen twee dagen in huis. De verpakking alleen al voelde heel bijzonder.",
  },
  {
    name: "Fenna, Groningen",
    text: "Ik krijg nu al complimenten over de badjas nog voordat de baby er is. Precies de persoonlijke touch die ik zocht.",
  },
];

export function Reviews() {
  return (
    <section className="bg-champagne">
      <div className="container-lux py-24 md:py-32">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3">Ervaringen</p>
          <h2 className="font-display text-4xl md:text-5xl">Wat ouders over ons zeggen</h2>
          <StitchDivider className="mx-auto mt-6" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((r) => (
            <div key={r.name} className="bg-warmwhite p-8 rounded-sm border border-beige">
              <div className="flex gap-1 mb-4 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-charcoal/80 leading-relaxed mb-5">“{r.text}”</p>
              <p className="text-sm text-charcoal/50">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
