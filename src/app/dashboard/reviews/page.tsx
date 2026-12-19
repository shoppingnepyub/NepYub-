import { Star } from "lucide-react";
import { products } from "@/lib/mock-data";

const myReviews = [
  { product: products[4], rating: 5, comment: "Boils water fast, great for the price." },
  { product: products[3], rating: 4, comment: "Comfortable, though sizing runs slightly small." },
];

export default function MyReviewsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">My Reviews</h1>
      <div className="mt-6 space-y-4">
        {myReviews.map((r) => (
          <div key={r.product.id} className="rounded-xl border border-black/5 p-4">
            <p className="text-sm font-semibold text-ink">{r.product.title}</p>
            <div className="mt-1 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} className={i < r.rating ? "fill-gold text-gold" : "text-ink-muted/30"} />
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-soft">{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
