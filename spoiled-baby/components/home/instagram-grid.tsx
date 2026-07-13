import { PlaceholderVisual } from "@/components/shared/placeholder-visual";
import { StitchDivider } from "@/components/shared/stitch-divider";

export function InstagramGrid() {
  return (
    <section className="container-lux py-24 md:py-32">
      <div className="text-center mb-12">
        <p className="eyebrow mb-3">@spoiledbaby</p>
        <h2 className="font-display text-4xl md:text-5xl">Inspiratie van andere gezinnen</h2>
        <StitchDivider className="mx-auto mt-6" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="relative aspect-square overflow-hidden rounded-sm">
            <PlaceholderVisual label={`Instagrammoment ${i + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
