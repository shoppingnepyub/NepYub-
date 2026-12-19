"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "@/lib/types";
import { formatNPR } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 border-b border-black/5 py-4 last:border-0">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-paper-muted">
        <Image src={item.image} alt={item.title} fill sizes="80px" className="object-cover" />
      </div>
      <div className="flex-1">
        <p className="line-clamp-2 text-sm text-ink">{item.title}</p>
        <p className="mt-1 font-mono text-sm font-semibold text-brand">{formatNPR(item.price)}</p>
      </div>
      <div className="flex items-center rounded-full border border-black/10">
        <button
          className="p-2"
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center font-mono text-sm">{item.quantity}</span>
        <button
          className="p-2"
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>
      <button
        onClick={() => removeItem(item.productId)}
        className="p-2 text-ink-muted hover:text-danger"
        aria-label="Remove from cart"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
