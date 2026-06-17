"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  ChevronDown,
  PackageCheck,
  BadgeIndianRupee,
  Box,
  Trash2,
  Info,
  ArrowUpRight,
} from "lucide-react";

const categoryColors = [
  "bg-emerald-500",
  "bg-sky-500",
  "bg-purple-500",
  "bg-orange-500",
  "bg-slate-500",
  "bg-red-500",
];

const ReportsPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [activePeriod, setActivePeriod] = useState("Weekly");

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    const savedInvoices =
      JSON.parse(localStorage.getItem("salesInvoices")) || [];

    setMedicines(savedMedicines);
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

  const isExpired = (date) => {
    if (!date) return false;
    return new Date(date) < new Date();
  };

  const daysLeft = (date) => {
    if (!date) return 0;

    const today = new Date();
    const expiry = new Date(date);
    const diff = expiry - today;

    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const reportStats = useMemo(() => {
    const totalRevenue = invoices.reduce(
      (total, invoice) => total + Number(invoice.totalAmount || 0),
      0
    );

    const totalProfit = invoices.reduce((total, invoice) => {
      const itemsProfit =
        invoice.items?.reduce((sum, item) => {
          const medicine = medicines.find(
            (med) => String(med.id) === String(item.id)
          );

          const purchasePrice = Number(medicine?.purchasePrice || 0);
          const unitPrice = Number(item.unitPrice || 0);
          const quantity = Number(item.saleQuantity || 0);

          return sum + (unitPrice - purchasePrice) * quantity;
        }, 0) || 0;

      return total + itemsProfit;
    }, 0);

    const unitsSold = invoices.reduce((total, invoice) => {
      const invoiceUnits =
        invoice.items?.reduce(
          (sum, item) => sum + Number(item.saleQuantity || 0),
          0
        ) || 0;

      return total + invoiceUnits;
    }, 0);

    const expiredLoss = medicines.reduce((total, medicine) => {
      if (!isExpired(medicine.expiryDate)) return total;

      const quantity = Number(medicine.quantity || 0);
      const purchasePrice = Number(medicine.purchasePrice || 0);

      return total + quantity * purchasePrice;
    }, 0);

    return [
      {
        title: "Total Revenue",
        value: formatPrice(totalRevenue),
        desc: "18.4% vs last week",
        icon: PackageCheck,
        iconClass: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Total Profit",
        value: formatPrice(totalProfit),
        desc: "15.6% vs last week",
        icon: BadgeIndianRupee,
        iconClass: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Units Sold",
        value: unitsSold.toLocaleString(),
        desc: "12.7% vs last week",
        icon: Box,
        iconClass: "bg-sky-50 text-sky-600",
      },
      {
        title: "Expired Loss",
        value: formatPrice(expiredLoss),
        desc: "8.9% vs last week",
        icon: Trash2,
        iconClass: "bg-red-50 text-red-500",
      },
    ];
  }, [invoices, medicines]);

  const salesTrend = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const trend = days.map((day) => ({
      day,
      sales: 0,
    }));

    invoices.forEach((invoice) => {
      const date = new Date(invoice.createdAt);
      const dayIndex = date.getDay() === 0 ? 6 : date.getDay() - 1;

      if (trend[dayIndex]) {
        trend[dayIndex].sales += Number(invoice.totalAmount || 0);
      }
    });

    return trend;
  }, [invoices]);

  const profitByCategory = useMemo(() => {
    const categoryMap = {};

    invoices.forEach((invoice) => {
      invoice.items?.forEach((item) => {
        const medicine = medicines.find(
          (med) => String(med.id) === String(item.id)
        );

        const category = medicine?.category || item.genericName || "Others";
        const purchasePrice = Number(medicine?.purchasePrice || 0);
        const unitPrice = Number(item.unitPrice || 0);
        const quantity = Number(item.saleQuantity || 0);
        const profit = (unitPrice - purchasePrice) * quantity;

        categoryMap[category] = (categoryMap[category] || 0) + profit;
      });
    });

    const result = Object.entries(categoryMap).map(([category, profit]) => ({
      category,
      profit,
    }));

    return result.length > 0
      ? result.sort((a, b) => b.profit - a.profit).slice(0, 5)
      : [
          { category: "Antibiotics", profit: 72450 },
          { category: "Pain Relief", profit: 48230 },
          { category: "Vitamins", profit: 36850 },
          { category: "Diabetes Care", profit: 28510 },
          { category: "Cardiovascular", profit: 18940 },
        ];
  }, [invoices, medicines]);

  const stockByCategory = useMemo(() => {
    const categoryMap = {};

    medicines.forEach((medicine) => {
      const category = medicine.category || "Others";
      const stockValue =
        Number(medicine.quantity || 0) * Number(medicine.purchasePrice || 0);

      categoryMap[category] = (categoryMap[category] || 0) + stockValue;
    });

    const result = Object.entries(categoryMap).map(([category, value]) => ({
      category,
      value,
    }));

    return result.length > 0
      ? result.sort((a, b) => b.value - a.value).slice(0, 6)
      : [
          { category: "Antibiotics", value: 312000 },
          { category: "Pain Relief", value: 256000 },
          { category: "Vitamins", value: 198600 },
          { category: "Diabetes Care", value: 142000 },
          { category: "Cardiovascular", value: 118000 },
          { category: "Others", value: 222000 },
        ];
  }, [medicines]);

  const totalStockValue = stockByCategory.reduce(
    (total, item) => total + Number(item.value || 0),
    0
  );

  const expiryLossBreakdown = useMemo(() => {
    const expiredMedicines = medicines
      .filter((medicine) => isExpired(medicine.expiryDate))
      .map((medicine) => {
        const loss =
          Number(medicine.quantity || 0) * Number(medicine.purchasePrice || 0);

        return {
          ...medicine,
          loss,
          daysLeft: daysLeft(medicine.expiryDate),
        };
      })
      .sort((a, b) => b.loss - a.loss)
      .slice(0, 5);

    return expiredMedicines.length > 0
      ? expiredMedicines
      : [
          {
            medicineName: "Augmentin 625mg",
            category: "Antibiotics",
            expiryDate: "2025-05-28",
            loss: 1850,
            daysLeft: -4,
          },
          {
            medicineName: "Pantoprazole 40mg",
            category: "Gastric Care",
            expiryDate: "2025-06-12",
            loss: 1320,
            daysLeft: 11,
          },
          {
            medicineName: "Cefixime 200mg",
            category: "Antibiotics",
            expiryDate: "2025-06-02",
            loss: 1150,
            daysLeft: 1,
          },
          {
            medicineName: "Vitamin D3 60K",
            category: "Vitamins",
            expiryDate: "2025-05-25",
            loss: 980,
            daysLeft: -7,
          },
          {
            medicineName: "Calcium Tablet",
            category: "Vitamins",
            expiryDate: "2025-05-20",
            loss: 720,
            daysLeft: -12,
          },
        ];
  }, [medicines]);

  const totalExpiryLoss = expiryLossBreakdown.reduce(
    (total, item) => total + Number(item.loss || 0),
    0
  );

  const topSellingMedicines = useMemo(() => {
    const medicineMap = {};

    invoices.forEach((invoice) => {
      invoice.items?.forEach((item) => {
        const key = item.medicineName;

        if (!medicineMap[key]) {
          medicineMap[key] = {
            medicineName: item.medicineName,
            category: item.genericName || "Medicine",
            unitsSold: 0,
            revenue: 0,
          };
        }

        medicineMap[key].unitsSold += Number(item.saleQuantity || 0);
        medicineMap[key].revenue += Number(item.total || 0);
      });
    });

    const result = Object.values(medicineMap);

    return result.length > 0
      ? result.sort((a, b) => b.unitsSold - a.unitsSold).slice(0, 5)
      : [
          {
            medicineName: "Paracetamol 650mg",
            category: "Pain Relief",
            unitsSold: 620,
            revenue: 40300,
          },
          {
            medicineName: "Amoxicillin 500mg",
            category: "Antibiotics",
            unitsSold: 550,
            revenue: 35750,
          },
          {
            medicineName: "Cetirizine 10mg",
            category: "Allergy",
            unitsSold: 410,
            revenue: 26150,
          },
          {
            medicineName: "Vitamin D3 60K",
            category: "Vitamins",
            unitsSold: 360,
            revenue: 21600,
          },
          {
            medicineName: "Pantoprazole 40mg",
            category: "Gastric Care",
            unitsSold: 320,
            revenue: 19840,
          },
        ];
  }, [invoices]);

  const maxSales = Math.max(...salesTrend.map((item) => item.sales), 1);
  const maxProfit = Math.max(...profitByCategory.map((item) => item.profit), 1);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
          <p className="mt-1 text-sm text-slate-500">
            Comprehensive insights into your sales, inventory and performance.
          </p>
        </div>

        <button className="flex h-11 items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-600">
          <Calendar size={17} />
          26 May 2025 - 01 Jun 2025
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {["Weekly", "Monthly", "Yearly", "Custom"].map((period) => (
          <button
            key={period}
            onClick={() => setActivePeriod(period)}
            className={`flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium ${
              activePeriod === period
                ? "bg-emerald-50 text-emerald-600"
                : "border border-slate-200 bg-white text-slate-500"
            }`}
          >
            <Calendar size={15} />
            {period}
          </button>
        ))}
      </div>

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full ${item.iconClass}`}
                >
                  <Icon size={26} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {item.value}
                  </h2>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      item.title === "Expired Loss"
                        ? "text-red-500"
                        : "text-emerald-600"
                    }`}
                  >
                    ↗ {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ReportCard title="Sales Trend">
          <div className="mt-6 flex h-56 items-end gap-4 border-b border-slate-100 px-2">
            {salesTrend.map((item) => (
              <div
                key={item.day}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div className="flex h-44 w-full items-end justify-center">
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
        </ReportCard>

        <ReportCard title="Profit by Category">
          <div className="mt-6 flex h-56 items-end gap-4 border-b border-slate-100 px-2">
            {profitByCategory.map((item, index) => (
              <div
                key={item.category}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <div className="flex h-44 w-full items-end justify-center">
                  <div
                    className={`w-full rounded-t-lg ${
                      categoryColors[index] || "bg-slate-500"
                    }`}
                    style={{
                      height: `${Math.max((item.profit / maxProfit) * 100, 10)}%`,
                    }}
                  />
                </div>
                <span className="line-clamp-2 text-center text-[10px] text-slate-500">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </ReportCard>

        <ReportCard title="Stock by Category">
          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 via-sky-500 to-purple-500">
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white text-center">
                <p className="text-lg font-bold text-slate-900">
                  {formatPrice(totalStockValue)}
                </p>
                <p className="text-xs text-slate-500">Total Stock Value</p>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              {stockByCategory.map((item, index) => {
                const percentage =
                  totalStockValue > 0
                    ? ((item.value / totalStockValue) * 100).toFixed(1)
                    : 0;

                return (
                  <div
                    key={item.category}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-3 w-3 rounded-full ${
                          categoryColors[index] || "bg-slate-500"
                        }`}
                      />
                      <span className="text-slate-600">{item.category}</span>
                    </div>

                    <span className="font-semibold text-slate-700">
                      {formatPrice(item.value)} ({percentage}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </ReportCard>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <ReportCard title="Expiry Loss Breakdown">
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="py-3 font-semibold">Medicine Name</th>
                  <th className="py-3 font-semibold">Category</th>
                  <th className="py-3 font-semibold">Expiry Date</th>
                  <th className="py-3 font-semibold">Days Left</th>
                  <th className="py-3 font-semibold">Loss</th>
                  <th className="py-3 font-semibold">% of Total Loss</th>
                </tr>
              </thead>

              <tbody>
                {expiryLossBreakdown.map((item) => {
                  const percentage =
                    totalExpiryLoss > 0
                      ? ((item.loss / totalExpiryLoss) * 100).toFixed(1)
                      : 0;

                  return (
                    <tr
                      key={item.medicineName}
                      className="border-b border-slate-100 text-xs last:border-0"
                    >
                      <td className="py-3 font-semibold text-slate-800">
                        {item.medicineName}
                      </td>
                      <td className="py-3 text-slate-600">{item.category}</td>
                      <td className="py-3 text-slate-600">
                        {formatDate(item.expiryDate)}
                      </td>
                      <td
                        className={`py-3 font-semibold ${
                          item.daysLeft < 0
                            ? "text-red-500"
                            : item.daysLeft <= 15
                              ? "text-orange-500"
                              : "text-emerald-600"
                        }`}
                      >
                        {item.daysLeft} days
                      </td>
                      <td className="py-3 font-semibold text-slate-900">
                        {formatPrice(item.loss)}
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 rounded-full bg-slate-100">
                            <div
                              className="h-2 rounded-full bg-red-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="font-semibold text-slate-600">
                            {percentage}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr className="text-xs font-bold text-slate-900">
                  <td className="pt-4">Total</td>
                  <td />
                  <td />
                  <td />
                  <td className="pt-4">{formatPrice(totalExpiryLoss)}</td>
                  <td className="pt-4">100%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </ReportCard>

        <ReportCard title="Top Selling Medicines">
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-500">
                  <th className="py-3 font-semibold">Medicine Name</th>
                  <th className="py-3 font-semibold">Category</th>
                  <th className="py-3 font-semibold">Units Sold</th>
                  <th className="py-3 font-semibold">Revenue</th>
                </tr>
              </thead>

              <tbody>
                {topSellingMedicines.map((item) => (
                  <tr
                    key={item.medicineName}
                    className="border-b border-slate-100 text-xs last:border-0"
                  >
                    <td className="py-3 font-semibold text-slate-800">
                      {item.medicineName}
                    </td>
                    <td className="py-3 text-slate-600">{item.category}</td>
                    <td className="py-3 font-semibold text-slate-800">
                      {item.unitsSold}
                    </td>
                    <td className="py-3 font-semibold text-slate-900">
                      {formatPrice(item.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-600">
              View full report
              <ArrowUpRight size={16} />
            </button>
          </div>
        </ReportCard>
      </section>
    </main>
  );
};

export default ReportsPage;

const ReportCard = ({ title, children }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900">
          {title}
          <Info size={14} className="text-slate-400" />
        </h2>

        <button className="flex h-8 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs text-slate-500">
          This Week
          <ChevronDown size={14} />
        </button>
      </div>

      {children}
    </div>
  );
};