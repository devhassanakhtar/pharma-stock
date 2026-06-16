import {
  Pill,
  AlertTriangle,
  Calendar,
  XCircle,
  Building2,
  ShoppingCart,
  BadgeDollarSign,
} from "lucide-react";

const statsCards = [
  {
    title: "Total Medicines",
    value: "1,248",
    change: "8.5%",
    desc: "vs last month",
    icon: Pill,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    trend: "up",
  },
  {
    title: "Low Stock",
    value: "42",
    change: "12.3%",
    desc: "vs last month",
    icon: AlertTriangle,
    color: "text-orange-500",
    bg: "bg-orange-50",
    trend: "up",
  },
  {
    title: "Expiring Soon",
    value: "28",
    change: "5.7%",
    desc: "vs last month",
    icon: Calendar,
    color: "text-orange-500",
    bg: "bg-orange-50",
    trend: "up",
  },
  {
    title: "Expired Medicines",
    value: "7",
    change: "2.1%",
    desc: "vs last month",
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-50",
    trend: "down",
  },
  {
    title: "Total Suppliers",
    value: "56",
    change: "3.6%",
    desc: "vs last month",
    icon: Building2,
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    trend: "up",
  },
  {
    title: "Today Sales",
    value: "₹28,450",
    change: "15.4%",
    desc: "vs yesterday",
    icon: ShoppingCart,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    trend: "up",
  },
  {
    title: "Total Profit",
    value: "₹8,760",
    change: "12.6%",
    desc: "vs last month",
    icon: BadgeDollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    trend: "up",
  },
];

const DashboardStats = () => {
  return (
    <section className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7">
      {statsCards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${card.bg}`}
              >
                <Icon size={21} className={card.color} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  {card.title}
                </p>

                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {card.value}
                </h2>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1 text-xs">
              <span
                className={`font-semibold ${
                  card.trend === "up" ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {card.trend === "up" ? "↗" : "↘"} {card.change}
              </span>

              <span className="text-slate-500">{card.desc}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default DashboardStats;