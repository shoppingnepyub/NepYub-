import { DataTable, StatCard } from "@/components/admin/AdminTable";
import { TrendingUp, Package, RotateCcw } from "lucide-react";
import { formatNPR } from "@/lib/utils";

const monthlySales = [
  { id: "m1", month: "March 2026", revenue: 980000, orders: 289 },
  { id: "m2", month: "April 2026", revenue: 1120000, orders: 312 },
  { id: "m3", month: "May 2026", revenue: 1057000, orders: 298 },
  { id: "m4", month: "June 2026", revenue: 1284000, orders: 342 },
];

export default function AdminReportsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Reports</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Avg. Order Value" value={formatNPR(3754)} icon={TrendingUp} />
        <StatCard label="Top Category" value="Electronics" icon={Package} />
        <StatCard label="Return Rate" value="2.1%" icon={RotateCcw} />
      </div>
      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-700 text-ink">Sales Report</h2>
        <DataTable
          columns={[
            { key: "month", label: "Month" },
            { key: "revenue", label: "Revenue", render: (r) => formatNPR(r.revenue) },
            { key: "orders", label: "Orders" },
          ]}
          rows={monthlySales}
        />
      </div>
    </div>
  );
}
