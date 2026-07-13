import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { StitchDivider } from "@/components/shared/stitch-divider";
import { getProductsByCollection } from "@/lib/shopify/api";
import { MOCK_BESTSELLERS } from "@/lib/mock-data";
import { buildBreadcrumbSchema, JsonLd } from "@/lib/schema";

const COLLECTION_TITLES: Record<string, string> = {
  rompertjes: "Rompertjes",
  badjassen: "Badjassen",
  knuffels: "Knuffels",
  kraamcadeaus: "Kraamcadeaus",
  bestsellers: "Bestsellers",
  nieuw: "Nieuwe collectie",
};

export function generateStaticParams() {
  return Object.keys(COLLECTION_TITLES).map((handle) => ({ handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const title = COLLECTION_TITLES[handle] ?? handle;
  return {
    title: `${title} — Spoiled Baby`,
    description: `Ontdek onze collectie ${title.toLowerCase()}: gepersonaliseerde babycadeaus, met liefde geborduurd.`,
    alternates: { canonical: `/collecties/${handle}` },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const title = COLLECTION_TITLES[handle];
  if (!title) notFound();

  const collection = await getProductsByCollection(handle, 24).catch(() => null);
  const products = collection?.products.nodes ?? MOCK_BESTSELLERS;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: title, url: `/collecties/${handle}` },
        ])}
      />
      <section className="container-lux pt-16 pb-10 text-center">
        <p className="eyebrow mb-3">Collectie</p>
        <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
        <StitchDivider className="mx-auto mt-6" />
      </section>
      <section className="container-lux pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
