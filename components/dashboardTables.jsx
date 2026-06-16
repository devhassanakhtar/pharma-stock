import { Pill, CalendarDays, UserRound } from "lucide-react";

const lowStockMedicines = [
  {
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    stock: 12,
    minStock: 30,
    icon: "💊",
  },
  {
    name: "Paracetamol 650mg",
    category: "Pain Relief",
    stock: 8,
    minStock: 20,
    icon: "💉",
  },
  {
    name: "Cetirizine 10mg",
    category: "Allergy",
    stock: 15,
    minStock: 25,
    icon: "🧴",
  },
  {
    name: "Omeprazole 20mg",
    category: "Gastric Care",
    stock: 18,
    minStock: 30,
    icon: "🧪",
  },
  {
    name: "Azithromycin 250mg",
    category: "Antibiotics",
    stock: 9,
    minStock: 20,
    icon: "💊",
  },
];

const expiringSoon = [
  {
    name: "Augmentin 625mg",
    expiryDate: "25 May 2025",
    daysLeft: "8 days",
    icon: "🧴",
  },
  {
    name: "Calcium Tablet",
    expiryDate: "28 May 2025",
    daysLeft: "11 days",
    icon: "💊",
  },
  {
    name: "Vitamin D3 60K",
    expiryDate: "02 Jun 2025",
    daysLeft: "16 days",
    icon: "💊",
  },
  {
    name: "Zincovit Tablet",
    expiryDate: "05 Jun 2025",
    daysLeft: "19 days",
    icon: "🧪",
  },
  {
    name: "Pantoprazole 40mg",
    expiryDate: "12 Jun 2025",
    daysLeft: "26 days",
    icon: "💊",
  },
];

const recentSales = [
  {
    invoice: "INV-2025-0587",
    customer: "Walk-in Customer",
    amount: "₹1,250",
    time: "10:45 AM",
  },
  {
    invoice: "INV-2025-0586",
    customer: "Rahul Sharma",
    amount: "₹780",
    time: "10:20 AM",
  },
  {
    invoice: "INV-2025-0585",
    customer: "Priya Verma",
    amount: "₹2,340",
    time: "09:55 AM",
  },
  {
    invoice: "INV-2025-0584",
    customer: "Walk-in Customer",
    amount: "₹460",
    time: "09:30 AM",
  },
  {
    invoice: "INV-2025-0583",
    customer: "Amit Kumar",
    amount: "₹1,890",
    time: "09:10 AM",
  },
];

const DashboardTables = () => {
  return (
    <section className="grid grid-cols-1 gap-5 px-6 pb-6 xl:grid-cols-3">
      {/* Low Stock Medicines */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">
              Low Stock Medicines
            </h2>

            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-500">
              42
            </span>
          </div>

          <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                <th className="pb-3">Medicine Name</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Stock</th>
                <th className="pb-3">Min. Stock</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {lowStockMedicines.map((medicine) => (
                <tr
                  key={medicine.name}
                  className="border-b border-slate-50 text-xs last:border-0"
                >
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-50 text-sm">
                        {medicine.icon}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {medicine.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 text-slate-500">{medicine.category}</td>
                  <td className="py-3 font-semibold text-slate-700">
                    {medicine.stock}
                  </td>
                  <td className="py-3 text-slate-500">{medicine.minStock}</td>

                  <td className="py-3">
                    <span className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-500">
                      Low Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expiring Soon */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">Expiring Soon</h2>

            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-500">
              28
            </span>
          </div>

          <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                <th className="pb-3">Medicine Name</th>
                <th className="pb-3">Expiry Date</th>
                <th className="pb-3">Days Left</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {expiringSoon.map((medicine) => (
                <tr
                  key={medicine.name}
                  className="border-b border-slate-50 text-xs last:border-0"
                >
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-50 text-sm">
                        {medicine.icon}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {medicine.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 text-slate-500">
                    {medicine.expiryDate}
                  </td>
                  <td className="py-3 font-semibold text-slate-700">
                    {medicine.daysLeft}
                  </td>

                  <td className="py-3">
                    <span className="rounded-md bg-orange-50 px-2 py-1 text-[10px] font-semibold text-orange-500">
                      Expiring Soon
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Sales */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Recent Sales</h2>

          <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                <th className="pb-3">Invoice ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Time</th>
              </tr>
            </thead>

            <tbody>
              {recentSales.map((sale, index) => (
                <tr
                  key={sale.invoice}
                  className="border-b border-slate-50 text-xs last:border-0"
                >
                  <td className="py-3 font-semibold text-emerald-600">
                    {sale.invoice}
                  </td>

                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                          index === 4
                            ? "bg-orange-50 text-orange-500"
                            : "bg-cyan-50 text-cyan-600"
                        }`}
                      >
                        <UserRound size={14} />
                      </span>

                      <span className="font-medium text-slate-700">
                        {sale.customer}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 font-semibold text-slate-800">
                    {sale.amount}
                  </td>
                  <td className="py-3 text-slate-500">{sale.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default DashboardTables;