import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProductHandles, getBestsellers, getProductByHandle } from "@/lib/shopify/api";
import { buildMockProduct, MOCK_BESTSELLERS } from "@/lib/mock-data";
import { ProductGallery } from "@/components/product/product-gallery";
import { PersonalizePanel } from "@/components/product/personalize-panel";
import { Faq } from "@/components/product/faq";
import { ProductRow } from "@/components/home/product-row";
import { RecentlyViewed, TrackRecentlyViewed } from "@/components/product/recently-viewed";
import { buildBreadcrumbSchema, buildFaqSchema, buildProductSchema, JsonLd } from "@/lib/schema";
import type { Product } from "@/lib/shopify/types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.spoiledbaby.nl";

const FAQ_ITEMS = [
  {
    question: "Hoe lang duurt het personaliseren?",
    answer:
      "Elk stuk wordt na bestelling met de hand geborduurd. Reken op 1-2 werkdagen verwerkingstijd, plus de verzendtijd.",
  },
  {
    question: "Kan ik de naam later nog wijzigen?",
    answer:
      "Zodra de borduring is gestart kunnen we de naam niet meer aanpassen. Controleer daarom de spelling goed bij het bestellen.",
  },
  {
    question: "Is het product geschikt als kraamcadeau?",
    answer:
      "Zeker — elk artikel wordt geleverd in verpakking die geschikt is om direct cadeau te geven.",
  },
  {
    question: "Wat als de maat niet goed past?",
    answer:
      "Je kunt het artikel binnen 30 dagen ruilen voor een andere maat, mits het ongedragen is en de personalisatie niet gewijzigd hoeft te worden.",
  },
];

async function loadProduct(handle: string): Promise<Product | null> {
  try {
    const product = await getProductByHandle(handle);
    if (product) return product;
  } catch {
    // Shopify nog niet geconfigureerd — val terug op placeholder-product
  }
  return buildMockProduct(handle);
}

export async function generateStaticParams() {
  try {
    const handles = await getAllProductHandles();
    return handles.map((h) => ({ handle: h.handle }));
  } catch {
    return MOCK_BESTSELLERS.map((p) => ({ handle: p.handle }));
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await loadProduct(handle);
  if (!product) return {};

  const title = product.seo?.title || `${product.title} — Spoiled Baby`;
  const description =
    product.seo?.description ||
    product.descriptionHtml.replace(/<[^>]+>/g, "").slice(0, 155);

  return {
    title,
    description,
    alternates: { canonical: `/producten/${handle}` },
    openGraph: {
      title,
      description,
      images: product.images.nodes[0]?.url ? [product.images.nodes[0].url] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await loadProduct(handle);
  if (!product) notFound();

  const bestsellers = await getBestsellers(4).catch(() => MOCK_BESTSELLERS);
  const productUrl = `${siteUrl}/producten/${handle}`;

  const fallbackMoney = { amount: "0.00", currencyCode: "EUR" };
  const productCard = {
    id: product.id,
    handle: product.handle,
    title: product.title,
    availableForSale: product.variants.nodes.some((v) => v.availableForSale),
    featuredImage: product.images.nodes[0] ?? null,
    priceRange: { minVariantPrice: product.variants.nodes[0]?.price ?? fallbackMoney },
    compareAtPriceRange: product.variants.nodes[0]?.compareAtPrice
      ? { minVariantPrice: product.variants.nodes[0].compareAtPrice }
      : null,
  };

  return (
    <>
      <JsonLd data={buildProductSchema(product, productUrl)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Producten", url: "/collecties/alle-producten" },
          { name: product.title, url: `/producten/${handle}` },
        ])}
      />
      <JsonLd data={buildFaqSchema(FAQ_ITEMS)} />
      <TrackRecentlyViewed product={productCard} />

      <nav aria-label="Broodkruimel" className="container-lux pt-6 text-xs text-charcoal/50">
        <Link href="/">Home</Link> <span className="mx-1.5">/</span>
        <Link href="/collecties/alle-producten">Producten</Link> <span className="mx-1.5">/</span>
        <span className="text-charcoal">{product.title}</span>
      </nav>

      <section className="container-lux grid md:grid-cols-2 gap-10 md:gap-16 py-10 md:py-14">
        <ProductGallery images={product.images.nodes} title={product.title} />
        <PersonalizePanel product={product} />
      </section>

      <section className="container-lux py-16 max-w-3xl">
        <h2 className="font-display text-3xl mb-6">Over dit product</h2>
        <div
          className="text-charcoal/75 leading-relaxed [&_p]:mb-4"
          dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
        />
      </section>

      <section className="container-lux pb-16 max-w-3xl">
        <h2 className="font-display text-3xl mb-6">Veelgestelde vragen</h2>
        <Faq items={FAQ_ITEMS} />
      </section>

      <ProductRow
        eyebrow="Misschien ook iets voor jou"
        title="Gerelateerde producten"
        products={bestsellers.filter((p) => p.handle !== handle)}
        viewAllHref="/collecties/bestsellers"
      />

      <RecentlyViewed excludeHandle={handle} />
    </>
  );
}
