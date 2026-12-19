import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="bg-gradient-to-br from-brand to-brand-dark">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
        <div className="animate-slide-up text-paper">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/80">
            Nepal&apos;s Marketplace
          </p>
          <h1 className="mt-3 font-display text-3xl font-800 leading-tight sm:text-4xl md:text-5xl">
            Everything you need,
            <br />
            delivered across Nepal.
          </h1>
          <p className="mt-4 max-w-md text-paper/90">
            From mobiles to groceries — shop thousands of products with Cash on Delivery,
            eSewa, Khalti and Fonepay.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/search"
              className="rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-ink-soft"
            >
              Start Shopping
            </Link>
            <Link
              href="/search?tag=flash-sale"
              className="rounded-full border border-paper/60 px-6 py-3 font-semibold text-paper transition hover:bg-paper/10"
            >
              Today&apos;s Deals
            </Link>
          </div>
        </div>
        <div className="relative hidden aspect-[4/3] rounded-2xl bg-paper/10 md:block" aria-hidden>
          <div className="absolute inset-6 rounded-xl border border-dashed border-paper/40" />
        </div>
      </div>
    </section>
  );
}
