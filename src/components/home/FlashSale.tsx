"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";
import type { Product } from "@/lib/types";
import ProductCard from "@/components/product/ProductCard";

function useCountdown(target?: string) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!target) return;
    const end = new Date(target).getTime();
    const tick = () => setRemaining(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const hours = String(Math.floor(remaining / 3_600_000)).padStart(2, "0");
  const minutes = String(Math.floor((remaining % 3_600_000) / 60_000)).padStart(2, "0");
  const seconds = String(Math.floor((remaining % 60_000) / 1000)).padStart(2, "0");
  return { hours, minutes, seconds };
}

export default function FlashSale({ products }: { products: Product[] }) {
  const earliestEnd = products
    .map((p) => p.flashSaleEndsAt)
    .filter(Boolean)
    .sort()[0];
  const { hours, minutes, seconds } = useCountdown(earliestEnd);

  if (products.length === 0) return null;

  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-paper">
            <Zap size={22} className="fill-brand text-brand" />
            <h2 className="font-display text-xl font-700">Flash Sale</h2>
          </div>
          {earliestEnd && (
            <div className="flex items-center gap-1 font-mono text-sm text-paper">
              <span>Ends in</span>
              {[hours, minutes, seconds].map((unit, i) => (
                <span key={i} className="rounded bg-brand px-2 py-1 font-bold">
                  {unit}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
