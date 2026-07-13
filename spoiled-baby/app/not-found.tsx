import Link from "next/link";
import { StitchDivider } from "@/components/shared/stitch-divider";

export default function NotFound() {
  return (
    <section className="container-lux min-h-[60vh] flex flex-col items-center justify-center text-center py-24">
      <p className="eyebrow mb-3">Pagina niet gevonden</p>
      <h1 className="font-display text-4xl md:text-5xl mb-6">
        Deze pagina bestaat helaas niet (meer)
      </h1>
      <StitchDivider className="mb-8" />
      <p className="text-charcoal/70 max-w-md mb-8">
        Mogelijk is het product niet meer beschikbaar, of klopt de link niet helemaal.
        Bekijk onze collecties om verder te shoppen.
      </p>
      <Link
        href="/"
        className="bg-charcoal text-warmwhite px-8 py-4 text-sm tracking-wide rounded-sm hover:bg-gold-deep transition-colors"
      >
        Terug naar de homepage
      </Link>
    </section>
  );
}
