import { Heart } from "lucide-react";
import { products } from "@/lib/mock-data";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  // Sample: shows a subset of products. Replace with a Firestore lookup of
  // /users/{uid}.wishlist product ids once auth is wired up.
  const wishlisted = products.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex items-center gap-2">
        <Heart size={22} className="text-brand" />
        <h1 className="font-display text-2xl font-700 text-ink">My Wishlist</h1>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {wishlisted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
