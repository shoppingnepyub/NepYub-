import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Star, Truck, ShieldCheck, Store } from "lucide-react";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/mock-data";
import { formatNPR, discountPercent } from "@/lib/utils";
import ImageGallery from "@/components/product/ImageGallery";
import ProductActions from "@/components/product/ProductActions";
import ProductReviews from "@/components/product/ProductReviews";
import ProductQA from "@/components/product/ProductQA";
import ProductRail from "@/components/home/ProductRail";
import { Badge } from "@/components/ui/Button";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.slug }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const product = getProductBySlug(params.id);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description.slice(0, 155),
    openGraph: { title: product.title, images: [product.images[0].url] },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductBySlug(params.id);
  if (!product) notFound();

  const discount = discountPercent(product.price, product.originalPrice);
  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ImageGallery images={product.images} />

        <div>
          <p className="text-sm text-ink-muted">{product.brand}</p>
          <h1 className="mt-1 font-display text-2xl font-700 text-ink">{product.title}</h1>

          <div className="mt-2 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-ink-soft">
              <Star size={16} className="fill-gold text-gold" />
              {product.rating} ({product.reviewCount} reviews)
            </span>
            {product.tags?.map((t) => (
              <Badge key={t}>{t.replace("-", " ")}</Badge>
            ))}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-bold text-brand">{formatNPR(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="font-mono text-lg text-ink-muted line-through">
                  {formatNPR(product.originalPrice)}
                </span>
                <span className="font-mono text-sm font-semibold text-danger">-{discount}%</span>
              </>
            )}
          </div>

          <div className="mt-6">
            <ProductActions product={product} />
          </div>

          <div className="mt-6 space-y-3 rounded-xl border border-black/5 p-4 text-sm">
            <div className="flex items-center gap-2 text-ink-soft">
              <Truck size={18} className="text-brand" />
              Estimated delivery in {product.deliveryEstimateDays} days
            </div>
            <div className="flex items-center gap-2 text-ink-soft">
              <ShieldCheck size={18} className="text-brand" />
              Secure payment via eSewa, Khalti, Fonepay, bank transfer or COD
            </div>
            <div className="flex items-center gap-2 text-ink-soft">
              <Store size={18} className="text-brand" />
              Sold by <span className="font-medium text-ink">{product.sellerName}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section>
            <h2 className="font-display text-lg font-700 text-ink">Description</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-soft">
              {product.description}
            </p>
          </section>

          {product.videoUrl && (
            <section>
              <h2 className="font-display text-lg font-700 text-ink">Product Video</h2>
              <video controls className="mt-2 w-full rounded-xl" src={product.videoUrl} />
            </section>
          )}

          <section>
            <h2 className="font-display text-lg font-700 text-ink">Specifications</h2>
            <dl className="mt-2 divide-y divide-black/5 rounded-xl border border-black/5">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="grid grid-cols-2 gap-4 px-4 py-2.5 text-sm">
                  <dt className="text-ink-muted">{key}</dt>
                  <dd className="text-ink-soft">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <ProductReviews rating={product.rating} reviewCount={product.reviewCount} />
          <ProductQA />
        </div>

        <aside className="rounded-xl border border-black/5 p-4">
          <h3 className="font-display text-base font-700 text-ink">Stock & Delivery</h3>
          <p className="mt-2 text-sm text-ink-soft">
            {product.stock > 0 ? `${product.stock} units available` : "Currently out of stock"}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Delivered in {product.deliveryEstimateDays} business days
          </p>
        </aside>
      </div>

      <ProductRail title="Similar Products" products={related} />
    </div>
  );
}
