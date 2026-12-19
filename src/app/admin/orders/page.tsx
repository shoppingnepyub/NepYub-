"use client";

import { useState } from "react";
import type { OrderStatus } from "@/lib/types";
import { DataTable } from "@/components/admin/AdminTable";
import OrderStatusPill from "@/components/ui/OrderStatusPill";
import { formatNPR } from "@/lib/utils";

interface AdminOrderRow {
  id: string;
  customer: string;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
}

const initialOrders: AdminOrderRow[] = [
  { id: "NY-100234", customer: "Sujata R.", total: 6499, status: "shipped", paymentMethod: "eSewa" },
  { id: "NY-100233", customer: "Bikash T.", total: 34999, status: "pending", paymentMethod: "COD" },
  { id: "NY-100232", customer: "Anisha K.", total: 3299, status: "delivered", paymentMethod: "Khalti" },
  { id: "NY-100231", customer: "Rajesh P.", total: 1899, status: "confirmed", paymentMethod: "Bank Transfer" },
];

const statusOptions: OrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);

  function updateStatus(id: string, status: OrderStatus) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    // TODO: PATCH /api/orders/[id] to persist the change to Firestore and
    // trigger an order-status notification to the customer.
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Orders</h1>
      <div className="mt-6">
        <DataTable
          columns={[
            { key: "id", label: "Order ID" },
            { key: "customer", label: "Customer" },
            { key: "total", label: "Total", render: (r) => formatNPR(r.total) },
            { key: "paymentMethod", label: "Payment" },
            {
              key: "status",
              label: "Status",
              render: (r) => (
                <div className="flex items-center gap-2">
                  <OrderStatusPill status={r.status} />
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value as OrderStatus)}
                    className="rounded border border-black/10 px-1.5 py-1 text-xs"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                </div>
              ),
            },
          ]}
          rows={orders}
        />
      </div>
    </div>
  );
}
