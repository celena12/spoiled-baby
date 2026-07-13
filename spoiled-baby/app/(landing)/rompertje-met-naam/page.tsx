import type { Metadata } from "next";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";
import { getProductsByCollection } from "@/lib/shopify/api";
import { MOCK_BESTSELLERS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Rompertje met naam — geborduurd babyrompertje | Spoiled Baby",
  description:
    "Bestel een rompertje met naam, geborduurd in zachte biologische katoen. Het perfecte persoonlijke babycadeau, gemaakt door Spoiled Baby.",
  alternates: { canonical: "/rompertje-met-naam" },
};

export default async function RompertjeMetNaamPage() {
  const collection = await getProductsByCollection("rompertjes", 8).catch(() => null);
  const products = collection?.products.nodes ?? MOCK_BESTSELLERS;

  return (
    <SeoLandingPage
      content={{
        breadcrumbLabel: "Rompertje met naam",
        slug: "rompertje-met-naam",
        heroEyebrow: "Rompertje met naam",
        heroTitle: "Het rompertje dat verder gaat dan de eerste was",
        heroIntro:
          "Zacht, praktisch en met een naam erin geborduurd — zo wordt een rompertje meteen een aandenken.",
        heroImageLabel: "Lifestylefoto — baby in geborduurd rompertje",
        bodyTitle: "Een rompertje met naam als persoonlijk cadeau",
        bodyParagraphs: [
          "Een rompertje is misschien wel het meest gedragen kledingstuk van de eerste maanden. Door er een naam op te laten borduren, wordt het meteen iets unieks — een kledingstuk dat niemand anders heeft.",
          "Onze rompertjes zijn gemaakt van zachte, huidvriendelijke katoen en worden na bestelling met de hand afgewerkt met de gekozen naam of geboortedatum. Ideaal als kraamcadeau, of gewoon om zelf te bestellen voor je eigen kindje.",
        ],
        faq: [
          {
            question: "Welke maten zijn beschikbaar?",
            answer: "Onze rompertjes zijn verkrijgbaar in de maten 50/56, 62/68 en 74/80.",
          },
          {
            question: "Krimpt het rompertje na het wassen?",
            answer:
              "Het katoen is voorgekrompen, maar we raden aan te wassen op 40 graden voor een langere levensduur van de borduring.",
          },
          {
            question: "Kan ik een geboortedatum toevoegen in plaats van een naam?",
            answer: "Ja, je kunt bij de personalisatie kiezen tussen een naam, geboortedatum, of een combinatie.",
          },
        ],
        products,
      }}
    />
  );
}
