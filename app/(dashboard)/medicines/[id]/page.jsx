"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Pill,
  Package,
  Calendar,
  User,
  Hash,
  Boxes,
  BadgeDollarSign,
  Pencil,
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

const ViewMedicinePage = () => {
  const params = useParams();
  const router = useRouter();

  const [medicine, setMedicine] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const selectedMedicine = savedMedicines.find(
      (item) => String(item.id) === String(params.id)
    );

    if (selectedMedicine) {
      setMedicine(selectedMedicine);
    } else {
      setNotFound(true);
    }
  }, [params.id]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStockStatus = () => {
    if (!medicine) return "Unknown";

    const quantity = Number(medicine.quantity || 0);
    const minimumStock = Number(medicine.minimumStock || 0);

    if (medicine.expiryDate) {
      const today = new Date();
      const expiry = new Date(medicine.expiryDate);
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

      if (diffDays < 0) return "Expired";
      if (diffDays <= 30) return "Expiring Soon";
    }

    if (quantity <= 0) return "Out of Stock";
    if (minimumStock && quantity <= minimumStock) return "Low Stock";

    return medicine.stockStatus || "In Stock";
  };

  if (notFound) {
    return (
      <main className="min-h-screen bg-slate-50 p-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Medicine Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            This medicine does not exist in your inventory.
          </p>

          <button
            onClick={() => router.push("/medicines")}
            className="mt-5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white"
          >
            Back to Medicines
          </button>
        </div>
      </main>
    );
  }

  if (!medicine) return null;

  const status = getStockStatus();

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <button
            onClick={() => router.back()}
            className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <h1 className="text-3xl font-bold text-slate-900">
            Medicine Details
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View complete medicine information
          </p>
        </div>

        <Link
          href={`/medicines/edit/${medicine.id}`}
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          <Pencil size={17} />
          Edit Medicine
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[35%_63%]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-emerald-50">
              {medicine.image ? (
                <img
                  src={medicine.image}
                  alt={medicine.medicineName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Pill size={60} className="rotate-45 text-emerald-600" />
              )}
            </div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              {medicine.medicineName || "Unknown Medicine"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {medicine.genericName || "Generic name not added"}
            </p>

            <span className="mt-4 rounded-full bg-emerald-50 px-4 py-1 text-sm font-medium text-emerald-600">
              {medicine.category || "N/A"}
            </span>

            <span
              className={`mt-3 rounded-full px-4 py-1 text-sm font-semibold ${
                statusStyles[status] || statusStyles.Unknown
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-bold text-slate-900">
            Inventory Information
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <DetailCard
              icon={Hash}
              label="Batch Number"
              value={medicine.batchNumber || "N/A"}
            />

            <DetailCard
              icon={User}
              label="Supplier"
              value={medicine.supplier || "N/A"}
            />

            <DetailCard
              icon={Boxes}
              label="Quantity"
              value={`${medicine.quantity || 0} Units`}
            />

            <DetailCard
              icon={Package}
              label="Minimum Stock"
              value={`${medicine.minimumStock || 0} Units`}
            />

            <DetailCard
              icon={BadgeDollarSign}
              label="Purchase Price"
              value={`₨${medicine.purchasePrice || 0}`}
            />

            <DetailCard
              icon={BadgeDollarSign}
              label="Selling Price"
              value={`₨${medicine.sellingPrice || 0}`}
            />

            <DetailCard
              icon={BadgeDollarSign}
              label="Expected Margin"
              value={`₨${medicine.expectedMargin || 0} ${
                medicine.expectedMarginPercentage
                  ? `(${medicine.expectedMarginPercentage}%)`
                  : ""
              }`}
            />

            <DetailCard
              icon={Calendar}
              label="Manufacture Date"
              value={formatDate(medicine.manufactureDate)}
            />

            <DetailCard
              icon={Calendar}
              label="Expiry Date"
              value={formatDate(medicine.expiryDate)}
            />
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="mb-2 text-sm font-semibold text-slate-900">
              Description / Notes
            </h3>
            <p className="text-sm leading-6 text-slate-600">
              {medicine.description || "No description added."}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ViewMedicinePage;

const DetailCard = ({ icon: Icon, label, value }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-emerald-600">
          <Icon size={18} />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <h3 className="mt-1 text-sm font-bold text-slate-900">{value}</h3>
        </div>
      </div>
    </div>
  );
};