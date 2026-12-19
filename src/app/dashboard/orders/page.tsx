"use client";

import { useState } from "react";
import Image from "next/image";
import type { Order } from "@/lib/types";
import { formatNPR } from "@/lib/utils";
import OrderStatusPill from "@/components/ui/OrderStatusPill";
import { Button } from "@/components/ui/Button";

// Sample orders — replace with a Firestore query on /orders where userId == uid.
const sampleOrders: Order[] = [
  {
    id: "NY-100234",
    userId: "u1",
    items: [
      {
        productId: "p1",
        title: "AuraWave Wireless Noise-Cancelling Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80",
        price: 6499,
        quantity: 1,
        stock: 42,
      },
    ],
    subtotal: 6499,
    shippingCost: 0,
    discount: 0,
    total: 6499,
    status: "shipped",
    paymentMethod: "esewa",
    shippingAddress: {
      id: "a1",
      fullName: "Sample User",
      mobile: "9800000000",
      province: "Bagmati",
      district: "Kathmandu",
      municipality: "Kathmandu Metro",
      ward: "10",
      streetAddress: "Baneshwor",
    },
    createdAt: "2026-07-10",
    updatedAt: "2026-07-12",
  },
  {
    id: "NY-100198",
    userId: "u1",
    items: [
      {
        productId: "p5",
        title: "BrewMate 1.7L Electric Kettle",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=200&q=80",
        price: 1899,
        quantity: 1,
        stock: 120,
      },
    ],
    subtotal: 1899,
    shippingCost: 150,
    discount: 0,
    total: 2049,
    status: "delivered",
    paymentMethod: "cod",
    shippingAddress: {
      id: "a1",
      fullName: "Sample User",
      mobile: "9800000000",
      province: "Bagmati",
      district: "Kathmandu",
      municipality: "Kathmandu Metro",
      ward: "10",
      streetAddress: "Baneshwor",
    },
    createdAt: "2026-06-28",
    updatedAt: "2026-07-01",
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState(sampleOrders);

  function cancelOrder(id: string) {
    setOrders((prev) =>
      prev.map((o) => (o.id === id && o.status === "pending" ? { ...o, status: "cancelled" } : o))
    );
    // TODO: call PATCH /api/orders/[id] to update Firestore + notify seller.
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">My Orders</h1>
      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border border-black/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-ink">Order #{order.id}</p>
                <p className="text-xs text-ink-muted">Placed on {order.createdAt}</p>
              </div>
              <OrderStatusPill status={order.status} />
            </div>
            <div className="mt-3 space-y-2">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-lg bg-paper-muted">
                    <Image src={item.image} alt={item.title} fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="line-clamp-1 text-ink">{item.title}</p>
                    <p className="text-ink-muted">Qty {item.quantity}</p>
                  </div>
                  <span className="font-mono text-sm text-ink">{formatNPR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-3">
              <span className="text-sm font-semibold text-ink">Total {formatNPR(order.total)}</span>
              <div className="flex gap-2">
                <Button variant="ghost">Track Order</Button>
                {order.status === "pending" && (
                  <Button variant="ghost" onClick={() => cancelOrder(order.id)}>
                    Cancel Order
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
