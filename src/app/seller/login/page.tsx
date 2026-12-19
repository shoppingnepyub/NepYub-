"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function SellerLoginPage() {
  const [mode, setMode] = useState<"login" | "apply">("apply");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST to /api/sellers/apply — creates a Firestore /sellers doc
    // with approved: false, pending review in the admin panel.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="font-display text-xl font-700 text-ink">Application received</h1>
        <p className="mt-2 text-sm text-ink-muted">
          We&apos;ll review your seller application and email you once it&apos;s approved.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="mb-6 flex gap-2 text-sm">
        <button
          onClick={() => setMode("apply")}
          className={mode === "apply" ? "font-semibold text-brand" : "text-ink-muted"}
        >
          Become a Seller
        </button>
        <span className="text-ink-muted">/</span>
        <button
          onClick={() => setMode("login")}
          className={mode === "login" ? "font-semibold text-brand" : "text-ink-muted"}
        >
          Seller Sign In
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Store Name</label>
          <input required className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Email</label>
          <input type="email" required className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
        </div>
        {mode === "apply" ? (
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Mobile Number</label>
            <input type="tel" required className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          </div>
        ) : (
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Password</label>
            <input type="password" required className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand" />
          </div>
        )}
        <Button type="submit" className="w-full">
          {mode === "apply" ? "Submit Application" : "Sign In"}
        </Button>
      </form>
    </div>
  );
}
