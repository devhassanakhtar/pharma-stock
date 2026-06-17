"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Warehouse,
  CheckCircle,
  Award,
  FileWarning,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpDown,
  Trash2,
  X,
} from "lucide-react";

const defaultSuppliers = [
  {
    id: 1,
    supplierName: "Medico Pharma Pvt. Ltd.",
    company: "Medico Pharma Pvt. Ltd.",
    contactPerson: "Rahul Sharma",
    phone: "+91 98765 43210",
    email: "rahul.sharma@medicopharma.com",
    address: "Andheri East, Mumbai",
    medicinesSupplied: 812,
    status: "Active",
    pendingDeliveries: 0,
  },
  {
    id: 2,
    supplierName: "HealthCare Distributors",
    company: "HealthCare Distributors",
    contactPerson: "Priya Verma",
    phone: "+91 98201 33445",
    email: "priya.verma@healthcaredist.com",
    address: "Bangalore, Karnataka",
    medicinesSupplied: 645,
    status: "Active",
    pendingDeliveries: 1,
  },
  {
    id: 3,
    supplierName: "LifeWell Supplies",
    company: "LifeWell Supplies Pvt. Ltd.",
    contactPerson: "Amit Kumar",
    phone: "+91 97123 55678",
    email: "amit.kumar@lifewellsupplies.com",
    address: "New Delhi, Delhi",
    medicinesSupplied: 523,
    status: "Active",
    pendingDeliveries: 0,
  },
  {
    id: 4,
    supplierName: "Global Mediplus",
    company: "Global Mediplus Ltd.",
    contactPerson: "Sneha Iyer",
    phone: "+91 99876 55432",
    email: "sneha.iyer@globalmediplus.com",
    address: "Hyderabad, Telangana",
    medicinesSupplied: 438,
    status: "Active",
    pendingDeliveries: 0,
  },
  {
    id: 5,
    supplierName: "PharmaCare Solutions",
    company: "PharmaCare Solutions",
    contactPerson: "Vikram Patel",
    phone: "+91 99090 11223",
    email: "vikram.patel@pharmacaresol.com",
    address: "Ahmedabad, Gujarat",
    medicinesSupplied: 372,
    status: "Pending",
    pendingDeliveries: 2,
  },
  {
    id: 6,
    supplierName: "Northfield Pharma",
    company: "Northfield Pharma Pvt. Ltd.",
    contactPerson: "Neeraj Bansal",
    phone: "+91 98111 22334",
    email: "neeraj.bansal@northfieldpharma.com",
    address: "Chandigarh, Punjab",
    medicinesSupplied: 298,
    status: "Active",
    pendingDeliveries: 0,
  },
  {
    id: 7,
    supplierName: "Eastern Medicos",
    company: "Eastern Medicos",
    contactPerson: "Arindam Das",
    phone: "+91 93300 44556",
    email: "arindam.das@easternmedicos.com",
    address: "Kolkata, West Bengal",
    medicinesSupplied: 276,
    status: "Inactive",
    pendingDeliveries: 0,
  },
  {
    id: 8,
    supplierName: "Sunrise Healthcare",
    company: "Sunrise Healthcare Pvt. Ltd.",
    contactPerson: "Pooja Nair",
    phone: "+91 94477 88990",
    email: "pooja.nair@sunrisehealthcare.com",
    address: "Chennai, Tamil Nadu",
    medicinesSupplied: 241,
    status: "Active",
    pendingDeliveries: 0,
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-600",
  Pending: "bg-orange-50 text-orange-600",
  Inactive: "bg-slate-100 text-slate-500",
};

const SuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    supplier: null,
  });
  const [successMessage, setSuccessMessage] = useState("");

  const rowsPerPage = 8;

  useEffect(() => {
    const savedSuppliers = JSON.parse(localStorage.getItem("suppliers"));

    if (savedSuppliers && savedSuppliers.length > 0) {
      setSuppliers(savedSuppliers);
    } else {
      setSuppliers(defaultSuppliers);
      localStorage.setItem("suppliers", JSON.stringify(defaultSuppliers));
    }
  }, []);

  const stats = useMemo(() => {
    const totalSuppliers = suppliers.length;

    const activeSuppliers = suppliers.filter(
      (supplier) => supplier.status === "Active"
    ).length;

    const topSupplier =
      suppliers.length > 0
        ? [...suppliers].sort(
            (a, b) =>
              Number(b.medicinesSupplied || 0) -
              Number(a.medicinesSupplied || 0)
          )[0]
        : null;

    const pendingDeliveries = suppliers.reduce(
      (total, supplier) => total + Number(supplier.pendingDeliveries || 0),
      0
    );

    return [
      {
        title: "Total Suppliers",
        value: totalSuppliers,
        desc: "3.6% vs last month",
        icon: Warehouse,
        iconClass: "text-cyan-600 bg-cyan-50",
      },
      {
        title: "Active Suppliers",
        value: activeSuppliers,
        desc: "17.1% vs last month",
        icon: CheckCircle,
        iconClass: "text-emerald-600 bg-emerald-50",
      },
      {
        title: "Top Supplier",
        value: topSupplier?.supplierName || "N/A",
        desc: `${topSupplier?.medicinesSupplied || 0} medicines supplied`,
        icon: Award,
        iconClass: "text-orange-500 bg-orange-50",
      },
      {
        title: "Pending Deliveries",
        value: pendingDeliveries,
        desc: `${pendingDeliveries} overdue`,
        icon: FileWarning,
        iconClass: "text-red-500 bg-red-50",
      },
    ];
  }, [suppliers]);

  const filteredSuppliers = useMemo(() => {
    let result = suppliers.filter((supplier) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        supplier.supplierName?.toLowerCase().includes(searchValue) ||
        supplier.company?.toLowerCase().includes(searchValue) ||
        supplier.contactPerson?.toLowerCase().includes(searchValue) ||
        supplier.phone?.toLowerCase().includes(searchValue) ||
        supplier.email?.toLowerCase().includes(searchValue) ||
        supplier.address?.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "All Status" || supplier.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });

    if (sortBy === "name-asc") {
      result = result.sort((a, b) =>
        a.supplierName.localeCompare(b.supplierName)
      );
    }

    if (sortBy === "name-desc") {
      result = result.sort((a, b) =>
        b.supplierName.localeCompare(a.supplierName)
      );
    }

    if (sortBy === "supplied-high") {
      result = result.sort(
        (a, b) =>
          Number(b.medicinesSupplied || 0) - Number(a.medicinesSupplied || 0)
      );
    }

    if (sortBy === "supplied-low") {
      result = result.sort(
        (a, b) =>
          Number(a.medicinesSupplied || 0) - Number(b.medicinesSupplied || 0)
      );
    }

    return result;
  }, [suppliers, search, selectedStatus, sortBy]);

  const totalPages = Math.ceil(filteredSuppliers.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedSuppliers = filteredSuppliers.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleDeleteSupplier = () => {
    if (!deleteModal.supplier) return;

    const updatedSuppliers = suppliers.filter(
      (supplier) => supplier.id !== deleteModal.supplier.id
    );

    setSuppliers(updatedSuppliers);
    localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));

    setDeleteModal({
      isOpen: false,
      supplier: null,
    });

    setSuccessMessage("Supplier deleted successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Suppliers</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your medicine suppliers and track performance
          </p>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <div className="flex h-11 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 md:w-[270px]">
            <Search size={18} className="text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Search suppliers..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-600 outline-none md:w-[150px]"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Inactive</option>
            </select>
            <SlidersHorizontal
              size={15}
              className="pointer-events-none absolute left-3 top-3.5 text-slate-400"
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-600 outline-none md:w-[210px]"
            >
              <option value="name-asc">Sort by: Name A-Z</option>
              <option value="name-desc">Sort by: Name Z-A</option>
              <option value="supplied-high">Most Supplied</option>
              <option value="supplied-low">Least Supplied</option>
            </select>
            <ArrowUpDown
              size={15}
              className="pointer-events-none absolute left-3 top-3.5 text-slate-400"
            />
          </div>

          <Link
            href="/suppliers/add"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Plus size={18} />
            Add Supplier
          </Link>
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
                  className={`flex h-14 w-14 items-center justify-center rounded-full ${item.iconClass}`}
                >
                  <Icon size={25} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-1 truncate text-xl font-bold text-slate-900">
                    {item.value}
                  </h2>
                  <p
                    className={`mt-1 text-xs ${
                      item.title === "Pending Deliveries"
                        ? "text-red-500"
                        : "text-slate-500"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-500">
                <th className="px-5 py-4 font-semibold">Supplier Name</th>
                <th className="px-5 py-4 font-semibold">Company</th>
                <th className="px-5 py-4 font-semibold">Contact Person</th>
                <th className="px-5 py-4 font-semibold">Phone</th>
                <th className="px-5 py-4 font-semibold">Email</th>
                <th className="px-5 py-4 font-semibold">Address / City</th>
                <th className="px-5 py-4 font-semibold">Medicines Supplied</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedSuppliers.length > 0 ? (
                paginatedSuppliers.map((supplier) => (
                  <tr
                    key={supplier.id}
                    className="border-b border-slate-100 text-xs last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Warehouse size={15} />
                        </div>
                        <span className="font-semibold text-slate-800">
                          {supplier.supplierName}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {supplier.company}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {supplier.contactPerson}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {supplier.phone}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {supplier.email}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {supplier.address}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {supplier.medicinesSupplied}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                          statusStyles[supplier.status]
                        }`}
                      >
                        {supplier.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/suppliers/${supplier.id}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                        </Link>

                        <button
                          onClick={() =>
                            setDeleteModal({
                              isOpen: true,
                              supplier,
                            })
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-red-100 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                        </button>

                        <Link
                          href={`/suppliers/edit/${supplier.id}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                        >
                          <MoreVertical size={15} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="px-5 py-14 text-center text-sm text-slate-500"
                  >
                    No suppliers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            Showing {filteredSuppliers.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(startIndex + rowsPerPage, filteredSuppliers.length)} of{" "}
            {filteredSuppliers.length} suppliers
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 disabled:opacity-40"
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
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 disabled:opacity-40"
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
                Delete Supplier
              </h2>

              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    supplier: null,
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
                {deleteModal.supplier?.supplierName}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() =>
                  setDeleteModal({
                    isOpen: false,
                    supplier: null,
                  })
                }
                className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteSupplier}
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

export default SuppliersPage;