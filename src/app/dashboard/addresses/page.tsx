"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import type { Address } from "@/lib/types";
import { Button } from "@/components/ui/Button";

const sampleAddresses: Address[] = [
  {
    id: "a1",
    fullName: "Sample User",
    mobile: "9800000000",
    province: "Bagmati",
    district: "Kathmandu",
    municipality: "Kathmandu Metro",
    ward: "10",
    streetAddress: "Baneshwor",
    landmark: "Near Shankar Dev Campus",
    isDefault: true,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(sampleAddresses);

  function remove(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-700 text-ink">Saved Addresses</h1>
        <Button className="flex items-center gap-1.5">
          <Plus size={16} /> Add Address
        </Button>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {addresses.map((a) => (
          <div key={a.id} className="rounded-xl border border-black/5 p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{a.fullName}</p>
              {a.isDefault && (
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand">Default</span>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-soft">{a.mobile}</p>
            <p className="text-sm text-ink-soft">
              {a.streetAddress}, Ward {a.ward}, {a.municipality}, {a.district}, {a.province}
            </p>
            {a.landmark && <p className="text-xs text-ink-muted">Landmark: {a.landmark}</p>}
            <div className="mt-3 flex gap-2">
              <Button variant="ghost" className="flex items-center gap-1.5">
                <Pencil size={14} /> Edit
              </Button>
              <Button variant="ghost" className="flex items-center gap-1.5" onClick={() => remove(a.id)}>
                <Trash2 size={14} /> Remove
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
