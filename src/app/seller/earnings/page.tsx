import { DataTable, StatCard } from "@/components/admin/AdminTable";
import { Wallet, Clock, CheckCircle2 } from "lucide-react";
import { formatNPR } from "@/lib/utils";

const payouts = [
  { id: "p1", period: "June 2026", amount: 184500, status: "Paid" },
  { id: "p2", period: "May 2026", amount: 162300, status: "Paid" },
  { id: "p3", period: "July 2026 (in progress)", amount: 95200, status: "Pending" },
];

export default function SellerEarningsPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Earnings</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Available Balance" value={formatNPR(95200)} icon={Wallet} />
        <StatCard label="Pending Payout" value={formatNPR(95200)} icon={Clock} />
        <StatCard label="Total Paid Out" value={formatNPR(346800)} icon={CheckCircle2} />
      </div>
      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-700 text-ink">Payout History</h2>
        <DataTable
          columns={[
            { key: "period", label: "Period" },
            { key: "amount", label: "Amount", render: (r) => formatNPR(r.amount) },
            { key: "status", label: "Status" },
          ]}
          rows={payouts}
        />
      </div>
    </div>
  );
}
