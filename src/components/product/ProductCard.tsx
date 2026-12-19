import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPercent, formatNPR } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block overflow-hidden rounded-xl border border-black/5 bg-paper transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-paper-muted">
        <Image
          src={product.images[0].url}
          alt={product.images[0].alt}
          fill
          sizes="(max-width: 640px) 50vw, 220px"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        {discount && (
          <span className="price-tag-clip absolute left-0 top-3 bg-danger px-3 py-1 font-mono text-xs font-bold text-paper">
            -{discount}%
          </span>
        )}
      </div>
      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-sm text-ink-soft">{product.title}</p>
        <div className="flex items-center gap-1 text-xs text-ink-muted">
          <Star size={13} className="fill-gold text-gold" />
          <span>{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-base font-bold text-brand">{formatNPR(product.price)}</span>
          {product.originalPrice && (
            <span className="font-mono text-xs text-ink-muted line-through">
              {formatNPR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
