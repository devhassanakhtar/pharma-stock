"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ReceiptText,
  Calendar,
  CreditCard,
  BadgeIndianRupee,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const InvoicesPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    invoice: null,
  });
  const [successMessage, setSuccessMessage] = useState("");

  const rowsPerPage = 8;

  useEffect(() => {
    const savedInvoices =
      JSON.parse(localStorage.getItem("salesInvoices")) || [];

    setInvoices(savedInvoices);
  }, []);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const searchValue = search.toLowerCase();

      const invoiceNumber = invoice.invoiceNumber || "";
      const paymentMethod = invoice.paymentMethod || "";
      const itemsText =
        invoice.items
          ?.map((item) => item.medicineName)
          .join(" ")
          .toLowerCase() || "";

      const matchesSearch =
        invoiceNumber.toLowerCase().includes(searchValue) ||
        paymentMethod.toLowerCase().includes(searchValue) ||
        itemsText.includes(searchValue);

      const matchesPayment =
        paymentFilter === "All" || paymentMethod === paymentFilter;

      return matchesSearch && matchesPayment;
    });
  }, [invoices, search, paymentFilter]);

  const totalPages = Math.ceil(filteredInvoices.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedInvoices = filteredInvoices.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const stats = useMemo(() => {
    const totalInvoices = invoices.length;

    const totalRevenue = invoices.reduce(
      (total, invoice) => total + Number(invoice.totalAmount || 0),
      0
    );

    const cashInvoices = invoices.filter(
      (invoice) => invoice.paymentMethod === "Cash"
    ).length;

    const totalItems = invoices.reduce(
      (total, invoice) => total + Number(invoice.items?.length || 0),
      0
    );

    return [
      {
        title: "Total Invoices",
        value: totalInvoices,
        icon: ReceiptText,
        iconClass: "bg-blue-50 text-blue-600",
      },
      {
        title: "Total Revenue",
        value: `₹${totalRevenue.toLocaleString()}`,
        icon: BadgeIndianRupee,
        iconClass: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Cash Payments",
        value: cashInvoices,
        icon: CreditCard,
        iconClass: "bg-orange-50 text-orange-600",
      },
      {
        title: "Items Sold",
        value: totalItems,
        icon: Calendar,
        iconClass: "bg-purple-50 text-purple-600",
      },
    ];
  }, [invoices]);

  const handleDeleteInvoice = () => {
    if (!deleteModal.invoice) return;

    const updatedInvoices = invoices.filter(
      (invoice) => invoice.id !== deleteModal.invoice.id
    );

    setInvoices(updatedInvoices);
    localStorage.setItem("salesInvoices", JSON.stringify(updatedInvoices));

    setDeleteModal({
      isOpen: false,
      invoice: null,
    });

    setSuccessMessage("Invoice deleted successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Invoices</h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage all sales invoices
          </p>
        </div>

        <Link
          href="/sales"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <ReceiptText size={18} />
          Create New Invoice
        </Link>
      </div>

      {successMessage && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-700">
          <span>{successMessage}</span>

          <button
            onClick={() => setSuccessMessage("")}
            className="text-emerald-600 hover:text-emerald-800"
          >
            ×
          </button>
        </div>
      )}

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconClass}`}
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
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 md:max-w-[450px]">
          <Search size={18} className="text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by invoice no, medicine, payment..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <select
          value={paymentFilter}
          onChange={(e) => {
            setPaymentFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-600 outline-none"
        >
          <option value="All">All Payments</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="Online Payment">Online Payment</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <h2 className="text-sm font-bold text-slate-900">
            {filteredInvoices.length} Invoices
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500">
                <th className="px-5 py-4 font-semibold">Invoice No</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Time</th>
                <th className="px-5 py-4 font-semibold">Items</th>
                <th className="px-5 py-4 font-semibold">Subtotal</th>
                <th className="px-5 py-4 font-semibold">Discount</th>
                <th className="px-5 py-4 font-semibold">Tax</th>
                <th className="px-5 py-4 font-semibold">Total</th>
                <th className="px-5 py-4 font-semibold">Payment</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedInvoices.length > 0 ? (
                paginatedInvoices.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-b border-slate-100 text-xs last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                          <ReceiptText size={16} />
                        </div>

                        <span className="font-bold text-slate-900">
                          {invoice.invoiceNumber}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatDate(invoice.createdAt)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatTime(invoice.createdAt)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {invoice.items?.length || 0} Items
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      ₹{Number(invoice.subtotal || 0).toFixed(2)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      ₹{Number(invoice.discount || 0).toFixed(2)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      ₹{Number(invoice.tax || 0).toFixed(2)}
                    </td>

                    <td className="px-5 py-4 font-bold text-emerald-600">
                      ₹{Number(invoice.totalAmount || 0).toFixed(2)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-600">
                        {invoice.paymentMethod}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/sales/invoices/${invoice.id}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                        </Link>

                        <button
                          onClick={() =>
                            setDeleteModal({
                              isOpen: true,
                              invoice,
                            })
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-red-100 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="10"
                    className="px-5 py-14 text-center text-sm text-slate-500"
                  >
                    No invoices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            Showing {filteredInvoices.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(startIndex + rowsPerPage, filteredInvoices.length)} of{" "}
            {filteredInvoices.length} invoices
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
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
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Delete Invoice
              </h2>

              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    invoice: null,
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
                {deleteModal.invoice?.invoiceNumber}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    invoice: null,
                  })
                }
                className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteInvoice}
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

export default InvoicesPage;