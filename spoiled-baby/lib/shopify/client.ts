/**
 * Shopify Storefront API-client.
 *
 * Dit is de enige plek waar de webshop met Shopify praat. Shopify blijft
 * verantwoordelijk voor producten, voorraad, winkelwagen, checkout, betalingen,
 * klantaccounts, bestellingen, kortingscodes en verzending. Deze module haalt
 * alleen data op via de Storefront API — er wordt geen eigen shoplogica gebouwd.
 */

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;
const apiVersion = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_API_VERSION ?? "2025-01";

const endpoint = domain
  ? `https://${domain}/api/${apiVersion}/graphql.json`
  : undefined;

type ShopifyFetchArgs<TVariables> = {
  query: string;
  variables?: TVariables;
  cache?: RequestCache;
  revalidate?: number | false;
};

export async function shopifyFetch<TData, TVariables = Record<string, unknown>>({
  query,
  variables,
  cache,
  revalidate = 60,
}: ShopifyFetchArgs<TVariables>): Promise<TData> {
  if (!endpoint || !token) {
    throw new Error(
      "Shopify-configuratie ontbreekt. Vul NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN en " +
        "NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN in .env.local in (zie .env.example)."
    );
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    ...(cache ? { cache } : { next: { revalidate } }),
  });

  const json = await res.json();

  if (json.errors) {
    throw new Error(
      `Shopify Storefront API-fout: ${json.errors.map((e: { message: string }) => e.message).join(", ")}`
    );
  }

  return json.data as TData;
}

export const isShopifyConfigured = Boolean(domain && token);
