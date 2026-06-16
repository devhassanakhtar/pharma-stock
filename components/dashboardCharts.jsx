"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChevronDown } from "lucide-react";

const salesData = [
  { day: "Mon", sales: 13000 },
  { day: "Tue", sales: 18000 },
  { day: "Wed", sales: 23000 },
  { day: "Thu", sales: 28000 },
  { day: "Fri", sales: 46000 },
  { day: "Sat", sales: 26000 },
  { day: "Sun", sales: 18000 },
];

const stockData = [
  {
    name: "Antibiotics",
    value: 312,
    percent: "25.0%",
    color: "#00A86B",
  },
  {
    name: "Pain Relief",
    value: 256,
    percent: "20.5%",
    color: "#0891B2",
  },
  {
    name: "Vitamins & Supplements",
    value: 198,
    percent: "15.9%",
    color: "#0EA5E9",
  },
  {
    name: "Diabetes Care",
    value: 142,
    percent: "11.4%",
    color: "#A855F7",
  },
  {
    name: "Cardiovascular",
    value: 118,
    percent: "9.5%",
    color: "#F97316",
  },
  {
    name: "Others",
    value: 222,
    percent: "17.8%",
    color: "#D1D5DB",
  },
];

const DashboardCharts = () => {
  return (
    <section className="grid grid-cols-1 gap-5 px-6 pb-6 xl:grid-cols-2">
      {/* Sales Overview */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Sales Overview
            </h2>

            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              <span className="text-xs font-medium text-slate-600">
                Sales
              </span>
            </div>
          </div>

          <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50">
            This Week
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E5E7EB"
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748B" }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#64748B" }}
                tickFormatter={(value) => `${value / 1000}K`}
              />

              <Tooltip
                formatter={(value) => [`₹${value.toLocaleString()}`, "Sales"]}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="#059669"
                strokeWidth={3}
                fill="url(#salesGradient)"
                dot={{
                  r: 4,
                  fill: "#059669",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
                activeDot={{
                  r: 6,
                  fill: "#059669",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stock Distribution */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Stock Distribution by Category
          </h2>

          <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50">
            Top Categories
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[240px_1fr]">
          <div className="relative h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockData}
                  dataKey="value"
                  innerRadius={70}
                  outerRadius={105}
                  paddingAngle={1}
                >
                  {stockData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-2xl font-bold text-slate-900">1,248</h3>
              <p className="text-xs text-slate-500">Total</p>
            </div>
          </div>

          <div className="space-y-4">
            {stockData.map((item) => (
              <div
                key={item.name}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-slate-600">
                    {item.name}
                  </span>
                </div>

                <span className="text-xs font-bold text-slate-900">
                  {item.value}
                </span>

                <span className="text-xs text-slate-500">
                  ({item.percent})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardCharts;