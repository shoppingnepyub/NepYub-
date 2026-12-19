import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
}) {
  return (
    <div className="rounded-xl border border-black/5 p-4">
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand">
          <Icon size={18} />
        </span>
        {trend && <span className="text-xs font-medium text-success">{trend}</span>}
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs text-ink-muted">{label}</p>
    </div>
  );
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
}: {
  columns: { key: string; label: string; render?: (row: T) => React.ReactNode }[];
  rows: T[];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-black/5">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-paper-muted text-xs uppercase text-ink-muted">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 font-medium">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-black/5">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-paper-muted/50">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-ink-soft">
                  {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
