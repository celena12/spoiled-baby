import { StitchDivider } from "@/components/shared/stitch-divider";

const STEPS = [
  {
    step: "01",
    title: "Kies je product",
    text: "Selecteer het rompertje, de badjas of de knuffel die past bij het moment.",
  },
  {
    step: "02",
    title: "Voeg de naam toe",
    text: "Typ de naam of geboortedatum in — wij tonen direct een voorbeeld van de borduring.",
  },
  {
    step: "03",
    title: "Wij borduren met de hand",
    text: "Ons atelier verwerkt de personalisatie zorgvuldig en verstuurt het cadeau kant-en-klaar.",
  },
];

export function PersonalizeSteps() {
  return (
    <section className="container-lux py-24 md:py-32">
      <div className="text-center mb-16">
        <p className="eyebrow mb-3">Zo werkt het</p>
        <h2 className="font-display text-4xl md:text-5xl">Personaliseren in drie stappen</h2>
        <StitchDivider className="mx-auto mt-6" />
      </div>
      <div className="grid md:grid-cols-3 gap-12 md:gap-8">
        {STEPS.map((s) => (
          <div key={s.step} className="text-center md:text-left">
            <span className="font-display text-5xl text-gold/70">{s.step}</span>
            <h3 className="font-display text-2xl mt-4 mb-3">{s.title}</h3>
            <p className="text-charcoal/70 leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
