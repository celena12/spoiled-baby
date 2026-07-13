import Link from "next/link";
import { PlaceholderVisual } from "@/components/shared/placeholder-visual";
import { StitchDivider } from "@/components/shared/stitch-divider";

export function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[600px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <PlaceholderVisual label="Lifestylefoto — pasgeboren baby in geborduurde rompertje" dark />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-charcoal/10" />
      <div className="relative h-full container-lux flex flex-col justify-end pb-20 md:pb-28">
        <p className="text-warmwhite/80 eyebrow mb-5">Persoonlijk & met liefde gemaakt</p>
        <h1 className="font-display text-warmwhite text-5xl md:text-7xl leading-[1.05] max-w-2xl">
          Een cadeau met een naam erin geborduurd,
          <span className="italic"> en een verhaal erbij.</span>
        </h1>
        <StitchDivider className="my-7" animate />
        <p className="text-warmwhite/85 max-w-md text-base md:text-lg mb-9">
          Spoiled Baby maakt van elk kraambezoek een moment om te onthouden — met
          gepersonaliseerde babycadeaus die net zo bijzonder zijn als het kind waarvoor ze zijn gemaakt.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/collecties/bestsellers"
            className="bg-warmwhite text-charcoal px-8 py-4 text-sm tracking-wide rounded-sm hover:bg-gold hover:text-warmwhite transition-colors"
          >
            Shop bestsellers
          </Link>
          <Link
            href="/kraamcadeau-met-naam"
            className="border border-warmwhite/60 text-warmwhite px-8 py-4 text-sm tracking-wide rounded-sm hover:border-warmwhite transition-colors"
          >
            Ontdek kraamcadeaus
          </Link>
        </div>
      </div>
    </section>
  );
}
