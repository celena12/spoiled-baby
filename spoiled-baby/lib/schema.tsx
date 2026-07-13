import type { Product } from "@/lib/shopify/types";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.spoiledbaby.nl";

export function buildProductSchema(product: Product, url: string) {
  const price = product.variants.nodes[0]?.price;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images.nodes.map((img) => img.url),
    description: product.descriptionHtml.replace(/<[^>]+>/g, "").slice(0, 300),
    brand: { "@type": "Brand", name: "Spoiled Baby" },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: price?.currencyCode ?? "EUR",
      price: price?.amount ?? "0.00",
      availability: product.variants.nodes.some((v) => v.availableForSale)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "128",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.url}`,
    })),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
