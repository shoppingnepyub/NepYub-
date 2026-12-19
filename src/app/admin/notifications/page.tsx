"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminNotificationsPage() {
  const [sent, setSent] = useState(false);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST to /api/admin/notifications, which fans out via Firebase
    // Cloud Messaging (push) and/or an email provider, depending on channel.
    setSent(true);
    setTimeout(() => setSent(false), 2000);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Notifications</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Send a push or email notification to all customers, or a segment.
      </p>
      <form onSubmit={handleSend} className="mt-6 max-w-lg space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Channel</label>
          <select className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm">
            <option>Push Notification</option>
            <option>Email</option>
            <option>Both</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Audience</label>
          <select className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm">
            <option>All Customers</option>
            <option>Customers with Active Orders</option>
            <option>Wishlist Holders of a Product</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Title</label>
          <input className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Message</label>
          <textarea rows={4} className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <Button type="submit">Send Notification</Button>
        {sent && <p className="text-xs text-success">Notification queued for delivery.</p>}
      </form>
    </div>
  );
}
