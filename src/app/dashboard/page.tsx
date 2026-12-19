import { Package, Heart, MapPin, Star } from "lucide-react";

const stats = [
  { label: "Active Orders", value: 2, icon: Package },
  { label: "Wishlist Items", value: 5, icon: Heart },
  { label: "Saved Addresses", value: 2, icon: MapPin },
  { label: "Reviews Written", value: 3, icon: Star },
];

export default function DashboardOverview() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">My Account</h1>
      <p className="mt-1 text-sm text-ink-muted">Welcome back — here&apos;s a quick overview.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-black/5 p-4">
              <Icon size={20} className="text-brand" />
              <p className="mt-2 text-2xl font-bold text-ink">{s.value}</p>
              <p className="text-xs text-ink-muted">{s.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
