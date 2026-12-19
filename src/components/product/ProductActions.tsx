"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Share2, Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export default function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const router = useRouter();

  function cartItem() {
    return {
      productId: product.id,
      title: product.title,
      image: product.images[0].url,
      price: product.price,
      quantity,
      stock: product.stock,
    };
  }

  function handleAddToCart() {
    addItem(cartItem());
  }

  function handleBuyNow() {
    addItem(cartItem());
    router.push("/checkout");
  }

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: product.title, url });
      } catch {
        // user cancelled share — no-op
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-ink-muted">Quantity</span>
        <div className="flex items-center rounded-full border border-black/10">
          <button
            className="p-2"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center font-mono text-sm">{quantity}</span>
          <button
            className="p-2"
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
        <span className="text-xs text-ink-muted">{product.stock} in stock</span>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={handleBuyNow} disabled={product.stock === 0}>
          Buy Now
        </Button>
        <Button variant="secondary" onClick={handleAddToCart} disabled={product.stock === 0}>
          Add to Cart
        </Button>
        <button
          className="flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2.5 text-sm text-ink-soft hover:border-brand hover:text-brand"
          aria-label="Add to wishlist"
        >
          <Heart size={16} /> Wishlist
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2.5 text-sm text-ink-soft hover:border-brand hover:text-brand"
          aria-label="Share product"
        >
          <Share2 size={16} /> Share
        </button>
      </div>
    </div>
  );
}
