import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "../styles/globals.css";
import { CartProvider } from "@/components/cart/cart-context";
import { SiteHeader } from "@/components/header/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { CartDrawer } from "@/components/cart/cart-drawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.spoiledbaby.nl";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Spoiled Baby — Persoonlijke luxe babycadeaus",
    template: "%s | Spoiled Baby",
  },
  description:
    "Gepersonaliseerde babycadeaus met liefde gemaakt. Geborduurde rompertjes, badjassen en knuffels met naam — het perfecte kraamcadeau.",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Spoiled Baby",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-body bg-warmwhite text-charcoal antialiased">
        <CartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:bg-charcoal focus:text-warmwhite focus:px-4 focus:py-2 focus:rounded"
          >
            Ga naar de inhoud
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
