import Link from "next/link";
import { ProductRow } from "@/components/home/product-row";
import { Faq, type FaqItem } from "@/components/product/faq";
import { PlaceholderVisual } from "@/components/shared/placeholder-visual";
import { StitchDivider } from "@/components/shared/stitch-divider";
import { buildBreadcrumbSchema, buildFaqSchema, JsonLd } from "@/lib/schema";
import type { ProductCard } from "@/lib/shopify/types";

export type SeoLandingContent = {
  breadcrumbLabel: string;
  slug: string;
  heroEyebrow: string;
  heroTitle: string;
  heroIntro: string;
  heroImageLabel: string;
  bodyTitle: string;
  bodyParagraphs: string[];
  faq: FaqItem[];
  products: ProductCard[];
};

/**
 * Gedeeld sjabloon voor de programmatische SEO-landingspagina's (kraamcadeau
 * met naam, rompertje met naam, badjas met naam, enzovoort). Elke pagina geeft
 * dit component alleen zijn eigen copy en productselectie mee — de structuur,
 * schema.org-markup en vormgeving blijven consistent en onderhoudsvriendelijk.
 */
export function SeoLandingPage({ content }: { content: SeoLandingContent }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: content.breadcrumbLabel, url: `/${content.slug}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(content.faq)} />

      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <PlaceholderVisual label={content.heroImageLabel} dark className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
        <div className="relative container-lux h-full flex flex-col justify-end pb-16">
          <p className="eyebrow text-warmwhite/80 mb-3">{content.heroEyebrow}</p>
          <h1 className="font-display text-warmwhite text-4xl md:text-6xl max-w-2xl leading-tight">
            {content.heroTitle}
          </h1>
          <p className="text-warmwhite/85 max-w-lg mt-5">{content.heroIntro}</p>
        </div>
      </section>

      <nav aria-label="Broodkruimel" className="container-lux pt-6 text-xs text-charcoal/50">
        <Link href="/">Home</Link> <span className="mx-1.5">/</span>
        <span className="text-charcoal">{content.breadcrumbLabel}</span>
      </nav>

      <ProductRow
        eyebrow="Shop de collectie"
        title={content.bodyTitle}
        products={content.products}
        viewAllHref={`/collecties/${content.slug}`}
      />

      <section className="container-lux py-16 max-w-3xl">
        <h2 className="font-display text-3xl mb-6">{content.bodyTitle}</h2>
        <StitchDivider className="mb-6" />
        <div className="space-y-4 text-charcoal/75 leading-relaxed">
          {content.bodyParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="container-lux pb-24 max-w-3xl">
        <h2 className="font-display text-3xl mb-6">Veelgestelde vragen</h2>
        <Faq items={content.faq} />
      </section>
    </>
  );
}
