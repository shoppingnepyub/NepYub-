import { Plus } from "lucide-react";
import * as Icons from "lucide-react";
import { categories } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";

export default function AdminCategoriesPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-700 text-ink">Categories</h1>
        <Button className="flex items-center gap-1.5">
          <Plus size={16} /> Add Category
        </Button>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {categories.map((c) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[c.icon] ?? Icons.Package;
          return (
            <div key={c.id} className="flex items-center gap-3 rounded-xl border border-black/5 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Icon size={18} />
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{c.name}</p>
                <p className="text-xs text-ink-muted">/{c.slug}</p>
              </div>
              <button className="text-xs text-brand hover:underline">Edit</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
