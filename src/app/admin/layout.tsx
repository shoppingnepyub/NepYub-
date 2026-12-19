import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingBag,
  Users,
  Ticket,
  Image as ImageIcon,
  Star,
  Bell,
  BarChart3,
  Settings,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/coupons", label: "Coupons", icon: Ticket },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // NOTE: this layout does not yet enforce access control. Before deploying,
  // wrap this in a server-side check that the signed-in user's Firestore
  // profile has role === "admin" (see README.md > Admin panel security),
  // and mirror the same check in firestore.rules so the UI guard can't be
  // bypassed by calling Firestore directly.
  return (
    <div className="mx-auto flex min-h-[80vh] max-w-7xl gap-8 px-4 py-8">
      <aside className="w-56 shrink-0">
        <div className="mb-4 font-display text-lg font-700 text-ink">Admin Panel</div>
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
