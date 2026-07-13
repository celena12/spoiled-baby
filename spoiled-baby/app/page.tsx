import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { UspBar } from "@/components/home/usp-bar";
import { CategoryGrid } from "@/components/home/category-grid";
import { ProductRow } from "@/components/home/product-row";
import { WhyUs } from "@/components/home/why-us";
import { PersonalizeSteps } from "@/components/home/personalize-steps";
import { Reviews } from "@/components/home/reviews";
import { InstagramGrid } from "@/components/home/instagram-grid";
import { Newsletter } from "@/components/home/newsletter";
import { getBestsellers, getNewArrivals } from "@/lib/shopify/api";
import { MOCK_BESTSELLERS, MOCK_NEW_ARRIVALS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Spoiled Baby — Persoonlijke luxe babycadeaus",
  description:
    "Ontdek gepersonaliseerde babycadeaus: geborduurde rompertjes, badjassen, knuffels en complete kraampakketten. Het perfecte kraamcadeau, met een naam erin.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  // Haalt live data op via de Shopify Storefront API. Zolang de omgevingsvariabelen
  // nog niet zijn ingevuld (zie .env.example) valt de pagina terug op placeholder-data,
  // zodat het ontwerp altijd volledig en premium oogt.
  const [bestsellers, newArrivals] = await Promise.all([
    getBestsellers(8).catch(() => MOCK_BESTSELLERS),
    getNewArrivals(8).catch(() => MOCK_NEW_ARRIVALS),
  ]);

  return (
    <>
      <Hero />
      <UspBar />
      <CategoryGrid />
      <ProductRow
        eyebrow="Populair"
        title="Bestsellers"
        products={bestsellers}
        viewAllHref="/collecties/bestsellers"
      />
      <WhyUs />
      <ProductRow
        eyebrow="Zojuist toegevoegd"
        title="Nieuwe collectie"
        products={newArrivals}
        viewAllHref="/collecties/nieuw"
      />
      <PersonalizeSteps />
      <Reviews />
      <InstagramGrid />
      <Newsletter />
    </>
  );
}
