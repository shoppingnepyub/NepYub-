import { DataTable } from "@/components/admin/AdminTable";

const customers = [
  { id: "u1", fullName: "Sujata Rai", email: "sujata@example.com", orders: 4, joined: "2026-02-14" },
  { id: "u2", fullName: "Bikash Thapa", email: "bikash@example.com", orders: 1, joined: "2026-04-02" },
  { id: "u3", fullName: "Anisha Karki", email: "anisha@example.com", orders: 7, joined: "2025-11-19" },
];

export default function AdminCustomersPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-700 text-ink">Customers</h1>
      <div className="mt-6">
        <DataTable
          columns={[
            { key: "fullName", label: "Name" },
            { key: "email", label: "Email" },
            { key: "orders", label: "Orders" },
            { key: "joined", label: "Joined" },
            {
              key: "actions",
              label: "Actions",
              render: () => <button className="text-danger hover:underline">Suspend</button>,
            },
          ]}
          rows={customers}
        />
      </div>
    </div>
  );
}
