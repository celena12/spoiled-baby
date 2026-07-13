"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/components/cart/cart-context";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";
import { SearchOverlay } from "./search-overlay";

const NAV_ITEMS = [
  { label: "Rompertjes", handle: "rompertjes" },
  { label: "Badjassen", handle: "badjassen" },
  { label: "Knuffels", handle: "knuffels" },
  { label: "Kraamcadeaus", handle: "kraamcadeaus" },
  { label: "Nieuw", handle: "nieuw" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = !scrolled && !mobileOpen && !activeMenu;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-warmwhite/95 backdrop-blur-sm shadow-header"
      }`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="container-lux flex items-center justify-between h-20 md:h-24">
        <button
          className="md:hidden p-2 -ml-2"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu
            size={22}
            className={isTransparent ? "text-warmwhite" : "text-charcoal"}
          />
        </button>

        <Link
          href="/"
          className={`font-display text-2xl md:text-3xl tracking-wide2 font-medium transition-colors ${
            isTransparent ? "text-warmwhite" : "text-charcoal"
          }`}
        >
          Spoiled Baby
        </Link>

        <nav className="hidden md:flex items-center gap-9" aria-label="Hoofdmenu">
          {NAV_ITEMS.map((item) => (
            <div key={item.handle} onMouseEnter={() => setActiveMenu(item.handle)}>
              <Link
                href={`/collecties/${item.handle}`}
                className={`text-[0.95rem] tracking-wide transition-colors relative py-2 group ${
                  isTransparent ? "text-warmwhite" : "text-charcoal"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px w-0 group-hover:w-full transition-all duration-300 ${
                    isTransparent ? "bg-warmwhite" : "bg-gold"
                  }`}
                />
              </Link>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            aria-label="Zoeken"
            className="p-2"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={20} className={isTransparent ? "text-warmwhite" : "text-charcoal"} />
          </button>
          <Link href="/favorieten" aria-label="Favorieten" className="p-2 hidden sm:inline-flex">
            <Heart size={20} className={isTransparent ? "text-warmwhite" : "text-charcoal"} />
          </Link>
          <button
            aria-label={`Winkelwagen, ${cart?.totalQuantity ?? 0} artikelen`}
            className="p-2 relative"
            onClick={openCart}
          >
            <ShoppingBag size={20} className={isTransparent ? "text-warmwhite" : "text-charcoal"} />
            {Boolean(cart?.totalQuantity) && (
              <span className="absolute -top-0.5 -right-0.5 bg-gold text-warmwhite text-[10px] leading-none rounded-full h-4 w-4 flex items-center justify-center font-semibold">
                {cart!.totalQuantity}
              </span>
            )}
          </button>
        </div>
      </div>

      <MegaMenu activeHandle={activeMenu} onClose={() => setActiveMenu(null)} />

      {mobileOpen && <MobileNav items={NAV_ITEMS} onClose={() => setMobileOpen(false)} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </header>
  );
}
