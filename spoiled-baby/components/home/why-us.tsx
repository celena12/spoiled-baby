import { PlaceholderVisual } from "@/components/shared/placeholder-visual";
import { StitchDivider } from "@/components/shared/stitch-divider";

export function WhyUs() {
  return (
    <section className="bg-champagne">
      <div className="container-lux grid md:grid-cols-2 gap-12 md:gap-20 py-24 md:py-32 items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm order-2 md:order-1">
          <PlaceholderVisual label="Atelier — handmatig borduren van een naam" />
        </div>
        <div className="order-1 md:order-2">
          <p className="eyebrow mb-3">Waarom Spoiled Baby</p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            Elk detail wordt met de hand afgewerkt
          </h2>
          <StitchDivider className="mb-6" />
          <p className="text-charcoal/75 leading-relaxed mb-5">
            Bij Spoiled Baby geloven we dat een cadeau pas echt bijzonder wordt wanneer het
            een naam draagt. Daarom borduren we elk stuk zorgvuldig, op verzoek, in ons eigen
            atelier — geen massaproductie, maar aandacht voor elk klein detail.
          </p>
          <p className="text-charcoal/75 leading-relaxed">
            Van het uitzoeken van de zachtste stoffen tot de laatste steek: alles is erop gericht
            om een cadeau te maken dat een gezin jarenlang koestert.
          </p>
        </div>
      </div>
    </section>
  );
}
