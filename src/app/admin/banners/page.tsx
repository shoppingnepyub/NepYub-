import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";

const banners = [
  { id: "b1", title: "Dashain Mega Sale", placement: "Homepage Hero", active: true },
  { id: "b2", title: "Electronics Flash Sale", placement: "Category Top", active: true },
  { id: "b3", title: "New Arrivals — Fashion", placement: "Homepage Secondary", active: false },
];

export default function AdminBannersPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-700 text-ink">Banners</h1>
        <Button className="flex items-center gap-1.5">
          <Plus size={16} /> Upload Banner
        </Button>
      </div>
      <div className="mt-6 space-y-3">
        {banners.map((b) => (
          <div key={b.id} className="flex items-center justify-between rounded-xl border border-black/5 p-4">
            <div>
              <p className="text-sm font-medium text-ink">{b.title}</p>
              <p className="text-xs text-ink-muted">{b.placement}</p>
            </div>
            <span className={`text-xs font-medium ${b.active ? "text-success" : "text-ink-muted"}`}>
              {b.active ? "Live" : "Inactive"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
