"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  ShoppingCart,
  ClipboardList,
  BadgeIndianRupee,
  TrendingUp,
  Search,
  ScanLine,
  Trash2,
  ReceiptText,
  CreditCard,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

const defaultMedicines = [
  {
    id: 1,
    medicineName: "Amoxicillin 500mg",
    genericName: "Tablet",
    batchNumber: "AMX2504",
    expiryDate: "2026-06-30",
    sellingPrice: 20,
    mrp: 30,
    quantity: 100,
  },
  {
    id: 2,
    medicineName: "Paracetamol 650mg",
    genericName: "Tablet",
    batchNumber: "PAR2505",
    expiryDate: "2026-02-28",
    sellingPrice: 10,
    mrp: 15,
    quantity: 120,
  },
  {
    id: 3,
    medicineName: "Cetirizine 10mg",
    genericName: "Tablet",
    batchNumber: "CET2503",
    expiryDate: "2026-03-15",
    sellingPrice: 14,
    mrp: 22,
    quantity: 85,
  },
];

const SalesPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [selectedMedicineId, setSelectedMedicineId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState("");
  const [invoiceItems, setInvoiceItems] = useState([]);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [orderNote, setOrderNote] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const taxRate = 12;

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    if (savedMedicines.length > 0) {
      setMedicines(savedMedicines);
    } else {
      setMedicines(defaultMedicines);
      localStorage.setItem("medicines", JSON.stringify(defaultMedicines));
    }

    const savedInvoices =
      JSON.parse(localStorage.getItem("salesInvoices")) || [];
    setInvoices(savedInvoices);
  }, []);

  const selectedMedicine = medicines.find(
    (medicine) => String(medicine.id) === String(selectedMedicineId),
  );

  useEffect(() => {
    if (selectedMedicine) {
      setUnitPrice(Number(selectedMedicine.sellingPrice || 0));
    }
  }, [selectedMedicineId]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const handleAddItem = () => {
    if (!selectedMedicine) {
      alert("Please select a medicine first.");
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      alert("Please enter valid quantity.");
      return;
    }

    if (!unitPrice || Number(unitPrice) <= 0) {
      alert("Please enter valid unit price.");
      return;
    }

    if (Number(quantity) > Number(selectedMedicine.quantity || 0)) {
      alert("Quantity is greater than available stock.");
      return;
    }

    const alreadyExists = invoiceItems.find(
      (item) => String(item.id) === String(selectedMedicine.id),
    );

    if (alreadyExists) {
      const updatedItems = invoiceItems.map((item) => {
        if (String(item.id) === String(selectedMedicine.id)) {
          const newQuantity = Number(item.saleQuantity) + Number(quantity);

          return {
            ...item,
            saleQuantity: newQuantity,
            unitPrice: Number(unitPrice),
            total: newQuantity * Number(unitPrice),
          };
        }

        return item;
      });

      setInvoiceItems(updatedItems);
    } else {
      const newItem = {
        id: selectedMedicine.id,
        medicineName: selectedMedicine.medicineName || selectedMedicine.name,
        genericName:
          selectedMedicine.genericName ||
          selectedMedicine.category ||
          "Medicine",
        batchNumber:
          selectedMedicine.batchNumber || selectedMedicine.batch || "N/A",
        expiryDate:
          selectedMedicine.expiryDate || selectedMedicine.expiry || "",
        mrp: Number(selectedMedicine.mrp || selectedMedicine.sellingPrice || 0),
        unitPrice: Number(unitPrice),
        saleQuantity: Number(quantity),
        discount: 0,
        total: Number(quantity) * Number(unitPrice),
      };

      setInvoiceItems((prev) => [...prev, newItem]);
    }

    setSelectedMedicineId("");
    setQuantity(1);
    setUnitPrice("");
  };

  const handleDeleteItem = (id) => {
    const filteredItems = invoiceItems.filter(
      (item) => String(item.id) !== String(id),
    );

    setInvoiceItems(filteredItems);
  };

  const subtotal = useMemo(() => {
    return invoiceItems.reduce(
      (total, item) => total + Number(item.total || 0),
      0,
    );
  }, [invoiceItems]);

  const discountAmount = Number(discount || 0);
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = taxableAmount > 0 ? (taxableAmount * taxRate) / 100 : 0;
  const totalAmount = taxableAmount + taxAmount;

  const handleCreateInvoice = () => {
    if (invoiceItems.length === 0) {
      alert("Please add at least one medicine.");
      return;
    }

    const newInvoice = {
      id: Date.now(),
      invoiceNumber: `INV-${Date.now()}`,
      items: invoiceItems,
      subtotal,
      discount: discountAmount,
      tax: taxAmount,
      totalAmount,
      paymentMethod,
      orderNote,
      createdAt: new Date().toISOString(),
    };

    const updatedInvoices = [...invoices, newInvoice];

    localStorage.setItem("salesInvoices", JSON.stringify(updatedInvoices));
    setInvoices(updatedInvoices);

    const updatedMedicines = medicines.map((medicine) => {
      const soldItem = invoiceItems.find(
        (item) => String(item.id) === String(medicine.id),
      );

      if (soldItem) {
        return {
          ...medicine,
          quantity:
            Number(medicine.quantity || 0) - Number(soldItem.saleQuantity),
        };
      }

      return medicine;
    });

    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));
    setMedicines(updatedMedicines);

    setInvoiceItems([]);
    setDiscount(0);
    setPaymentMethod("Cash");
    setOrderNote("");
    setSelectedMedicineId("");
    setQuantity(1);
    setUnitPrice("");

    setSuccessMessage("Invoice created successfully!");

    setTimeout(() => {
      router.push("/sales/invoices");
    }, 700);
  };

  const handleClearAll = () => {
    setInvoiceItems([]);
    setDiscount(0);
    setPaymentMethod("Cash");
    setOrderNote("");
    setSelectedMedicineId("");
    setQuantity(1);
    setUnitPrice("");
  };

  const stats = useMemo(() => {
    const today = new Date().toDateString();

    const todayInvoices = invoices.filter(
      (invoice) => new Date(invoice.createdAt).toDateString() === today,
    );

    const todaySales = todayInvoices.reduce(
      (total, invoice) => total + Number(invoice.totalAmount || 0),
      0,
    );

    const totalOrders = invoices.length;

    const monthlyRevenue = invoices.reduce(
      (total, invoice) => total + Number(invoice.totalAmount || 0),
      0,
    );

    const profit = monthlyRevenue * 0.27;

    const router = useRouter();

    return [
      {
        title: "Today Sales",
        value: `PKR ${todaySales.toLocaleString()}`,
        desc: "15.4% vs yesterday",
        icon: ShoppingCart,
        iconClass: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Total Orders",
        value: totalOrders,
        desc: "3.6% vs yesterday",
        icon: ClipboardList,
        iconClass: "bg-blue-50 text-blue-600",
      },
      {
        title: "Revenue (This Month)",
        value: `PKR ${monthlyRevenue.toLocaleString()}`,
        desc: "12.6% vs last month",
        icon: BadgeIndianRupee,
        iconClass: "bg-emerald-50 text-emerald-600",
      },
      {
        title: "Profit (This Month)",
        value: `PKR ${Math.round(profit).toLocaleString()}`,
        desc: "10.3% vs last month",
        icon: TrendingUp,
        iconClass: "bg-purple-50 text-purple-600",
      },
    ];
  }, [invoices]);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Sales</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create invoices and manage customer sales
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sales/invoices"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <ReceiptText size={17} />
            View Invoices
          </Link>

          <button className="flex h-11 items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600">
            <Calendar size={17} />
            Today, {formatDate(new Date())}
            <ChevronDown size={15} />
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-700">
          <span>{successMessage}</span>
          <button onClick={() => setSuccessMessage("")}>×</button>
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
                  <Icon size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {item.value}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-emerald-600">
                    ↗ {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-[68%_30%]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Create New Sale / Invoice
          </h2>

          <div className="mb-5 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Select Medicine
              </label>

              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <select
                  value={selectedMedicineId}
                  onChange={(e) => setSelectedMedicineId(e.target.value)}
                  className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-9 text-sm text-slate-600 outline-none focus:border-emerald-500"
                >
                  <option value="">
                    Search medicine by name or scan barcode...
                  </option>
                  {medicines.map((medicine) => (
                    <option key={medicine.id} value={medicine.id}>
                      {medicine.medicineName || medicine.name} - Stock:{" "}
                      {medicine.quantity || 0}
                    </option>
                  ))}
                </select>

                <ScanLine
                  size={17}
                  className="absolute right-3 top-3.5 text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 px-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Unit Price (PKR )
              </label>
              <input
                type="number"
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
                placeholder="0.00"
                className="h-11 w-full rounded-lg border border-slate-200 px-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleAddItem}
                className="h-11 w-full rounded-lg border border-emerald-500 text-sm font-semibold text-emerald-600 hover:bg-emerald-50"
              >
                Add Item
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Medicine</th>
                  <th className="px-4 py-3 font-semibold">Batch No.</th>
                  <th className="px-4 py-3 font-semibold">Expiry Date</th>
                  <th className="px-4 py-3 font-semibold">MRP (PKR )</th>
                  <th className="px-4 py-3 font-semibold">Unit Price (PKR )</th>
                  <th className="px-4 py-3 font-semibold">Qty</th>
                  <th className="px-4 py-3 font-semibold">Discount (PKR )</th>
                  <th className="px-4 py-3 font-semibold">Total (PKR )</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {invoiceItems.length > 0 ? (
                  invoiceItems.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-b border-slate-100 text-xs last:border-0"
                    >
                      <td className="px-4 py-4 font-semibold text-slate-700">
                        {index + 1}
                      </td>

                      <td className="px-4 py-4">
                        <p className="font-bold text-slate-900">
                          {item.medicineName}
                        </p>
                        <p className="text-slate-500">{item.genericName}</p>
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {item.batchNumber}
                      </td>

                      <td className="px-4 py-4 font-semibold text-emerald-600">
                        {formatDate(item.expiryDate)}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {item.mrp.toFixed(2)}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {item.unitPrice.toFixed(2)}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {item.saleQuantity}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {item.discount.toFixed(2)}
                      </td>

                      <td className="px-4 py-4 font-bold text-slate-900">
                        {item.total.toFixed(2)}
                      </td>

                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-4 py-14 text-center text-sm text-slate-500"
                    >
                      No sale items added yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <textarea
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            placeholder="Add Order Note (Optional)&#10;E.g. Thank you for your purchase!"
            className="mt-5 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            rows={3}
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Bill Summary
          </h2>

          <div className="space-y-5 text-sm">
            <SummaryRow
              label={`Subtotal (${invoiceItems.length} items)`}
              value={`PKR ${subtotal.toFixed(2)}`}
            />

            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-600">Discount</span>

              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="h-10 w-32 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <SummaryRow
              label={`Tax (GST ${taxRate}%)`}
              value={`PKR ${taxAmount.toFixed(2)}`}
            />

            <div className="border-t border-dashed border-slate-200 pt-5">
              <SummaryRow
                label="Total Amount"
                value={`PKR ${totalAmount.toFixed(2)}`}
                large
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Payment Method
              </label>

              <div className="relative">
                <CreditCard
                  size={16}
                  className="absolute left-3 top-3.5 text-emerald-600"
                />

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-9 text-sm text-slate-600 outline-none focus:border-emerald-500"
                >
                  <option>Cash</option>
                  <option>Card</option>
                  <option>Online Payment</option>
                  <option>Bank Transfer</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3 top-3.5 text-slate-400"
                />
              </div>
            </div>

            <button
              onClick={handleCreateInvoice}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Create Invoice
              <ReceiptText size={17} />
            </button>

            <button
              onClick={handleClearAll}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Trash2 size={17} />
              Clear All
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SalesPage;

const SummaryRow = ({ label, value, large }) => {
  return (
    <div className="flex items-center justify-between">
      <span
        className={`${
          large ? "text-base font-bold text-slate-900" : "text-slate-600"
        }`}
      >
        {label}
      </span>
      <span
        className={`${
          large
            ? "text-xl font-bold text-emerald-600"
            : "font-semibold text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
};
