"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { Eye, EyeOff, Pill, UserPlus } from "lucide-react";

const SignupPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    pharmacyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error("Full name is required");
      return;
    }

    if (!formData.pharmacyName.trim()) {
      toast.error("Pharmacy name is required");
      return;
    }

    if (!formData.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!formData.password.trim()) {
      toast.error("Password is required");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("pharmaUsers")) || [];

    const userAlreadyExists = savedUsers.some(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
    );

    if (userAlreadyExists) {
      toast.error("User already exists with this email");
      return;
    }

    const newUser = {
      id: Date.now(),
      fullName: formData.fullName,
      pharmacyName: formData.pharmacyName,
      email: formData.email,
      password: formData.password,
      role: "Super Admin",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "pharmaUsers",
      JSON.stringify([...savedUsers, newUser]),
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: newUser.id,
        fullName: newUser.fullName,
        pharmacyName: newUser.pharmacyName,
        email: newUser.email,
        role: newUser.role,
      }),
    );

    localStorage.setItem("isLoggedIn", "true");

    const defaultSettings = {
      pharmacyProfile: {
        pharmacyName: formData.pharmacyName,
        phoneNumber: "",
        emailAddress: formData.email,
        licenseNumber: "",
        logo: "",
      },
      businessInfo: {
        businessType: "Proprietorship",
        taxNumber: "",
        address: "",
        city: "",
        state: "",
        pinCode: "",
      },
      profileSettings: {
        fullName: formData.fullName,
        email: formData.email,
        role: "Super Admin",
        language: "English (India)",
        dateFormat: "DD MMM YYYY",
        timeZone: "(GMT+05:30) Asia/Kolkata",
        avatar: "",
      },
      inventoryRules: {
        lowStockThreshold: 50,
        expiryAlertWindow: 30,
        autoDeductStock: true,
        preventNegativeStock: true,
        batchTrackingRequired: true,
      },
      billingPreferences: {
        currency: "INR (₹) - Indian Rupee",
        taxRate: 12,
        roundOff: "Round to nearest paise",
        showTaxInInvoice: true,
        printBusinessDetails: true,
      },
      notifications: {
        lowStock: {
          email: true,
          sms: true,
          inApp: true,
        },
        expiryAlerts: {
          email: true,
          sms: false,
          inApp: true,
        },
        newSales: {
          email: false,
          sms: true,
          inApp: true,
        },
        supplierUpdates: {
          email: true,
          sms: false,
          inApp: true,
        },
        systemUpdates: {
          email: true,
          sms: true,
          inApp: true,
        },
      },
      security: {
        twoFactorEnabled: false,
      },
    };

    localStorage.setItem("isLoggedIn", "true");

    toast.success("Account created successfully!");

    setTimeout(() => {
      router.replace("/");
    }, 500);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
        <div className="hidden bg-emerald-600 p-10 text-white lg:block">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Pill size={26} />
            </div>
            <h1 className="text-2xl font-bold">Pharma Stock</h1>
          </div>

          <div className="mt-24">
            <h2 className="text-4xl font-bold leading-tight">
              Manage your pharmacy inventory with ease.
            </h2>
            <p className="mt-5 text-sm leading-6 text-emerald-50">
              Track medicines, suppliers, sales, invoices and reports from one
              clean dashboard.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Create Account
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Sign up to start managing your pharmacy.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <InputField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            <InputField
              label="Pharmacy Name"
              name="pharmacyName"
              value={formData.pharmacyName}
              onChange={handleChange}
              placeholder="Enter pharmacy name"
            />

            <InputField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="h-11 w-full rounded-lg border border-slate-200 px-4 pr-11 text-sm outline-none focus:border-emerald-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <UserPlus size={18} />
              Sign Up
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-emerald-600">
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignupPage;

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-slate-200 px-4 text-sm outline-none focus:border-emerald-500"
      />
    </div>
  );
};
