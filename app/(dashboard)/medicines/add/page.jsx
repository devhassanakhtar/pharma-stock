"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  PackagePlus,
  Pill,
  Save,
  UploadCloud,
  CircleCheck,
  Info,
  PlusCircle,
  Lock,
  X,
} from "lucide-react";

const AddMedicinePage = () => {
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
  const [message, setMessage] = useState("");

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

  const purchasePrice = Number(formData.purchasePrice);
  const sellingPrice = Number(formData.sellingPrice);
  const quantity = Number(formData.quantity);
  const minimumStock = Number(formData.minimumStock);

  const expectedMargin =
    formData.purchasePrice && formData.sellingPrice
      ? sellingPrice - purchasePrice
      : null;

  const expectedMarginPercentage =
    purchasePrice > 0 && sellingPrice > 0
      ? (((sellingPrice - purchasePrice) / purchasePrice) * 100).toFixed(1)
      : null;

  const stockStatus = () => {
    if (!formData.quantity || !formData.minimumStock) {
      return {
        label: "Unknown",
        className: "bg-orange-50 text-orange-500",
      };
    }

    if (quantity <= 0) {
      return {
        label: "Out of Stock",
        className: "bg-red-50 text-red-500",
      };
    }

    if (quantity <= minimumStock) {
      return {
        label: "Low Stock",
        className: "bg-yellow-50 text-yellow-600",
      };
    }

    return {
      label: "In Stock",
      className: "bg-emerald-50 text-emerald-600",
    };
  };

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

    if (
      formData.purchasePrice &&
      formData.sellingPrice &&
      Number(formData.sellingPrice) <= Number(formData.purchasePrice)
    ) {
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

    const batchAlreadyExists = savedMedicines.some(
      (medicine) =>
        medicine.batchNumber?.toLowerCase() ===
        formData.batchNumber.toLowerCase(),
    );

    if (batchAlreadyExists) {
      newErrors.batchNumber = "This batch number already exists.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const saveMedicine = () => {
    const savedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    const newMedicine = {
      id: Date.now(),
      ...formData,
      quantity: Number(formData.quantity),
      minimumStock: Number(formData.minimumStock),
      purchasePrice: Number(formData.purchasePrice),
      sellingPrice: Number(formData.sellingPrice),
      expectedMargin,
      expectedMarginPercentage,
      stockStatus: stockStatus().label,
      createdAt: new Date().toLocaleDateString(),
    };

    const updatedMedicines = [...savedMedicines, newMedicine];

    localStorage.setItem("medicines", JSON.stringify(updatedMedicines));

    return newMedicine;
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setImagePreview("");
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("");

    const isValid = validateForm();

    if (!isValid) return;

    saveMedicine();

    setMessage("Medicine saved successfully!");

    setTimeout(() => {
      router.push("/medicines");
    }, 700);
  };

  const handleSaveAndAddAnother = () => {
    setMessage("");

    const isValid = validateForm();

    if (!isValid) return;

    saveMedicine();
    resetForm();

    setMessage("Medicine saved successfully! Add another medicine.");
  };

  const currentStockStatus = stockStatus();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Add Medicine</h1>
        <p className="mt-1 text-sm text-slate-500">
          Add a new medicine to your inventory with accurate details.
        </p>
      </div>

      {message && (
        <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-700">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[70%_28%]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <PackagePlus size={18} />
                </div>
                <h2 className="font-semibold text-slate-900">
                  Medicine Information
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <InputField
                  label="Medicine Name"
                  name="medicineName"
                  value={formData.medicineName}
                  onChange={handleChange}
                  placeholder="Enter medicine name"
                  error={errors.medicineName}
                  required
                />

                <InputField
                  label="Generic Name"
                  name="genericName"
                  value={formData.genericName}
                  onChange={handleChange}
                  placeholder="Enter generic name"
                  error={errors.genericName}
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
                  placeholder="Enter batch number"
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
                  placeholder="Enter quantity"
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
                  placeholder="Enter minimum stock"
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
                  placeholder="Enter purchase price"
                  error={errors.purchasePrice}
                  required
                />

                <InputField
                  label="Selling Price (₨)"
                  name="sellingPrice"
                  type="number"
                  value={formData.sellingPrice}
                  onChange={handleChange}
                  placeholder="Enter selling price"
                  error={errors.sellingPrice}
                  required
                />

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Expected Margin
                  </label>
                  <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    <span>
                      {expectedMargin !== null
                        ? `₨ ${expectedMargin} ${
                            expectedMarginPercentage
                              ? `(${expectedMarginPercentage}%)`
                              : ""
                          }`
                        : "—"}
                    </span>
                    <Lock size={15} className="ml-auto text-slate-400" />
                  </div>
                </div>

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
                    placeholder="Enter description or additional notes about this medicine"
                    rows={3}
                    className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <label className="mb-4 block text-sm font-semibold text-slate-800">
                Upload Medicine Image{" "}
                <span className="font-normal text-slate-500">(Optional)</span>
              </label>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
                        Drag & drop an image here, or
                      </p>

                      <label className="mt-3 cursor-pointer rounded-lg bg-emerald-50 px-5 py-2 text-sm font-medium text-emerald-600">
                        Browse Files
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/jpg"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>

                      <p className="mt-3 text-xs text-slate-400">
                        JPG, PNG up to 2MB
                      </p>
                    </>
                  )}

                  {errors.image && (
                    <p className="mt-2 text-xs text-red-500">{errors.image}</p>
                  )}
                </div>

                <div className="flex flex-col justify-center space-y-4 text-sm text-slate-600">
                  <p className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    Add a clear image of the medicine for easy identification.
                  </p>
                  <p className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    Recommended size: 600 x 600 px
                  </p>
                  <p className="flex gap-2">
                    <span className="text-emerald-500">•</span>
                    Supports JPG, PNG formats up to 2MB.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <PackagePlus size={18} />
                </div>
                <h2 className="font-semibold text-slate-900">
                  Medicine Preview
                </h2>
              </div>

              <div className="flex items-center gap-5 border-b border-slate-200 pb-5">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-emerald-50">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Medicine"
                      className="h-28 w-28 rounded-full object-cover"
                    />
                  ) : (
                    <Pill size={52} className="rotate-45 text-emerald-600" />
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {formData.medicineName || "Medicine Name"}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {formData.genericName || "Generic Name"}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                    {formData.category || "Category"}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="mb-4 font-semibold text-slate-900">
                  Inventory Preview
                </h3>

                <div className="space-y-4 text-sm">
                  <PreviewRow
                    label="Quantity"
                    value={`${formData.quantity || 0} Units`}
                  />

                  <PreviewRow
                    label="Minimum Stock"
                    value={`${formData.minimumStock || 0} Units`}
                  />

                  <div className="flex justify-between">
                    <span className="text-slate-500">Stock Status</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${currentStockStatus.className}`}
                    >
                      {currentStockStatus.label}
                    </span>
                  </div>

                  <PreviewRow
                    label="Expected Margin"
                    value={
                      expectedMargin !== null
                        ? `₨ ${expectedMargin} ${
                            expectedMarginPercentage
                              ? `(${expectedMarginPercentage}%)`
                              : ""
                          }`
                        : "—"
                    }
                  />
                </div>

                <div className="mt-5 flex gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-600">
                  <Info size={17} />
                  <p>
                    Stock status and margin are calculated automatically from
                    your entered data.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-600">
                  <Info size={18} />
                </div>
                <h2 className="font-semibold text-slate-900">Quick Tips</h2>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <Tip text="Ensure batch number is unique." />
                <Tip text="Set a minimum stock to avoid stockouts." />
                <Tip text="Keep expiry dates updated." />
                <Tip text="Upload a clear image for quick identification." />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => router.push("/medicines")}
            className="rounded-lg border border-slate-200 bg-white px-8 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSaveAndAddAnother}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-8 py-3 text-sm font-medium text-emerald-600 hover:bg-emerald-50"
          >
            <PlusCircle size={17} />
            Save & Add Another
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-8 py-3 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <Save size={17} />
            Save Medicine
          </button>
        </div>
      </form>
    </main>
  );
};

export default AddMedicinePage;

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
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
            placeholder={placeholder}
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
          placeholder={placeholder}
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
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-500 outline-none focus:border-emerald-500"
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
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-700">{value}</span>
    </div>
  );
};

const Tip = ({ text }) => {
  return (
    <p className="flex gap-3">
      <CircleCheck size={17} className="shrink-0 text-emerald-600" />
      {text}
    </p>
  );
};
