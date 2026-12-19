import { DollarSign, ShoppingBag, Users, Package } from "lucide-react";
import { StatCard, DataTable } from "@/components/admin/AdminTable";
import { formatNPR } from "@/lib/utils";
import OrderStatusPill from "@/components/ui/OrderStatusPill";
import type { OrderStatus } from "@/lib/types";

const recentOrders = [
  { id: "NY-100234", customer: "Sujata R.", total: 6499, status: "shipped" as OrderStatus },
  { id: "NY-100233", customer: "Bikash T.", total: 34999, status: "pending" as OrderStatus },
  { id: "NY-100232", customer: "Anisha K.", total: 3299, status: "delivered" as OrderStatus },
  { id: "NY-100231", customer: "Rajesh P.", total: 1899, status: "confirmed" as OrderStatus },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Dashboard</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Revenue (This Month)" value={formatNPR(1284000)} icon={DollarSign} trend="+12.4%" />
        <StatCard label="Orders (This Month)" value="342" icon={ShoppingBag} trend="+5.1%" />
        <StatCard label="New Customers" value="128" icon={Users} trend="+8.9%" />
        <StatCard label="Products Listed" value="1,204" icon={Package} />
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-700 text-ink">Recent Orders</h2>
        <DataTable
          columns={[
            { key: "id", label: "Order ID" },
            { key: "customer", label: "Customer" },
            { key: "total", label: "Total", render: (r) => formatNPR(r.total) },
            { key: "status", label: "Status", render: (r) => <OrderStatusPill status={r.status} /> },
          ]}
          rows={recentOrders}
        />
      </div>
    </div>
  );
}
