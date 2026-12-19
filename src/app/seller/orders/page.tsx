import { DataTable } from "@/components/admin/AdminTable";
import OrderStatusPill from "@/components/ui/OrderStatusPill";
import { formatNPR } from "@/lib/utils";
import type { OrderStatus } from "@/lib/types";

const myOrders = [
  { id: "NY-100234", product: "AuraWave Headphones", total: 6499, status: "shipped" as OrderStatus },
  { id: "NY-100210", product: "SwiftBook Air 14\"", total: 89999, status: "confirmed" as OrderStatus },
];

export default function SellerOrdersPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Orders</h1>
      <div className="mt-6">
        <DataTable
          columns={[
            { key: "id", label: "Order ID" },
            { key: "product", label: "Product" },
            { key: "total", label: "Total", render: (r) => formatNPR(r.total) },
            { key: "status", label: "Status", render: (r) => <OrderStatusPill status={r.status} /> },
          ]}
          rows={myOrders}
        />
      </div>
    </div>
  );
}
