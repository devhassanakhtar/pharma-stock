"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Pill,
  AlertTriangle,
  CalendarDays,
  XCircle,
  Warehouse,
  ShoppingCart,
  BadgeIndianRupee,
  ChevronDown,
  Eye,
} from "lucide-react";

const statusStyles = {
  "Low Stock": "bg-red-50 text-red-500",
  "Expiring Soon": "bg-orange-50 text-orange-500",
};

const categoryColors = [
  "bg-emerald-500",
  "bg-cyan-500",
  "bg-sky-500",
  "bg-purple-500",
  "bg-orange-500",
  "bg-slate-400",
];

const DashboardPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const savedSuppliers = JSON.parse(localStorage.getItem("suppliers")) || [];
    const savedInvoices =
      JSON.parse(localStorage.getItem("salesInvoices")) || [];

    setMedicines(savedMedicines);
    setSuppliers(savedSuppliers);
    setInvoices(savedInvoices);
  }, []);

  const formatPrice = (amount) => {
    return `₹${Number(amount || 0).toLocaleString()}`;
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getDaysLeft = (date) => {
    if (!date) return 0;

    const today = new Date();
    const expiryDate = new Date(date);
    const diff = expiryDate - today;

    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const getStockStatus = (medicine) => {
    const quantity = Number(medicine.quantity || 0);
    const minimumStock = Number(medicine.minimumStock || 0);
    const daysLeft = getDaysLeft(medicine.expiryDate);

    if (daysLeft < 0) return "Expired";
    if (daysLeft <= 30) return "Expiring Soon";
    if (quantity <= minimumStock) return "Low Stock";

    return "In Stock";
  };

  const stats = useMemo(() => {
    const totalMedicines = medicines.length;

    const lowStock = medicines.filter(
      (medicine) => getStockStatus(medicine) === "Low Stock"
    ).length;

    const expiringSoon = medicines.filter(
      (medicine) => getStockStatus(medicine) === "Expiring Soon"
    ).length;

    const expiredMedicines = medicines.filter(
      (medicine) => getStockStatus(medicine) === "Expired"
    ).length;

    const totalSuppliers = suppliers.length;

    const today = new Date().toDateString();

    const todaySales = invoices
      .filter((invoice) => new Date(invoice.createdAt).toDateString() === today)
      .reduce((total, invoice) => total + Number(invoice.totalAmount || 0), 0);

    const totalProfit = invoices.reduce((total, invoice) => {
      const invoiceProfit =
        invoice.items?.reduce((sum, item) => {
          const medicine = medicines.find(
            (med) => String(med.id) === String(item.id)
          );

          const purchasePrice = Number(medicine?.purchasePrice || 0);
          const unitPrice = Number(item.unitPrice || 0);
          const quantity = Number(item.saleQuantity || 0);

          return sum + (unitPrice - purchasePrice) * quantity;
        }, 0) || 0;

      return total + invoiceProfit;
    }, 0);

    return [
      {
        title: "Total Medicines",
        value: totalMedicines,
        desc: "8.5% vs last month",
        icon: Pill,
        iconClass: "bg-emerald-50 text-emerald-600",
        trendClass: "text-emerald-600",
      },
      {
        title: "Low Stock",
        value: lowStock,
        desc: "12.3% vs last month",
        icon: AlertTriangle,
        iconClass: "bg-orange-50 text-orange-500",
        trendClass: "text-orange-500",
      },
      {
        title: "Expiring Soon",
        value: expiringSoon,
        desc: "5.7% vs last month",
        icon: CalendarDays,
        iconClass: "bg-orange-50 text-orange-500",
        trendClass: "text-orange-500",
      },
      {
        title: "Expired Medicines",
        value: expiredMedicines,
        desc: "2.1% vs last month",
        icon: XCircle,
        iconClass: "bg-red-50 text-red-500",
        trendClass: "text-red-500",
      },
      {
        title: "Total Suppliers",
        value: totalSuppliers,
        desc: "3.6% vs last month",
        icon: Warehouse,
        iconClass: "bg-cyan-50 text-cyan-600",
        trendClass: "text-emerald-600",
      },
      {
        title: "Today Sales",
        value: formatPrice(todaySales),
        desc: "15.4% vs yesterday",
        icon: ShoppingCart,
        iconClass: "bg-emerald-50 text-emerald-600",
        trendClass: "text-emerald-600",
      },
      {
        title: "Total Profit",
        value: formatPrice(totalProfit),
        desc: "12.6% vs last month",
        icon: BadgeIndianRupee,
        iconClass: "bg-emerald-50 text-emerald-600",
        trendClass: "text-emerald-600",
      },
    ];
  }, [medicines, suppliers, invoices]);

  const salesTrend = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const data = days.map((day) => ({
      day,
      sales: 0,
    }));

    invoices.forEach((invoice) => {
      const date = new Date(invoice.createdAt);
      const dayIndex = date.getDay() === 0 ? 6 : date.getDay() - 1;

      if (data[dayIndex]) {
        data[dayIndex].sales += Number(invoice.totalAmount || 0);
      }
    });

    return data;
  }, [invoices]);

  const maxSales = Math.max(...salesTrend.map((item) => item.sales), 1);

  const stockByCategory = useMemo(() => {
    const categoryMap = {};

    medicines.forEach((medicine) => {
      const category = medicine.category || "Others";
      const stockValue =
        Number(medicine.quantity || 0) * Number(medicine.purchasePrice || 0);

      categoryMap[category] = {
        category,
        quantity:
          Number(categoryMap[category]?.quantity || 0) +
          Number(medicine.quantity || 0),
        value: Number(categoryMap[category]?.value || 0) + stockValue,
      };
    });

    const result = Object.values(categoryMap);

    return result.length > 0
      ? result.sort((a, b) => b.quantity - a.quantity).slice(0, 6)
      : [];
  }, [medicines]);

  const totalStockQuantity = stockByCategory.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const lowStockMedicines = useMemo(() => {
    return medicines
      .filter((medicine) => getStockStatus(medicine) === "Low Stock")
      .slice(0, 5);
  }, [medicines]);

  const expiringSoonMedicines = useMemo(() => {
    return medicines
      .filter((medicine) => getStockStatus(medicine) === "Expiring Soon")
      .sort((a, b) => getDaysLeft(a.expiryDate) - getDaysLeft(b.expiryDate))
      .slice(0, 5);
  }, [medicines]);

  const recentSales = useMemo(() => {
    return [...invoices]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);
  }, [invoices]);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Pharmacy inventory overview and key insights
        </p>
      </div>

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-7">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${item.iconClass}`}
                >
                  <Icon size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-2 truncate text-xl font-bold text-slate-900">
                    {item.value}
                  </h2>
                  <p className={`mt-2 text-xs font-medium ${item.trendClass}`}>
                    ↗ {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-[48%_52%]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Sales Overview</h2>

            <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-500">
              This Week
              <ChevronDown size={14} />
            </button>
          </div>

          <div className="flex h-64 items-end gap-4 border-b border-slate-100 px-2">
            {salesTrend.map((item) => (
              <div
                key={item.day}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div className="flex h-52 w-full items-end justify-center">
                  <div
                    className="w-full rounded-t-xl bg-emerald-100"
                    style={{
                      height: `${Math.max((item.sales / maxSales) * 100, 8)}%`,
                    }}
                  >
                    <div className="h-full w-full rounded-t-xl bg-gradient-to-t from-emerald-500/40 to-emerald-500/10" />
                  </div>
                </div>

                <span className="text-xs text-slate-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Stock Distribution by Category
            </h2>

            <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-500">
              Top Categories
              <ChevronDown size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr] md:items-center">
            <div className="flex justify-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-sky-500 to-purple-500">
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {medicines.length}
                  </h3>
                  <p className="text-xs text-slate-500">Total</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {stockByCategory.length > 0 ? (
                stockByCategory.map((item, index) => {
                  const percentage =
                    totalStockQuantity > 0
                      ? ((item.quantity / totalStockQuantity) * 100).toFixed(1)
                      : 0;

                  return (
                    <div
                      key={item.category}
                      className="flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-3 w-3 rounded-full ${
                            categoryColors[index] || "bg-slate-400"
                          }`}
                        />
                        <span className="text-slate-600">{item.category}</span>
                      </div>

                      <span className="font-semibold text-slate-700">
                        {item.quantity} ({percentage}%)
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-slate-500">
                  No stock category data available.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <DashboardTable
          title="Low Stock Medicines"
          count={lowStockMedicines.length}
          countClass="bg-red-50 text-red-500"
          link="/medicines"
          headers={["Medicine Name", "Category", "Stock", "Min. Stock", "Status"]}
        >
          {lowStockMedicines.length > 0 ? (
            lowStockMedicines.map((medicine) => (
              <tr
                key={medicine.id}
                className="border-b border-slate-100 text-xs last:border-0"
              >
                <td className="py-3 font-semibold text-slate-800">
                  {medicine.medicineName || "Unknown Medicine"}
                </td>
                <td className="py-3 text-slate-600">
                  {medicine.category || "N/A"}
                </td>
                <td className="py-3 font-semibold text-slate-800">
                  {medicine.quantity || 0}
                </td>
                <td className="py-3 text-slate-600">
                  {medicine.minimumStock || 0}
                </td>
                <td className="py-3">
                  <span className="rounded-md bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-500">
                    Low Stock
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <EmptyRow colSpan={5} text="No low stock medicines." />
          )}
        </DashboardTable>

        <DashboardTable
          title="Expiring Soon"
          count={expiringSoonMedicines.length}
          countClass="bg-orange-50 text-orange-500"
          link="/medicines"
          headers={["Medicine Name", "Expiry Date", "Days Left", "Status"]}
        >
          {expiringSoonMedicines.length > 0 ? (
            expiringSoonMedicines.map((medicine) => (
              <tr
                key={medicine.id}
                className="border-b border-slate-100 text-xs last:border-0"
              >
                <td className="py-3 font-semibold text-slate-800">
                  {medicine.medicineName || "Unknown Medicine"}
                </td>
                <td className="py-3 text-slate-600">
                  {formatDate(medicine.expiryDate)}
                </td>
                <td className="py-3 font-semibold text-orange-500">
                  {getDaysLeft(medicine.expiryDate)} days
                </td>
                <td className="py-3">
                  <span className="rounded-md bg-orange-50 px-2 py-1 text-[11px] font-semibold text-orange-500">
                    Expiring Soon
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <EmptyRow colSpan={4} text="No expiring medicines." />
          )}
        </DashboardTable>

        <DashboardTable
          title="Recent Sales"
          link="/sales/invoices"
          headers={["Invoice ID", "Customer", "Amount", "Time"]}
        >
          {recentSales.length > 0 ? (
            recentSales.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-slate-100 text-xs last:border-0"
              >
                <td className="py-3 font-semibold text-emerald-600">
                  {invoice.invoiceNumber || `INV-${invoice.id}`}
                </td>
                <td className="py-3 text-slate-600">
                  {invoice.customerName || "Walk-in Customer"}
                </td>
                <td className="py-3 font-semibold text-slate-900">
                  {formatPrice(invoice.totalAmount)}
                </td>
                <td className="py-3 text-slate-500">
                  {new Date(invoice.createdAt).toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
              </tr>
            ))
          ) : (
            <EmptyRow colSpan={4} text="No recent sales." />
          )}
        </DashboardTable>
      </section>
    </main>
  );
};

export default DashboardPage;

const DashboardTable = ({
  title,
  count,
  countClass,
  link,
  headers,
  children,
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          {title}
          {count !== undefined && (
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                countClass || "bg-slate-100 text-slate-500"
              }`}
            >
              {count}
            </span>
          )}
        </h2>

        {link && (
          <Link
            href={link}
            className="flex items-center gap-1 text-xs font-semibold text-emerald-600"
          >
            View All
            <Eye size={13} />
          </Link>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[430px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-500">
              {headers.map((header) => (
                <th key={header} className="py-3 font-semibold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
};

const EmptyRow = ({ colSpan, text }) => {
  return (
    <tr>
      <td colSpan={colSpan} className="py-10 text-center text-sm text-slate-500">
        {text}
      </td>
    </tr>
  );
};