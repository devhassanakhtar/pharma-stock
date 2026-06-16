"use client";

import {
  Search,
  Plus,
  Download,
  Columns3,
  Eye,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pill,
  AlertTriangle,
  Calendar,
  XCircle,
} from "lucide-react";

const stats = [
  {
    title: "Total Medicines",
    value: "1,248",
    change: "8.5%",
    desc: "vs last month",
    icon: Pill,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    title: "Low Stock",
    value: "42",
    change: "12.3%",
    desc: "vs last month",
    icon: AlertTriangle,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Expiring Soon",
    value: "28",
    change: "5.7%",
    desc: "vs last month",
    icon: Calendar,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Expired Medicines",
    value: "7",
    change: "2.1%",
    desc: "vs last month",
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-50",
  },
];

const medicines = [
  {
    name: "Paracetamol 650mg",
    category: "Pain Relief",
    batch: "PAR-2505-001",
    supplier: "Medico Pharma Pvt. Ltd.",
    quantity: 120,
    purchase: "₹12.50",
    selling: "₹25.00",
    expiry: "28 May 2026",
    status: "In Stock",
  },
  {
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    batch: "AMX-2504-023",
    supplier: "HealthCare Distributors",
    quantity: 30,
    purchase: "₹45.00",
    selling: "₹90.00",
    expiry: "15 Aug 2026",
    status: "Low Stock",
  },
  {
    name: "Cetirizine 10mg",
    category: "Allergy",
    batch: "CET-2503-011",
    supplier: "Lifeline Pharma",
    quantity: 85,
    purchase: "₹18.00",
    selling: "₹35.00",
    expiry: "02 Jul 2025",
    status: "Expiring Soon",
  },
  {
    name: "Omeprazole 20mg",
    category: "Gastric Care",
    batch: "OME-2502-017",
    supplier: "Medico Pharma Pvt. Ltd.",
    quantity: 18,
    purchase: "₹22.00",
    selling: "₹45.00",
    expiry: "05 Jun 2025",
    status: "Expiring Soon",
  },
  {
    name: "Azithromycin 250mg",
    category: "Antibiotics",
    batch: "AZI-2504-009",
    supplier: "HealthCare Distributors",
    quantity: 9,
    purchase: "₹38.00",
    selling: "₹75.00",
    expiry: "12 Jun 2025",
    status: "Low Stock",
  },
  {
    name: "Vitamin D3 60K",
    category: "Vitamins",
    batch: "VITD3-2501-004",
    supplier: "Lifeline Pharma",
    quantity: 156,
    purchase: "₹26.00",
    selling: "₹55.00",
    expiry: "11 Jan 2026",
    status: "In Stock",
  },
  {
    name: "Pantoprazole 40mg",
    category: "Gastric Care",
    batch: "PAN-2505-008",
    supplier: "Universal Meds",
    quantity: 26,
    purchase: "₹28.00",
    selling: "₹55.00",
    expiry: "12 Jun 2025",
    status: "Expiring Soon",
  },
  {
    name: "Ciprofloxacin 250mg",
    category: "Antibiotics",
    batch: "CIP-2409-031",
    supplier: "Medico Pharma Pvt. Ltd.",
    quantity: 0,
    purchase: "₹40.00",
    selling: "₹80.00",
    expiry: "11 Feb 2025",
    status: "Expired",
  },
];

const statusStyles = {
  "In Stock": "bg-emerald-50 text-emerald-600",
  "Low Stock": "bg-orange-50 text-orange-600",
  "Expiring Soon": "bg-yellow-50 text-yellow-600",
  Expired: "bg-red-50 text-red-600",
};

const MedicinesPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Medicines</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your medicine inventory, stock levels, and expiry details
        </p>
      </div>

      {/* Stats Cards */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${item.bg}`}
                >
                  <Icon size={22} className={item.color} />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {item.value}
                  </h2>
                  <p className="mt-2 text-xs text-slate-500">
                    <span
                      className={
                        item.title === "Expired Medicines"
                          ? "font-semibold text-red-500"
                          : item.title === "Low Stock" ||
                              item.title === "Expiring Soon"
                            ? "font-semibold text-orange-500"
                            : "font-semibold text-emerald-600"
                      }
                    >
                      ↗ {item.change}
                    </span>{" "}
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Filters */}
      <section className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 flex-col gap-4 md:flex-row">
          <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 md:max-w-[520px]">
            <Search size={18} className="text-slate-400" />
            <input
              type="search"
              placeholder="Search medicines by name, batch, or supplier..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <button className="flex h-11 min-w-[190px] items-center justify-between rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-600">
            All Categories
            <ChevronDown size={16} />
          </button>

          <button className="flex h-11 min-w-[190px] items-center justify-between rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-600">
            All Stock Status
            <ChevronDown size={16} />
          </button>
        </div>

        <button className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700">
          <Plus size={18} />
          Add Medicine
        </button>
      </section>

      {/* Table Card */}
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            1,248 Medicines
          </h2>

          <div className="flex items-center gap-3">
            <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50">
              <Download size={15} />
              Export
            </button>

            <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50">
              <Columns3 size={15} />
              Columns
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="px-5 py-4 font-semibold">Medicine Name</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Batch No</th>
                <th className="px-5 py-4 font-semibold">Supplier</th>
                <th className="px-5 py-4 font-semibold">Quantity</th>
                <th className="px-5 py-4 font-semibold">Purchase Price</th>
                <th className="px-5 py-4 font-semibold">Selling Price</th>
                <th className="px-5 py-4 font-semibold">Expiry Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {medicines.map((medicine) => (
                <tr
                  key={medicine.batch}
                  className="border-b border-slate-100 text-xs last:border-0 hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50">
                        <Pill size={16} className="text-emerald-600" />
                      </div>
                      <span className="font-semibold text-slate-800">
                        {medicine.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {medicine.category}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {medicine.batch}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {medicine.supplier}
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {medicine.quantity}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {medicine.purchase}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {medicine.selling}
                  </td>
                  <td
                    className={`px-5 py-4 ${
                      medicine.status === "Expired"
                        ? "font-semibold text-red-500"
                        : "text-slate-600"
                    }`}
                  >
                    {medicine.expiry}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                        statusStyles[medicine.status]
                      }`}
                    >
                      {medicine.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50">
                        <Eye size={15} />
                      </button>

                      <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50">
                        <Pencil size={15} />
                      </button>

                      <button className="flex h-8 w-8 items-center justify-center rounded-md border border-red-100 text-red-500 hover:bg-red-50">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-4 border-t border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            Showing 1 to 10 of 1,248 medicines
          </p>

          <div className="flex items-center gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50">
              <ChevronLeft size={16} />
            </button>

            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${
                  page === 1
                    ? "bg-emerald-600 text-white"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {page}
              </button>
            ))}

            <span className="px-2 text-xs text-slate-400">...</span>

            <button className="flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold text-slate-500 hover:bg-slate-100">
              125
            </button>

            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">Rows per page</span>

            <button className="flex h-9 items-center gap-3 rounded-lg border border-slate-200 px-3 text-xs text-slate-600">
              10
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MedicinesPage;