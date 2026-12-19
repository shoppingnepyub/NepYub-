"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatNPR } from "@/lib/utils";
import CartItemRow from "@/components/cart/CartItemRow";
import { Button } from "@/components/ui/Button";

const FLAT_SHIPPING = 150;
const FREE_SHIPPING_THRESHOLD = 5000;

// A small demo coupon table. Replace with a Firestore /coupons lookup +
// server-side validation before going to production.
const COUPONS: Record<string, number> = {
  NEPYUB10: 0.1,
  DASHAIN: 0.15,
};

export default function CartPage() {
  const { items, subtotal, itemCount } = useCart();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const router = useRouter();

  const discountRate = appliedCoupon ? COUPONS[appliedCoupon] : 0;
  const discount = Math.round(subtotal * discountRate);
  const shipping = items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const total = subtotal - discount + shipping;

  function applyCoupon(e: React.FormEvent) {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError(null);
    } else {
      setAppliedCoupon(null);
      setCouponError("Invalid or expired coupon code.");
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-24 text-center">
        <ShoppingCart size={40} className="text-ink-muted" />
        <h1 className="font-display text-xl font-700 text-ink">Your cart is empty</h1>
        <p className="text-sm text-ink-muted">Add something you like — it&apos;ll show up here.</p>
        <Link href="/">
          <Button className="mt-2">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-display text-2xl font-700 text-ink">Your Cart ({itemCount})</h1>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="rounded-xl border border-black/5 p-4 lg:col-span-2">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        <div className="h-fit space-y-4 rounded-xl border border-black/5 p-4">
          <form onSubmit={applyCoupon} className="flex gap-2">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon code"
              className="flex-1 rounded-full border border-black/10 px-4 py-2 text-sm outline-none focus:border-brand"
            />
            <Button type="submit" variant="ghost">Apply</Button>
          </form>
          {couponError && <p className="text-xs text-danger">{couponError}</p>}
          {appliedCoupon && (
            <p className="text-xs text-success">
              Coupon {appliedCoupon} applied ({Math.round(discountRate * 100)}% off)
            </p>
          )}

          <div className="space-y-2 border-t border-black/5 pt-4 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span className="font-mono">{formatNPR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-success">
                <span>Discount</span>
                <span className="font-mono">-{formatNPR(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink-soft">
              <span>Shipping</span>
              <span className="font-mono">{shipping === 0 ? "Free" : formatNPR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-black/5 pt-2 text-base font-bold text-ink">
              <span>Total</span>
              <span className="font-mono">{formatNPR(total)}</span>
            </div>
          </div>

          <Button className="w-full" onClick={() => router.push("/checkout")}>
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
