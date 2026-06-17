"use client";

import { useEffect, useMemo, useState } from "react";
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
  X,
} from "lucide-react";
import Link from "next/link";

const statusStyles = {
  "In Stock": "bg-emerald-50 text-emerald-600",
  "Low Stock": "bg-orange-50 text-orange-600",
  "Expiring Soon": "bg-yellow-50 text-yellow-600",
  Expired: "bg-red-50 text-red-600",
  "Out of Stock": "bg-red-50 text-red-600",
  Unknown: "bg-slate-100 text-slate-500",
};

const MedicinesPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All Stock Status");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    medicine: null,
  });

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];
    setMedicines(savedMedicines);
  }, []);

  const getMedicineName = (medicine) => {
    return medicine.medicineName || medicine.name || "Unknown Medicine";
  };

  const getBatchNumber = (medicine) => {
    return medicine.batchNumber || medicine.batch || "N/A";
  };

  const getPurchasePrice = (medicine) => {
    return medicine.purchasePrice || medicine.purchase || 0;
  };

  const getSellingPrice = (medicine) => {
    return medicine.sellingPrice || medicine.selling || 0;
  };

  const getExpiryDate = (medicine) => {
    return medicine.expiryDate || medicine.expiry || "N/A";
  };

  const formatPrice = (price) => {
    if (!price) return "₨0";
    return `₨${price}`;
  };

  const formatDate = (date) => {
    if (!date || date === "N/A") return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStockStatus = (medicine) => {
    const quantity = Number(medicine.quantity || 0);
    const minimumStock = Number(medicine.minimumStock || 0);
    const expiryDate = medicine.expiryDate;

    if (expiryDate) {
      const today = new Date();
      const expiry = new Date(expiryDate);
      const diffTime = expiry - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays < 0) return "Expired";
      if (diffDays <= 30) return "Expiring Soon";
    }

    if (quantity <= 0) return "Out of Stock";
    if (minimumStock && quantity <= minimumStock) return "Low Stock";

    return medicine.stockStatus || medicine.status || "In Stock";
  };

  const categories = useMemo(() => {
    const uniqueCategories = medicines
      .map((medicine) => medicine.category)
      .filter(Boolean);

    return ["All Categories", ...new Set(uniqueCategories)];
  }, [medicines]);

  const stockStatuses = [
    "All Stock Status",
    "In Stock",
    "Low Stock",
    "Expiring Soon",
    "Expired",
    "Out of Stock",
  ];

  const filteredMedicines = useMemo(() => {
    return medicines.filter((medicine) => {
      const medicineName = getMedicineName(medicine).toLowerCase();
      const batchNumber = getBatchNumber(medicine).toLowerCase();
      const supplier = (medicine.supplier || "").toLowerCase();
      const category = medicine.category || "";
      const status = getStockStatus(medicine);

      const searchValue = search.toLowerCase();

      const matchesSearch =
        medicineName.includes(searchValue) ||
        batchNumber.includes(searchValue) ||
        supplier.includes(searchValue);

      const matchesCategory =
        selectedCategory === "All Categories" || category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All Stock Status" || status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [medicines, search, selectedCategory, selectedStatus]);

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

    return [
      {
        title: "Total Medicines",
        value: totalMedicines,
        change: "8.5%",
        desc: "vs last month",
        icon: Pill,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
      },
      {
        title: "Low Stock",
        value: lowStock,
        change: "12.3%",
        desc: "vs last month",
        icon: AlertTriangle,
        color: "text-orange-500",
        bg: "bg-orange-50",
      },
      {
        title: "Expiring Soon",
        value: expiringSoon,
        change: "5.7%",
        desc: "vs last month",
        icon: Calendar,
        color: "text-orange-500",
        bg: "bg-orange-50",
      },
      {
        title: "Expired Medicines",
        value: expiredMedicines,
        change: "2.1%",
        desc: "vs last month",
        icon: XCircle,
        color: "text-red-500",
        bg: "bg-red-50",
      },
    ];
  }, [medicines]);

  const totalPages = Math.ceil(filteredMedicines.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;

  const paginatedMedicines = filteredMedicines.slice(startIndex, endIndex);

  const handleDeleteMedicine = () => {
    if (!deleteModal.medicine) return;

    const updatedMedicines = medicines.filter(
      (medicine) => medicine.id !== deleteModal.medicine.id
    );

    setMedicines(updatedMedicines);
    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));

    setDeleteModal({
      isOpen: false,
      medicine: null,
    });
  };

  const handleExportCSV = () => {
    if (medicines.length === 0) return;

    const headers = [
      "Medicine Name",
      "Category",
      "Batch Number",
      "Supplier",
      "Quantity",
      "Purchase Price",
      "Selling Price",
      "Expiry Date",
      "Status",
    ];

    const rows = filteredMedicines.map((medicine) => [
      getMedicineName(medicine),
      medicine.category || "N/A",
      getBatchNumber(medicine),
      medicine.supplier || "N/A",
      medicine.quantity || 0,
      getPurchasePrice(medicine),
      getSellingPrice(medicine),
      getExpiryDate(medicine),
      getStockStatus(medicine),
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "medicines.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Medicines</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your medicine inventory, stock levels, and expiry details
        </p>
      </div>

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

      <section className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 flex-col gap-4 md:flex-row">
          <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 md:max-w-[520px]">
            <Search size={18} className="text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search medicines by name, batch, or supplier..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="h-11 min-w-[190px] appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-600 outline-none"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-4 top-3.5 text-slate-500"
            />
          </div>

          <div className="relative">
            <select
              value={selectedStatus}
              onChange={handleStatusChange}
              className="h-11 min-w-[190px] appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-600 outline-none"
            >
              {stockStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-4 top-3.5 text-slate-500"
            />
          </div>
        </div>

        <Link
          href="/medicines/add"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add Medicine
        </Link>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            {filteredMedicines.length} Medicines
          </h2>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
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
              {paginatedMedicines.length > 0 ? (
                paginatedMedicines.map((medicine) => {
                  const status = getStockStatus(medicine);

                  return (
                    <tr
                      key={medicine.id || getBatchNumber(medicine)}
                      className="border-b border-slate-100 text-xs last:border-0 hover:bg-slate-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-emerald-50">
                            {medicine.image ? (
                              <img
                                src={medicine.image}
                                alt={getMedicineName(medicine)}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Pill size={16} className="text-emerald-600" />
                            )}
                          </div>
                          <span className="font-semibold text-slate-800">
                            {getMedicineName(medicine)}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {medicine.category || "N/A"}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {getBatchNumber(medicine)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {medicine.supplier || "N/A"}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {medicine.quantity || 0}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatPrice(getPurchasePrice(medicine))}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatPrice(getSellingPrice(medicine))}
                      </td>

                      <td
                        className={`px-5 py-4 ${
                          status === "Expired"
                            ? "font-semibold text-red-500"
                            : "text-slate-600"
                        }`}
                      >
                        {formatDate(getExpiryDate(medicine))}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                            statusStyles[status] || statusStyles.Unknown
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/medicines/${medicine.id}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                          >
                            <Eye size={15} />
                          </Link>

                          <Link
                            href={`/medicines/edit/${medicine.id}`}
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                          >
                            <Pencil size={15} />
                          </Link>

                          <button
                            onClick={() =>
                              setDeleteModal({
                                isOpen: true,
                                medicine,
                              })
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-md border border-red-100 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="10"
                    className="px-5 py-14 text-center text-sm text-slate-500"
                  >
                    No medicines found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            Showing {filteredMedicines.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(endIndex, filteredMedicines.length)} of{" "}
            {filteredMedicines.length} medicines
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages || 1 }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${
                  currentPage === index + 1
                    ? "bg-emerald-600 text-white"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500">Rows per page</span>

            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="h-9 rounded-lg border border-slate-200 px-3 text-xs text-slate-600 outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div>
        </div>
      </section>

      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Delete Medicine
              </h2>

              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    medicine: null,
                  })
                }
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-slate-600">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-900">
                {getMedicineName(deleteModal.medicine)}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    medicine: null,
                  })
                }
                className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteMedicine}
                className="rounded-lg bg-red-500 px-5 py-2 text-sm font-medium text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default MedicinesPage;