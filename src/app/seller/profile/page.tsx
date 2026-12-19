"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function SellerProfilePage() {
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl font-700 text-ink">Store Profile</h1>
      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Store Name</label>
          <input defaultValue="TechBazaar NP" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Owner Name</label>
          <input className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Business Mobile Number</label>
          <input type="tel" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Pickup Address</label>
          <textarea rows={3} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <Button type="submit">Save Store Profile</Button>
        {saved && <p className="text-xs text-success">Store profile updated.</p>}
      </form>
    </div>
  );
}
