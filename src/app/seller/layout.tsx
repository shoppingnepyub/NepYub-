import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag, Wallet, User } from "lucide-react";

const links = [
  { href: "/seller", label: "Dashboard", icon: LayoutDashboard },
  { href: "/seller/products", label: "My Products", icon: Package },
  { href: "/seller/orders", label: "Orders", icon: ShoppingBag },
  { href: "/seller/earnings", label: "Earnings", icon: Wallet },
  { href: "/seller/profile", label: "Store Profile", icon: User },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  // NOTE: like the admin layout, add a server-side check that the signed-in
  // user's Firestore profile has role === "seller" and seller.approved ===
  // true before granting access, mirrored in firestore.rules.
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-7xl gap-8 px-4 py-8">
      <aside className="w-56 shrink-0">
        <div className="mb-4 font-display text-lg font-700 text-ink">Seller Panel</div>
        <nav className="space-y-1">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-paper-muted"
              >
                <Icon size={16} />
                {l.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}
