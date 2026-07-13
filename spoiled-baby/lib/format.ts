import type { Money } from "./shopify/types";

export function formatMoney(money: Money | undefined | null): string {
  if (!money) return "";
  const amount = Number(money.amount);
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: money.currencyCode,
  }).format(amount);
}
