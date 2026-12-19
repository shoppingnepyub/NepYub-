"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { formatNPR } from "@/lib/utils";
import { provinces } from "@/lib/nepal-locations";
import { Button } from "@/components/ui/Button";
import type { PaymentMethod } from "@/lib/types";

const paymentOptions: { value: PaymentMethod; label: string; hint: string }[] = [
  { value: "cod", label: "Cash on Delivery", hint: "Pay when your order arrives" },
  { value: "esewa", label: "eSewa", hint: "Redirect to eSewa to complete payment" },
  { value: "khalti", label: "Khalti", hint: "Redirect to Khalti to complete payment" },
  { value: "fonepay", label: "Fonepay", hint: "Scan QR to pay via Fonepay" },
  { value: "bank_transfer", label: "Bank Transfer", hint: "Manual transfer, confirmed by our team" },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [province, setProvince] = useState(provinces[2].name);
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [placing, setPlacing] = useState(false);

  const shipping = items.length === 0 || subtotal >= 5000 ? 0 : 150;
  const total = subtotal + shipping;
  const districtOptions = provinces.find((p) => p.name === province)?.districts ?? [];

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    // TODO: replace with a real POST to /api/orders which validates stock,
    // writes the order to Firestore, and (for esewa/khalti/fonepay) returns
    // a redirect URL to the payment gateway.
    await new Promise((r) => setTimeout(r, 800));
    clearCart();
    setPlacing(false);
    router.push("/dashboard/orders?placed=1");
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center text-ink-muted">
        Your cart is empty — nothing to check out yet.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-display text-2xl font-700 text-ink">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-black/5 p-4">
            <h2 className="font-display text-base font-700 text-ink">Delivery Address</h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Full Name" name="fullName" required />
              <Field label="Mobile Number" name="mobile" type="tel" placeholder="98XXXXXXXX" required />
              <Field label="Email" name="email" type="email" />
              <div>
                <Label>Province</Label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand"
                >
                  {provinces.map((p) => (
                    <option key={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label>District</Label>
                <select className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand">
                  {districtOptions.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <Field label="Municipality" name="municipality" required />
              <Field label="Ward No." name="ward" required />
              <Field label="Street Address" name="address" required className="sm:col-span-2" />
              <Field label="Landmark (optional)" name="landmark" className="sm:col-span-2" />
            </div>
          </section>

          <section className="rounded-xl border border-black/5 p-4">
            <h2 className="font-display text-base font-700 text-ink">Payment Method</h2>
            <div className="mt-3 space-y-2">
              {paymentOptions.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-center justify-between rounded-lg border border-black/10 px-4 py-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-50"
                >
                  <span>
                    <span className="font-medium text-ink">{opt.label}</span>
                    <span className="block text-xs text-ink-muted">{opt.hint}</span>
                  </span>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={payment === opt.value}
                    onChange={() => setPayment(opt.value)}
                  />
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="h-fit space-y-3 rounded-xl border border-black/5 p-4">
          <h2 className="font-display text-base font-700 text-ink">Order Summary</h2>
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm text-ink-soft">
              <span className="line-clamp-1">{item.title} × {item.quantity}</span>
              <span className="font-mono">{formatNPR(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="space-y-1 border-t border-black/5 pt-3 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span className="font-mono">{formatNPR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Shipping</span>
              <span className="font-mono">{shipping === 0 ? "Free" : formatNPR(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-black/5 pt-2 text-base font-bold text-ink">
              <span>Total</span>
              <span className="font-mono">{formatNPR(total)}</span>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={placing}>
            {placing ? "Placing Order…" : "Place Order"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1 block text-xs font-medium text-ink-muted">{children}</label>;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none focus:border-brand"
      />
    </div>
  );
}
