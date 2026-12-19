"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/lib/mock-data";

export default function Navbar() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-paper/95 backdrop-blur">
      {/* Top utility bar */}
      <div className="hidden bg-ink text-paper/80 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <span>Delivering across all 7 provinces of Nepal</span>
          <div className="flex gap-4">
            <Link href="/seller/login" className="hover:text-brand">Sell on NepYub</Link>
            <Link href="/contact" className="hover:text-brand">Help Center</Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button
          className="md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link href="/" className="flex items-center gap-2 font-display text-xl font-800 text-ink">
          <span className="rounded-md bg-brand px-2 py-1 text-paper">Nep</span>
          <span>Yub</span>
        </Link>

        <form action="/search" className="hidden flex-1 items-center md:flex">
          <div className="flex w-full items-center rounded-full border border-black/10 bg-paper-muted px-4 py-2 focus-within:border-brand">
            <Search size={18} className="text-ink-muted" />
            <input
              type="text"
              name="q"
              placeholder="Search for products, brands and categories"
              className="w-full bg-transparent px-3 text-sm outline-none"
            />
          </div>
        </form>

        <nav className="ml-auto flex items-center gap-5">
          <Link href="/wishlist" aria-label="Wishlist" className="hidden text-ink hover:text-brand sm:block">
            <Heart size={22} />
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative text-ink hover:text-brand">
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-brand font-mono text-[10px] font-bold text-paper">
                {itemCount}
              </span>
            )}
          </Link>
          <Link href="/auth/login" aria-label="Account" className="text-ink hover:text-brand">
            <User size={22} />
          </Link>
        </nav>
      </div>

      {/* Search bar for mobile */}
      <form action="/search" className="px-4 pb-3 md:hidden">
        <div className="flex items-center rounded-full border border-black/10 bg-paper-muted px-4 py-2">
          <Search size={18} className="text-ink-muted" />
          <input
            type="text"
            name="q"
            placeholder="Search NepYub"
            className="w-full bg-transparent px-3 text-sm outline-none"
          />
        </div>
      </form>

      {/* Category menu */}
      <div
        className={`${menuOpen ? "block" : "hidden"} border-t border-black/5 md:block`}
      >
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 py-2">
          <ul className="flex gap-6 whitespace-nowrap text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/search?category=${c.slug}`} className="text-ink-soft hover:text-brand">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
