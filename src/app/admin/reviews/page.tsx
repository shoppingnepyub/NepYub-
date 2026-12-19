"use client";

import { useState } from "react";
import { Star, Check, Trash2 } from "lucide-react";

interface ModeratedReview {
  id: string;
  product: string;
  userName: string;
  rating: number;
  comment: string;
  status: "pending" | "approved";
}

const initialReviews: ModeratedReview[] = [
  { id: "r1", product: "AuraWave Headphones", userName: "Prakash S.", rating: 5, comment: "Great value.", status: "approved" },
  { id: "r2", product: "Pixel Lite 6", userName: "Sita M.", rating: 2, comment: "Battery drains fast, disappointed.", status: "pending" },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);

  function approve(id: string) {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r)));
  }
  function remove(id: string) {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Reviews</h1>
      <div className="mt-6 space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-xl border border-black/5 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-ink">{r.product}</p>
                <p className="text-xs text-ink-muted">by {r.userName}</p>
              </div>
              <span
                className={`text-xs font-medium ${r.status === "approved" ? "text-success" : "text-brand"}`}
              >
                {r.status}
              </span>
            </div>
            <div className="mt-1 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className={i < r.rating ? "fill-gold text-gold" : "text-ink-muted/30"} />
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-soft">{r.comment}</p>
            <div className="mt-3 flex gap-3">
              {r.status === "pending" && (
                <button onClick={() => approve(r.id)} className="flex items-center gap-1 text-xs text-success hover:underline">
                  <Check size={14} /> Approve
                </button>
              )}
              <button onClick={() => remove(r.id)} className="flex items-center gap-1 text-xs text-danger hover:underline">
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
