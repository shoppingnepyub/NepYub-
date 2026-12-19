"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl font-700 text-ink">Settings</h1>
      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Store Name</label>
          <input defaultValue="NepYub Shopping" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Support Email</label>
          <input defaultValue="support@nepyub.example" className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Flat Shipping Rate (NPR)</label>
          <input type="number" defaultValue={150} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Free Shipping Threshold (NPR)</label>
          <input type="number" defaultValue={5000} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <Button type="submit">Save Settings</Button>
        {saved && <p className="text-xs text-success">Settings saved.</p>}
      </form>
    </div>
  );
}
