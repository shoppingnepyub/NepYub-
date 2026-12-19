export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-2xl font-700 text-ink">About NepYub Shopping</h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        NepYub Shopping connects buyers across all seven provinces of Nepal with local and
        national sellers — from electronics and mobiles to groceries and fashion. We built
        NepYub around the payment methods people already trust: eSewa, Khalti, Fonepay, bank
        transfer, and Cash on Delivery.
      </p>
      <h2 id="careers" className="mt-8 font-display text-lg font-700 text-ink">Careers</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        We&apos;re a small, growing team based in Kathmandu. Open roles will be listed here —
        check back soon or write to us via the Contact page.
      </p>
    </div>
  );
}
