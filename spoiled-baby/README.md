# Spoiled Baby — Premium Headless Storefront

Een volledig eigen, premium frontend voor Spoiled Baby, gebouwd met Next.js 15 (App
Router) en TypeScript, die via de **Shopify Storefront API** praat met Shopify.
Shopify blijft verantwoordelijk voor producten, voorraad, winkelwagen, checkout,
betalingen, klantaccounts, bestellingen, kortingscodes en verzending — deze codebase
bouwt daar bovenop, niet omheen.

## Snel starten

```bash
npm install
cp .env.example .env.local   # vul je Shopify-gegevens in
npm run dev
```

Zonder ingevulde Shopify-gegevens draait de site gewoon door: alle pagina's vallen
automatisch terug op nette placeholder-producten (zie `lib/mock-data.ts`), zodat je
het ontwerp altijd volledig kunt bekijken. Zodra `.env.local` is ingevuld, halen
`getBestsellers()`, `getProductByHandle()` etc. automatisch live Shopify-data op.

### Shopify-gegevens verkrijgen
1. Shopify Admin → **Instellingen → Apps en verkoopkanalen → App-ontwikkeling**.
2. Maak een custom app aan, geef de **Storefront API** de benodigde scopes
   (producten, collecties, winkelwagen lezen/schrijven).
3. Kopieer het Storefront API-toegangstoken naar `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN`.

## Architectuur

```
app/
  layout.tsx              Fonts, metadata-defaults, header/footer/cart-drawer
  page.tsx                Homepage
  producten/[handle]/     Productpagina (SSR + Shopify Storefront API)
  collecties/[handle]/    Collectiepagina (grid van producten)
  (landing)/...            SEO-landingspagina's (kraamcadeau-met-naam, etc.)
  sitemap.ts / robots.ts   Dynamisch gegenereerd, inclusief alle producten

components/
  header/                 Sticky header, mega menu, mobiele nav, zoeken
  cart/                   Cart-context (state) + uitschuifbare cart-drawer
  home/                   Alle homepagesecties (hero, USP's, bestsellers, ...)
  product/                Galerij, personalisatiepaneel, FAQ, recent bekeken
  seo/                     Herbruikbaar sjabloon voor SEO-landingspagina's
  shared/                 Footer, StitchDivider (signatuurelement), placeholders

lib/
  shopify/                Storefront API-client, GraphQL-queries/mutaties, types
  actions/cart.ts         Server actions die de cart-mutaties aanroepen
  schema.tsx              JSON-LD-generators (Product, Breadcrumb, FAQ)
  mock-data.ts            Placeholder-producten (fallback zonder Shopify-config)
```

### Ontwerpsysteem
- **Kleuren**: Warm White `#FAF8F5`, Champagne `#F4EFE8`, Luxury Gold `#C8A66A`,
  Charcoal `#2A2A2A`, Soft Beige `#E8DDD1` — vastgelegd in `tailwind.config.ts`.
- **Typografie**: Cormorant Garamond (koppen) + Manrope (body), geladen via
  `next/font/google` in `app/layout.tsx`.
- **Signatuurelement**: de `StitchDivider` — een dun geborduurd "steekje", verwijzend
  naar de kern van het merk (persoonlijke borduring). Wordt spaarzaam gebruikt onder
  eyebrows en in de footer, met een subtiele teken-animatie in de hero.

### Placeholder-fotografie
Alle lifestyle- en productfoto's zijn nu een `PlaceholderVisual` (een rustige,
merk-kleurige gradient met bijschrift). Zodra echte fotografie beschikbaar is:
vervang `<PlaceholderVisual label="..." />` door `<SmartImage src="..." alt="..." />`
— de rest van de layout, aspect-ratio's en animaties blijven ongewijzigd.

## SEO

- Metadata (title/description/canonical/Open Graph/Twitter Card) per paginatype via
  `generateMetadata`.
- JSON-LD: Product schema, Breadcrumb schema en FAQ schema (`lib/schema.tsx`).
- Dynamische `sitemap.xml` en `robots.txt` (`app/sitemap.ts`, `app/robots.ts`), die
  automatisch alle Shopify-producten meeneemt.
- Twee volledig uitgewerkte SEO-landingspagina's staan al klaar als voorbeeld:
  `/kraamcadeau-met-naam` en `/rompertje-met-naam`.

**Nog toe te voegen** (zelfde patroon, kopieer één van de twee bestaande pagina's
in `app/(landing)/...` en pas de `content`-props aan in `components/seo/seo-landing-page.tsx`):
`/badjas-met-naam`, `/rugtas-met-naam`, `/knuffel-met-naam`,
`/geborduurde-babykleding`, `/babycadeau-meisje`, `/babycadeau-jongen`,
`/gepersonaliseerd-babycadeau`.

## Wat nog aandacht vraagt voor een volledig productieklare launch

- **Echte fotografie**: alle placeholders vervangen door de definitieve beelden.
- **Zoekfunctie**: de zoek-overlay is functioneel qua UI; koppel 'm aan Shopify
  Predictive Search of een tool als Algolia voor echte resultaten.
- **Favorieten & klantaccounts**: UI-ingangen staan klaar in header/footer; koppel
  aan Shopify Customer Account API naar wens.
- **Overige 7 SEO-pagina's**: zie hierboven.
- **Echte reviews**: de reviews-sectie toont voorbeeldcontent; koppel aan Shopify
  Product Reviews, Trustpilot, Kiyoh of Reviews.io.
- **Lighthouse/Core Web Vitals**: structuur is gebouwd voor performance (Server
  Components, lazy-loaded secties, geoptimaliseerde fonts), maar de uiteindelijke
  score hangt sterk af van de definitieve, geoptimaliseerde afbeeldingen.

## Deployment (Netlify — slepen en neerzetten)

Dit project bouwt naar een **volledig statische export** (map `out/`), zodat je 'm
zonder Git-koppeling gewoon in Netlify kunt slepen:

```bash
npm install
npm run build
```

Dit maakt een map `out/` aan in de projectmap. Sleep **die `out`-map** (niet de
hele projectmap) naar het deploy-vak op [app.netlify.com/drop](https://app.netlify.com/drop),
of naar het "Deploys"-tabblad van je bestaande site.

**Let op — dit is de reden waarom drag-and-drop nu werkt, en wat het betekent:**
- De winkelwagen praat rechtstreeks vanuit de browser met Shopify (geen server nodig).
- Alle pagina's (homepage, producten, collecties, SEO-landingspagina's) worden
  bij `npm run build` één keer volledig vooraf gegenereerd met de op dat moment
  actuele Shopify-data.
- Nieuwe producten, prijswijzigingen of voorraadwijzigingen in Shopify worden pas
  zichtbaar nadat je opnieuw `npm run build` draait en de nieuwe `out`-map upload.
  Winkelwagen, voorraadcontrole bij afrekenen en de checkout zelf blijven wél altijd
  live, want die lopen via Shopify's eigen Checkout.
- Vul dus **wel** `.env.local` in vóór je bouwt (zie `.env.example`), anders bouwt
  de site met de placeholder-producten.

### Alternatief: automatische deploys via Git
Wil je dat Netlify zelf bouwt bij elke wijziging (en dus altijd met de laatste
Shopify-data)? Koppel de repository in Netlify via **Add new site → Import an
existing project** met build command `npm run build` en publish directory `out`.
Dan bouwt Netlify automatisch bij elke push, zonder dat je zelf `npm run build`
en slepen hoeft te doen.
