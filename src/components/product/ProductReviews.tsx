import { Star } from "lucide-react";
import type { ProductReview } from "@/lib/types";

const sampleReviews: ProductReview[] = [
  {
    id: "r1",
    userName: "Prakash S.",
    rating: 5,
    comment: "Great value for the price, delivered to Lalitpur in 2 days.",
    createdAt: "2026-06-02",
  },
  {
    id: "r2",
    userName: "Manisha G.",
    rating: 4,
    comment: "Good quality, packaging could be sturdier.",
    createdAt: "2026-05-20",
  },
];

export default function ProductReviews({
  rating,
  reviewCount,
  reviews = sampleReviews,
}: {
  rating: number;
  reviewCount: number;
  reviews?: ProductReview[];
}) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <h2 className="font-display text-lg font-700 text-ink">Ratings & Reviews</h2>
        <div className="flex items-center gap-1 text-sm text-ink-soft">
          <Star size={16} className="fill-gold text-gold" />
          <span className="font-semibold">{rating}</span>
          <span className="text-ink-muted">({reviewCount} reviews)</span>
        </div>
      </div>
      <div className="mt-4 space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="rounded-xl border border-black/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">{r.userName}</span>
              <span className="text-xs text-ink-muted">{r.createdAt}</span>
            </div>
            <div className="mt-1 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className={i < r.rating ? "fill-gold text-gold" : "text-ink-muted/30"}
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-soft">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
