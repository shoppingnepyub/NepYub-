import { DollarSign, Package, ShoppingBag, Star } from "lucide-react";
import { StatCard } from "@/components/admin/AdminTable";
import { formatNPR } from "@/lib/utils";

export default function SellerDashboardPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Welcome back, TechBazaar NP</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="This Month's Earnings" value={formatNPR(184500)} icon={DollarSign} trend="+9.2%" />
        <StatCard label="Active Listings" value="46" icon={Package} />
        <StatCard label="Pending Orders" value="7" icon={ShoppingBag} />
        <StatCard label="Store Rating" value="4.6" icon={Star} />
      </div>
    </div>
  );
}
