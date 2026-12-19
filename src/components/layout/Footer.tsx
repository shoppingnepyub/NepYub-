import Link from "next/link";

const columns = [
  {
    title: "NepYub",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
      { label: "Help Center", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Return Policy", href: "/return-policy" },
    ],
  },
  {
    title: "Sell",
    links: [
      { label: "Become a Seller", href: "/seller/login" },
      { label: "Seller Dashboard", href: "/seller" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-ink text-paper/80">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="font-display text-lg font-800 text-paper">NepYub Shopping</div>
          <p className="mt-2 text-sm text-paper/60">
            Nepal&apos;s marketplace for everyday shopping — electronics to groceries, delivered nationwide.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <div className="text-sm font-semibold text-paper">{col.title}</div>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-paper/60 hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-paper/50">
        © {new Date().getFullYear()} NepYub Shopping. All rights reserved.
      </div>
    </footer>
  );
}
