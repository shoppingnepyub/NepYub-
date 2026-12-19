"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/Button";

interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  expiresAt: string;
  active: boolean;
}

const initialCoupons: Coupon[] = [
  { id: "c1", code: "NEPYUB10", discountPercent: 10, expiresAt: "2026-12-31", active: true },
  { id: "c2", code: "DASHAIN", discountPercent: 15, expiresAt: "2026-10-15", active: true },
];

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState(initialCoupons);

  function toggleActive(id: string) {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-700 text-ink">Coupons</h1>
        <Button className="flex items-center gap-1.5">
          <Plus size={16} /> Create Coupon
        </Button>
      </div>
      <div className="mt-6">
        <DataTable
          columns={[
            { key: "code", label: "Code" },
            { key: "discountPercent", label: "Discount", render: (r) => `${r.discountPercent}%` },
            { key: "expiresAt", label: "Expires" },
            {
              key: "active",
              label: "Status",
              render: (r) => (
                <button
                  onClick={() => toggleActive(r.id)}
                  className={r.active ? "text-success" : "text-ink-muted"}
                >
                  {r.active ? "Active" : "Disabled"}
                </button>
              ),
            },
          ]}
          rows={coupons}
        />
      </div>
    </div>
  );
}
