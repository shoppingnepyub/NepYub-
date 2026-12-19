import { Bell, Truck, Tag } from "lucide-react";

const notifications = [
  { id: "n1", icon: Truck, text: "Your order NY-100234 has shipped.", time: "2h ago" },
  { id: "n2", icon: Tag, text: "Flash Sale starts in 6 hours — check today's deals.", time: "5h ago" },
  { id: "n3", icon: Bell, text: "Your review for BrewMate Kettle was published.", time: "1d ago" },
];

export default function NotificationsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Notifications</h1>
      <div className="mt-6 space-y-2">
        {notifications.map((n) => {
          const Icon = n.icon;
          return (
            <div key={n.id} className="flex items-center gap-3 rounded-xl border border-black/5 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Icon size={16} />
              </span>
              <p className="flex-1 text-sm text-ink-soft">{n.text}</p>
              <span className="text-xs text-ink-muted">{n.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
