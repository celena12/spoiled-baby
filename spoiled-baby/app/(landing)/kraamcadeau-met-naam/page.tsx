import type { Metadata } from "next";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";
import { getProductsByCollection } from "@/lib/shopify/api";
import { MOCK_BESTSELLERS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Kraamcadeau met naam — persoonlijke babycadeaus | Spoiled Baby",
  description:
    "Op zoek naar een origineel kraamcadeau met naam? Ontdek geborduurde rompertjes, badjassen en knuffels van Spoiled Baby — met liefde persoonlijk gemaakt.",
  alternates: { canonical: "/kraamcadeau-met-naam" },
};

export default async function KraamcadeauMetNaamPage() {
  const collection = await getProductsByCollection("kraamcadeaus", 8).catch(() => null);
  const products = collection?.products.nodes ?? MOCK_BESTSELLERS;

  return (
    <SeoLandingPage
      content={{
        breadcrumbLabel: "Kraamcadeau met naam",
        slug: "kraamcadeau-met-naam",
        heroEyebrow: "Kraamcadeau met naam",
        heroTitle: "Een kraamcadeau dat verder gaat dan alleen leuk",
        heroIntro:
          "Geen standaard setje uit de winkel, maar een cadeau met de naam van de baby erin geborduurd — gemaakt om te bewaren.",
        heroImageLabel: "Lifestylefoto — kraampakket met geborduurde items",
        bodyTitle: "Waarom een gepersonaliseerd kraamcadeau?",
        bodyParagraphs: [
          "Een geboorte vier je maar één keer. Een kraamcadeau met naam maakt dat moment tastbaar: ouders bewaren het vaak jarenlang, en het kind groeit ermee op als een van de eerste eigen bezittingen.",
          "Bij Spoiled Baby kies je zelf het product — een rompertje, badjas, knuffel of compleet pakket — en voegen wij de naam of geboortedatum toe met een handgeborduurde afwerking. Zo wordt een cadeau dat je overal kunt kopen, iets dat alleen voor dit ene kindje bestaat.",
          "Twijfel je tussen meerdere producten? Veel van onze klanten combineren een rompertje met een bijpassende knuffel, zodat het cadeau meteen compleet aanvoelt.",
        ],
        faq: [
          {
            question: "Hoe snel moet ik bestellen voor de kraamvisite?",
            answer:
              "Omdat elk stuk op maat wordt geborduurd, raden we aan minimaal 5 werkdagen voor het bezoek te bestellen. Spoedlevering is in overleg vaak mogelijk.",
          },
          {
            question: "Kan ik meerdere namen combineren, bijvoorbeeld bij een tweeling?",
            answer:
              "Ja, voor tweelingen of meerdere kinderen kun je twee aparte producten bestellen, elk met hun eigen naam.",
          },
          {
            question: "Wordt het cadeau al ingepakt geleverd?",
            answer:
              "Elk kraamcadeau wordt geleverd in verzorgde verpakking, geschikt om direct te overhandigen.",
          },
        ],
        products,
      }}
    />
  );
}
