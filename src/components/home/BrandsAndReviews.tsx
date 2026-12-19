import { Star } from "lucide-react";

const brands = ["AuraWave", "Pixel Lite", "SwiftBook", "TrailPeak", "BrewMate", "GlowDerm"];

export function PopularBrands() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-4 font-display text-xl font-700 text-ink">Popular Brands</h2>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
        {brands.map((b) => (
          <div
            key={b}
            className="flex items-center justify-center rounded-xl border border-black/5 bg-paper-muted py-6 text-sm font-semibold text-ink-soft"
          >
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Sujata R.",
    city: "Kathmandu",
    rating: 5,
    text: "Ordered a kettle and it arrived in two days, well packed. Cash on delivery was smooth.",
  },
  {
    name: "Bikash T.",
    city: "Pokhara",
    rating: 4,
    text: "Good prices on electronics compared to local shops. Tracking updates were accurate.",
  },
  {
    name: "Anisha K.",
    city: "Biratnagar",
    rating: 5,
    text: "Paid with eSewa, checkout was quick. The trail shoes fit exactly as described.",
  },
];

export function CustomerReviewsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-4 font-display text-xl font-700 text-ink">What Customers Say</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-xl border border-black/5 p-4">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < t.rating ? "fill-gold text-gold" : "text-ink-muted/30"}
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-ink-soft">&ldquo;{t.text}&rdquo;</p>
            <p className="mt-3 text-xs font-semibold text-ink">
              {t.name} <span className="font-normal text-ink-muted">· {t.city}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
