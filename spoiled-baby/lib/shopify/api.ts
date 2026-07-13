import { shopifyFetch } from "./client";
import {
  GET_PRODUCTS_BY_COLLECTION,
  GET_PRODUCT_BY_HANDLE,
  GET_BESTSELLERS,
  GET_NEW_ARRIVALS,
  GET_ALL_PRODUCT_HANDLES,
} from "./queries";
import {
  CART_CREATE,
  CART_LINES_ADD,
  CART_LINES_UPDATE,
  CART_LINES_REMOVE,
  GET_CART,
} from "./mutations";
import type { Cart, CartLineInput, Product, ProductCard } from "./types";

export async function getBestsellers(first = 8): Promise<ProductCard[]> {
  const data = await shopifyFetch<{ products: { nodes: ProductCard[] } }>({
    query: GET_BESTSELLERS,
    variables: { first },
  });
  return data.products.nodes;
}

export async function getNewArrivals(first = 8): Promise<ProductCard[]> {
  const data = await shopifyFetch<{ products: { nodes: ProductCard[] } }>({
    query: GET_NEW_ARRIVALS,
    variables: { first },
  });
  return data.products.nodes;
}

export async function getProductsByCollection(handle: string, first = 12) {
  const data = await shopifyFetch<{
    collection: {
      id: string;
      title: string;
      description: string;
      products: { nodes: ProductCard[] };
    } | null;
  }>({
    query: GET_PRODUCTS_BY_COLLECTION,
    variables: { handle, first },
  });
  return data.collection;
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{ product: Product | null }>({
    query: GET_PRODUCT_BY_HANDLE,
    variables: { handle },
  });
  return data.product;
}

export async function getAllProductHandles() {
  const data = await shopifyFetch<{
    products: { nodes: { handle: string; updatedAt: string }[] };
  }>({
    query: GET_ALL_PRODUCT_HANDLES,
    revalidate: 3600,
  });
  return data.products.nodes;
}

export async function createCart(lines: CartLineInput[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart } }>({
    query: CART_CREATE,
    variables: { lines },
    cache: "no-store",
  });
  return data.cartCreate.cart;
}

export async function addCartLines(cartId: string, lines: CartLineInput[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>({
    query: CART_LINES_ADD,
    variables: { cartId, lines },
    cache: "no-store",
  });
  return data.cartLinesAdd.cart;
}

export async function updateCartLines(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart } }>({
    query: CART_LINES_UPDATE,
    variables: { cartId, lines },
    cache: "no-store",
  });
  return data.cartLinesUpdate.cart;
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: Cart } }>({
    query: CART_LINES_REMOVE,
    variables: { cartId, lineIds },
    cache: "no-store",
  });
  return data.cartLinesRemove.cart;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: Cart | null }>({
    query: GET_CART,
    variables: { cartId },
    cache: "no-store",
  });
  return data.cart;
}
