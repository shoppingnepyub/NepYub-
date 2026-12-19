"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products, categories } from "@/lib/mock-data";
import ProductCard from "@/components/product/ProductCard";
import { formatNPR } from "@/lib/utils";

type SortOption = "relevance" | "price-asc" | "price-desc" | "rating";

export default function SearchPage() {
  const params = useSearchParams();
  const initialCategory = params.get("category") ?? "";
  const initialQuery = params.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("relevance");

  const results = useMemo(() => {
    let list = products.filter((p) => {
      const matchesQuery = query
        ? p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
        : true;
      const matchesCategory = category ? p.category === category : true;
      const matchesPrice = p.price <= maxPrice;
      const matchesRating = p.rating >= minRating;
      const matchesStock = inStockOnly ? p.stock > 0 : true;
      return matchesQuery && matchesCategory && matchesPrice && matchesRating && matchesStock;
    });

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [query, category, maxPrice, minRating, inStockOnly, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products"
        className="w-full max-w-md rounded-full border border-black/10 px-4 py-2.5 text-sm outline-none focus:border-brand"
      />

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
        <aside className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-ink">Category</h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 w-full rounded-lg border border-black/10 px-3 py-2 text-sm"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug === "mobile-phones" ? "mobiles" : c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">
              Max Price: {formatNPR(maxPrice)}
            </h3>
            <input
              type="range"
              min={500}
              max={100000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">Minimum Rating</h3>
            <div className="mt-2 flex gap-2">
              {[0, 3, 4, 4.5].map((r) => (
                <button
                  key={r}
                  onClick={() => setMinRating(r)}
                  className={`rounded-full border px-2.5 py-1 text-xs ${
                    minRating === r ? "border-brand bg-brand-50 text-brand" : "border-black/10 text-ink-soft"
                  }`}
                >
                  {r === 0 ? "Any" : `${r}+`}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-brand"
            />
            In stock only
          </label>
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-ink-muted">{results.length} results</p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-lg border border-black/10 px-3 py-1.5 text-sm"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          {results.length === 0 ? (
            <p className="py-16 text-center text-sm text-ink-muted">
              No products match your filters. Try widening your search.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
