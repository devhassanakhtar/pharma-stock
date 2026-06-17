"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Pill,
  UploadCloud,
  X,
  Calendar,
} from "lucide-react";

const EditMedicinePage = () => {
  const params = useParams();
  const router = useRouter();

  const initialFormData = {
    medicineName: "",
    genericName: "",
    category: "",
    batchNumber: "",
    supplier: "",
    quantity: "",
    minimumStock: "",
    purchasePrice: "",
    sellingPrice: "",
    manufactureDate: "",
    expiryDate: "",
    description: "",
    image: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [imagePreview, setImagePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const selectedMedicine = savedMedicines.find(
      (item) => String(item.id) === String(params.id)
    );

    if (selectedMedicine) {
      setFormData({
        ...initialFormData,
        ...selectedMedicine,
      });

      setImagePreview(selectedMedicine.image || "");
    } else {
      setNotFound(true);
    }
  }, [params.id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 2 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Only JPG and PNG images are allowed.",
      }));
      return;
    }

    if (file.size > maxSize) {
      setErrors((prev) => ({
        ...prev,
        image: "Image size must be less than 2MB.",
      }));
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result);

      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview("");

    setFormData((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const getStockStatus = () => {
    const quantity = Number(formData.quantity || 0);
    const minimumStock = Number(formData.minimumStock || 0);

    if (formData.expiryDate) {
      const today = new Date();
      const expiry = new Date(formData.expiryDate);
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

      if (diffDays < 0) return "Expired";
      if (diffDays <= 30) return "Expiring Soon";
    }

    if (quantity <= 0) return "Out of Stock";
    if (minimumStock && quantity <= minimumStock) return "Low Stock";

    return "In Stock";
  };

  const purchasePrice = Number(formData.purchasePrice);
  const sellingPrice = Number(formData.sellingPrice);

  const expectedMargin =
    formData.purchasePrice && formData.sellingPrice
      ? sellingPrice - purchasePrice
      : 0;

  const expectedMarginPercentage =
    purchasePrice > 0 && sellingPrice > 0
      ? (((sellingPrice - purchasePrice) / purchasePrice) * 100).toFixed(1)
      : "0";

  const validateForm = () => {
    const newErrors = {};

    if (!formData.medicineName.trim()) {
      newErrors.medicineName = "Medicine name is required.";
    }

    if (!formData.category) {
      newErrors.category = "Category is required.";
    }

    if (!formData.batchNumber.trim()) {
      newErrors.batchNumber = "Batch number is required.";
    }

    if (!formData.supplier) {
      newErrors.supplier = "Supplier is required.";
    }

    if (!formData.quantity || Number(formData.quantity) < 0) {
      newErrors.quantity = "Valid quantity is required.";
    }

    if (!formData.minimumStock || Number(formData.minimumStock) < 0) {
      newErrors.minimumStock = "Valid minimum stock is required.";
    }

    if (!formData.purchasePrice || Number(formData.purchasePrice) <= 0) {
      newErrors.purchasePrice = "Valid purchase price is required.";
    }

    if (!formData.sellingPrice || Number(formData.sellingPrice) <= 0) {
      newErrors.sellingPrice = "Valid selling price is required.";
    }

    if (sellingPrice <= purchasePrice) {
      newErrors.sellingPrice =
        "Selling price should be greater than purchase price.";
    }

    if (!formData.manufactureDate) {
      newErrors.manufactureDate = "Manufacture date is required.";
    }

    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry date is required.";
    }

    if (
      formData.manufactureDate &&
      formData.expiryDate &&
      new Date(formData.expiryDate) <= new Date(formData.manufactureDate)
    ) {
      newErrors.expiryDate = "Expiry date should be after manufacture date.";
    }

    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const batchAlreadyExists = savedMedicines.some((medicine) => {
      const sameMedicine = String(medicine.id) === String(params.id);
      const existingBatch = medicine.batchNumber || "";
      const currentBatch = formData.batchNumber || "";

      return (
        !sameMedicine &&
        existingBatch.toLowerCase() === currentBatch.toLowerCase()
      );
    });

    if (batchAlreadyExists) {
      newErrors.batchNumber = "This batch number already exists.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleUpdateMedicine = (e) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const updatedMedicines = savedMedicines.map((medicine) => {
      if (String(medicine.id) === String(params.id)) {
        return {
          ...medicine,
          ...formData,
          quantity: Number(formData.quantity),
          minimumStock: Number(formData.minimumStock),
          purchasePrice: Number(formData.purchasePrice),
          sellingPrice: Number(formData.sellingPrice),
          expectedMargin,
          expectedMarginPercentage,
          stockStatus: getStockStatus(),
          updatedAt: new Date().toLocaleDateString(),
        };
      }

      return medicine;
    });

    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));

    router.push("/medicines");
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

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <h1 className="text-3xl font-bold text-slate-900">Edit Medicine</h1>
        <p className="mt-1 text-sm text-slate-500">
          Update medicine information in your inventory
        </p>
      </div>

      <form onSubmit={handleUpdateMedicine}>
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-[70%_28%]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 font-semibold text-slate-900">
              Medicine Information
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InputField
                label="Medicine Name"
                name="medicineName"
                value={formData.medicineName}
                onChange={handleChange}
                error={errors.medicineName}
                required
              />

              <InputField
                label="Generic Name"
                name="genericName"
                value={formData.genericName}
                onChange={handleChange}
              />

              <SelectField
                label="Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                error={errors.category}
                required
                options={[
                  "Tablet",
                  "Capsule",
                  "Syrup",
                  "Injection",
                  "Cream",
                  "Drops",
                  "Powder",
                ]}
              />

              <InputField
                label="Batch Number"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
                error={errors.batchNumber}
                required
              />

              <SelectField
                label="Supplier"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                error={errors.supplier}
                required
                options={[
                  "Medi Supply Co.",
                  "Health Pharma",
                  "Care Distributors",
                  "LifeCare Suppliers",
                ]}
              />

              <InputField
                label="Quantity"
                name="quantity"
                type="number"
                value={formData.quantity}
                onChange={handleChange}
                error={errors.quantity}
                required
                unit="Units"
              />

              <InputField
                label="Minimum Stock"
                name="minimumStock"
                type="number"
                value={formData.minimumStock}
                onChange={handleChange}
                error={errors.minimumStock}
                required
                unit="Units"
              />

              <InputField
                label="Purchase Price (₨)"
                name="purchasePrice"
                type="number"
                value={formData.purchasePrice}
                onChange={handleChange}
                error={errors.purchasePrice}
                required
              />

              <InputField
                label="Selling Price (₨)"
                name="sellingPrice"
                type="number"
                value={formData.sellingPrice}
                onChange={handleChange}
                error={errors.sellingPrice}
                required
              />

              <DateField
                label="Manufacture Date"
                name="manufactureDate"
                value={formData.manufactureDate}
                onChange={handleChange}
                error={errors.manufactureDate}
                required
              />

              <DateField
                label="Expiry Date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                error={errors.expiryDate}
                required
              />

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description / Notes
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-5 font-semibold text-slate-900">
                Medicine Preview
              </h2>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-emerald-50">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Medicine"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Pill size={58} className="rotate-45 text-emerald-600" />
                  )}
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {formData.medicineName || "Medicine Name"}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {formData.genericName || "Generic Name"}
                </p>

                <span className="mt-3 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                  {formData.category || "Category"}
                </span>

                <div className="mt-5 w-full rounded-xl bg-slate-50 p-4 text-left text-sm">
                  <PreviewRow
                    label="Quantity"
                    value={`${formData.quantity || 0} Units`}
                  />
                  <PreviewRow
                    label="Minimum Stock"
                    value={`${formData.minimumStock || 0} Units`}
                  />
                  <PreviewRow
                    label="Margin"
                    value={`₨${expectedMargin || 0} (${expectedMarginPercentage}%)`}
                  />
                  <PreviewRow label="Status" value={getStockStatus()} />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 font-semibold text-slate-900">
                Medicine Image
              </h2>

              <div className="relative flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center">
                {imagePreview ? (
                  <>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute right-3 top-3 rounded-full bg-red-50 p-1 text-red-500"
                    >
                      <X size={16} />
                    </button>

                    <img
                      src={imagePreview}
                      alt="Medicine Preview"
                      className="h-32 w-32 rounded-xl object-cover"
                    />
                  </>
                ) : (
                  <>
                    <UploadCloud size={36} className="mb-3 text-slate-500" />
                    <p className="text-sm text-slate-500">
                      Upload medicine image
                    </p>
                  </>
                )}

                <label className="mt-4 cursor-pointer rounded-lg bg-emerald-50 px-5 py-2 text-sm font-medium text-emerald-600">
                  Browse Files
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>

                {errors.image && (
                  <p className="mt-2 text-xs text-red-500">{errors.image}</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push("/medicines")}
            className="rounded-lg border border-slate-200 bg-white px-8 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <Save size={17} />
            Update Medicine
          </button>
        </div>
      </form>
    </main>
  );
};

export default EditMedicinePage;

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  error,
  required,
  unit,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {unit ? (
        <div className="flex">
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="w-full rounded-l-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
          />
          <span className="flex items-center rounded-r-lg border border-l-0 border-slate-200 px-4 text-sm text-slate-500">
            {unit}
          </span>
        </div>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
      )}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

const SelectField = ({
  label,
  name,
  value,
  onChange,
  error,
  required,
  options,
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-emerald-500"
      >
        <option value="">Select {label.toLowerCase()}</option>

        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

const DateField = ({ label, name, value, onChange, error, required }) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative">
        <input
          type="date"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
        />
        <Calendar
          size={16}
          className="pointer-events-none absolute right-4 top-3.5 text-slate-400"
        />
      </div>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

const PreviewRow = ({ label, value }) => {
  return (
    <div className="mb-3 flex justify-between last:mb-0">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value}</span>
    </div>
  );
};