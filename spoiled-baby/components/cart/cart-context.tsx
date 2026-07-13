"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  addCartLines,
  createCart,
  getCart,
  removeCartLines,
  updateCartLines,
} from "@/lib/shopify/api";
import type { Cart, CartLineInput } from "@/lib/shopify/types";

const CART_ID_KEY = "spoiled-baby-cart-id";

type CartContextValue = {
  cart: Cart | null;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: CartLineInput) => Promise<void>;
  updateLine: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedId = typeof window !== "undefined" ? localStorage.getItem(CART_ID_KEY) : null;
    (storedId ? getCart(storedId) : Promise.resolve(null))
      .then((existing) => existing ?? createCart([]))
      .then((freshCart) => {
        setCart(freshCart);
        if (typeof window !== "undefined") {
          localStorage.setItem(CART_ID_KEY, freshCart.id);
        }
      })
      .catch(() => {
        // Shopify-configuratie ontbreekt nog; winkelwagen blijft leeg tot .env is ingevuld.
      });
  }, []);

  const addLine = useCallback(
    async (line: CartLineInput) => {
      setIsLoading(true);
      try {
        const updated = cart?.id ? await addCartLines(cart.id, [line]) : await createCart([line]);
        setCart(updated);
        if (typeof window !== "undefined") localStorage.setItem(CART_ID_KEY, updated.id);
        setIsOpen(true);
      } finally {
        setIsLoading(false);
      }
    },
    [cart?.id]
  );

  const updateLine = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return;
      setIsLoading(true);
      try {
        const updated = await updateCartLines(cart.id, [{ id: lineId, quantity }]);
        setCart(updated);
      } finally {
        setIsLoading(false);
      }
    },
    [cart]
  );

  const removeLine = useCallback(
    async (lineId: string) => {
      if (!cart) return;
      setIsLoading(true);
      try {
        const updated = await removeCartLines(cart.id, [lineId]);
        setCart(updated);
      } finally {
        setIsLoading(false);
      }
    },
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        isLoading,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addLine,
        updateLine,
        removeLine,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart moet binnen CartProvider gebruikt worden");
  return ctx;
}
