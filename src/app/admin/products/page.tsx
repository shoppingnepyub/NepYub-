import { Plus } from "lucide-react";
import { products } from "@/lib/mock-data";
import { DataTable } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/Button";
import { formatNPR } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-700 text-ink">Products</h1>
        <Button className="flex items-center gap-1.5">
          <Plus size={16} /> Add Product
        </Button>
      </div>
      <div className="mt-6">
        <DataTable
          columns={[
            { key: "title", label: "Product" },
            { key: "category", label: "Category" },
            { key: "price", label: "Price", render: (r) => formatNPR(r.price) },
            { key: "stock", label: "Stock" },
            { key: "sellerName", label: "Seller" },
            {
              key: "actions",
              label: "Actions",
              render: () => (
                <div className="flex gap-2">
                  <button className="text-brand hover:underline">Edit</button>
                  <button className="text-danger hover:underline">Delete</button>
                </div>
              ),
            },
          ]}
          rows={products}
        />
      </div>
    </div>
  );
}
