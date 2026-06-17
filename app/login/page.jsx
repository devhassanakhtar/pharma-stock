"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { Eye, EyeOff, LogIn, Pill } from "lucide-react";

const LoginPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!formData.password.trim()) {
      toast.error("Password is required");
      return;
    }

    const savedUsers = JSON.parse(localStorage.getItem("pharmaUsers")) || [];

    const foundUser = savedUsers.find(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.password === formData.password,
    );

    if (!foundUser) {
      toast.error("Invalid email or password");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");

    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        id: foundUser.id,
        fullName: foundUser.fullName,
        pharmacyName: foundUser.pharmacyName,
        email: foundUser.email,
        role: foundUser.role || "Super Admin",
      }),
    );

    toast.success("Login successful!");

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
              Welcome back to your pharmacy dashboard.
            </h2>
            <p className="mt-5 text-sm leading-6 text-emerald-50">
              Login to continue managing medicines, sales, suppliers and
              reports.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Login</h1>
            <p className="mt-2 text-sm text-slate-500">
              Enter your credentials to access dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className="h-11 w-full rounded-lg border border-slate-200 px-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>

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

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <LogIn size={18} />
              Login
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-emerald-600">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
