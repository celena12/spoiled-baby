import type { Product, ProductCard } from "./shopify/types";

/**
 * Placeholder-producten zodat de webshop er tijdens ontwikkeling — en vóórdat
 * de Shopify-omgevingsvariabelen zijn ingevuld — al premium en compleet uitziet.
 * Zodra .env.local is ingevuld, halen getBestsellers()/getNewArrivals() automatisch
 * echte Shopify-data op en wordt deze data niet meer gebruikt.
 */
export const MOCK_BESTSELLERS: ProductCard[] = [
  {
    id: "mock-1",
    handle: "rompertje-met-naam",
    title: "Rompertje met naam",
    availableForSale: true,
    featuredImage: {
      url: "/placeholders/product-rompertje.jpg",
      altText: "Wit geborduurd rompertje met naam",
      width: 1000,
      height: 1250,
    },
    priceRange: { minVariantPrice: { amount: "29.95", currencyCode: "EUR" } },
    compareAtPriceRange: null,
  },
  {
    id: "mock-2",
    handle: "badjas-met-naam",
    title: "Badjas met naam",
    availableForSale: true,
    featuredImage: {
      url: "/placeholders/product-badjas.jpg",
      altText: "Zachte badjas met geborduurde naam",
      width: 1000,
      height: 1250,
    },
    priceRange: { minVariantPrice: { amount: "44.95", currencyCode: "EUR" } },
    compareAtPriceRange: { minVariantPrice: { amount: "49.95", currencyCode: "EUR" } },
  },
  {
    id: "mock-3",
    handle: "knuffel-met-naam",
    title: "Knuffel met naam",
    availableForSale: true,
    featuredImage: {
      url: "/placeholders/product-knuffel.jpg",
      altText: "Gepersonaliseerde knuffel met geborduurde naam",
      width: 1000,
      height: 1250,
    },
    priceRange: { minVariantPrice: { amount: "24.95", currencyCode: "EUR" } },
    compareAtPriceRange: null,
  },
  {
    id: "mock-4",
    handle: "rugtas-met-naam",
    title: "Rugtas met naam",
    availableForSale: true,
    featuredImage: {
      url: "/placeholders/product-rugtas.jpg",
      altText: "Kleine rugtas met geborduurde naam",
      width: 1000,
      height: 1250,
    },
    priceRange: { minVariantPrice: { amount: "34.95", currencyCode: "EUR" } },
    compareAtPriceRange: null,
  },
];

export const MOCK_NEW_ARRIVALS: ProductCard[] = [
  MOCK_BESTSELLERS[1],
  MOCK_BESTSELLERS[3],
  MOCK_BESTSELLERS[0],
  MOCK_BESTSELLERS[2],
];

export function buildMockProduct(handle: string): Product {
  const base = MOCK_BESTSELLERS.find((p) => p.handle === handle) ?? MOCK_BESTSELLERS[0];
  return {
    id: `mock-product-${handle}`,
    handle,
    title: base.title,
    descriptionHtml:
      "<p>Een tijdloos cadeau, gemaakt van de zachtste biologisch katoen en afgewerkt met een handgeborduurde naam. Elk stuk wordt op maat gemaakt na bestelling, zodat het echt van dat ene kindje is.</p><p>Wasbaar op 40 graden. Geschikt vanaf de geboorte.</p>",
    seo: { title: null, description: null },
    images: {
      nodes: [
        { url: "/placeholders/product-detail-1.jpg", altText: base.title, width: 1000, height: 1250 },
        { url: "/placeholders/product-detail-2.jpg", altText: `${base.title} detail`, width: 1000, height: 1250 },
        { url: "/placeholders/product-detail-3.jpg", altText: `${base.title} gedragen`, width: 1000, height: 1250 },
      ],
    },
    options: [
      { id: "opt-maat", name: "Maat", values: ["50/56", "62/68", "74/80"] },
      { id: "opt-kleur", name: "Kleur", values: ["Ivoor", "Zandbeige", "Zachtroze"] },
    ],
    variants: {
      nodes: [
        {
          id: "mock-variant-1",
          title: "50/56 / Ivoor",
          availableForSale: true,
          selectedOptions: [
            { name: "Maat", value: "50/56" },
            { name: "Kleur", value: "Ivoor" },
          ],
          price: base.priceRange.minVariantPrice,
          compareAtPrice: base.compareAtPriceRange?.minVariantPrice ?? null,
        },
      ],
    },
  };
}
