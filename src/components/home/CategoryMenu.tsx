import Link from "next/link";
import * as Icons from "lucide-react";
import { categories } from "@/lib/mock-data";

export default function CategoryMenu() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <h2 className="mb-4 font-display text-xl font-700 text-ink">Shop by Category</h2>
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 md:grid-cols-8">
        {categories.map((c) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[c.icon] ?? Icons.Package;
          return (
            <Link
              key={c.id}
              href={`/search?category=${c.slug}`}
              className="group flex flex-col items-center gap-2 rounded-xl p-3 text-center transition hover:bg-brand-50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper-muted text-ink-soft group-hover:bg-brand group-hover:text-paper">
                <Icon size={22} />
              </span>
              <span className="text-xs text-ink-soft">{c.name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
