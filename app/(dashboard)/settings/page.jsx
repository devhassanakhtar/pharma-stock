"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Camera,
  UploadCloud,
  Building2,
  User,
  PackageCheck,
  Bell,
  ReceiptText,
  Database,
  ShieldCheck,
  Lock,
  Trash2,
  Download,
  RefreshCcw,
  Save,
} from "lucide-react";

const defaultSettings = {
  pharmacyProfile: {
    pharmacyName: "PharmaLife Pharmacy",
    phoneNumber: "+91 98765 43210",
    emailAddress: "contact@pharmalife.in",
    licenseNumber: "LIC/PH/2025/12345",
    logo: "",
  },
  businessInfo: {
    businessType: "Proprietorship",
    taxNumber: "27ABCDE1234F1Z5",
    address:
      "123, Health Street, Andheri West, Mumbai, Maharashtra - 400058, India",
    city: "Mumbai",
    state: "Maharashtra",
    pinCode: "400058",
  },
  profileSettings: {
    fullName: "Admin",
    email: "admin@pharmalife.in",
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

const SettingsPage = () => {
  const [settings, setSettings] = useState(defaultSettings);

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("pharmaSettings"));
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (savedSettings) {
      setSettings(savedSettings);
    } else {
      const initialSettings = {
        ...defaultSettings,
        pharmacyProfile: {
          ...defaultSettings.pharmacyProfile,
          pharmacyName:
            currentUser?.pharmacyName ||
            defaultSettings.pharmacyProfile.pharmacyName,
          emailAddress:
            currentUser?.email || defaultSettings.pharmacyProfile.emailAddress,
        },
        profileSettings: {
          ...defaultSettings.profileSettings,
          fullName:
            currentUser?.fullName || defaultSettings.profileSettings.fullName,
          email: currentUser?.email || defaultSettings.profileSettings.email,
          role: currentUser?.role || defaultSettings.profileSettings.role,
        },
      };

      setSettings(initialSettings);
      localStorage.setItem("pharmaSettings", JSON.stringify(initialSettings));
    }
  }, []);

  const updateNestedValue = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const updateNotificationValue = (notificationType, channel, value) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [notificationType]: {
          ...prev.notifications[notificationType],
          [channel]: value,
        },
      },
    }));
  };

  const saveSettings = (sectionName = "Settings") => {
    localStorage.setItem("pharmaSettings", JSON.stringify(settings));

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        fullName: settings.profileSettings.fullName,
        email: settings.profileSettings.email,
        pharmacyName: settings.pharmacyProfile.pharmacyName,
        role: settings.profileSettings.role,
      };

      localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    }

    toast.success(`${sectionName} saved successfully!`);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const maxSize = 2 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("Logo size must be less than 2MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      updateNestedValue("pharmacyProfile", "logo", reader.result);
      toast.success("Logo uploaded successfully!");
    };

    reader.readAsDataURL(file);
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const maxSize = 2 * 1024 * 1024;

    if (file.size > maxSize) {
      toast.error("Avatar size must be less than 2MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      updateNestedValue("profileSettings", "avatar", reader.result);
      toast.success("Profile photo uploaded successfully!");
    };

    reader.readAsDataURL(file);
  };

  const handleExportData = () => {
    const data = {
      medicines: JSON.parse(localStorage.getItem("medicines")) || [],
      suppliers: JSON.parse(localStorage.getItem("suppliers")) || [],
      salesInvoices: JSON.parse(localStorage.getItem("salesInvoices")) || [],
      settings,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "pharma-stock-backup.json";
    link.click();

    URL.revokeObjectURL(url);

    toast.success("Data exported successfully!");
  };

  const handleClearCache = () => {
    sessionStorage.clear();
    toast.success("Cache cleared successfully!");
  };

  const handleResetSettings = () => {
    setSettings(defaultSettings);
    localStorage.setItem("pharmaSettings", JSON.stringify(defaultSettings));
    toast.success("Settings reset successfully!");
  };

  const handleChangePassword = () => {
    toast.info("Password change feature can be connected with backend later.");
  };

  const handleTwoFactor = () => {
    updateNestedValue(
      "security",
      "twoFactorEnabled",
      !settings.security.twoFactorEnabled,
    );

    toast.success(
      settings.security.twoFactorEnabled
        ? "Two-factor authentication disabled!"
        : "Two-factor authentication enabled!",
    );
  };

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your pharmacy profile, preferences, notifications and system
          rules.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <SettingsCard
          title="Pharmacy Profile"
          desc="Update your pharmacy identity and contact details."
          icon={Building2}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
            {/* Left Logo Section */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Pharmacy Logo
              </label>

              <div className="flex h-[180px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center">
                {settings.pharmacyProfile.logo ? (
                  <img
                    src={settings.pharmacyProfile.logo}
                    alt="Pharmacy Logo"
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                ) : (
                  <>
                    <Building2 size={38} className="text-emerald-600" />

                    <h3 className="mt-3 max-w-full truncate text-lg font-bold text-emerald-600">
                      {settings.pharmacyProfile.pharmacyName ||
                        "PharmaLife Pharmacy"}
                    </h3>

                    <p className="mt-1 text-[10px] tracking-[0.25em] text-slate-400">
                      PHARMACY
                    </p>
                  </>
                )}

                <label className="mt-4 flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                  <UploadCloud size={15} />
                  Change Logo
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="mt-2 text-[11px] text-slate-400">
                JPG, PNG or SVG. Max 2MB.
              </p>
            </div>

            {/* Right Form Section */}
            <div className="space-y-4">
              <InputField
                label="Pharmacy Name"
                value={settings.pharmacyProfile.pharmacyName}
                onChange={(e) =>
                  updateNestedValue(
                    "pharmacyProfile",
                    "pharmacyName",
                    e.target.value,
                  )
                }
              />

              <InputField
                label="Phone Number"
                value={settings.pharmacyProfile.phoneNumber}
                onChange={(e) =>
                  updateNestedValue(
                    "pharmacyProfile",
                    "phoneNumber",
                    e.target.value,
                  )
                }
              />

              <InputField
                label="Email Address"
                value={settings.pharmacyProfile.emailAddress}
                onChange={(e) =>
                  updateNestedValue(
                    "pharmacyProfile",
                    "emailAddress",
                    e.target.value,
                  )
                }
              />

              <InputField
                label="License Number"
                value={settings.pharmacyProfile.licenseNumber}
                onChange={(e) =>
                  updateNestedValue(
                    "pharmacyProfile",
                    "licenseNumber",
                    e.target.value,
                  )
                }
              />

              <div className="flex justify-end pt-1">
                <SaveButton onClick={() => saveSettings("Pharmacy profile")} />
              </div>
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="Business Information"
          desc="Manage your business registration and tax details."
          icon={ReceiptText}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectField
              label="Business Type"
              value={settings.businessInfo.businessType}
              onChange={(e) =>
                updateNestedValue(
                  "businessInfo",
                  "businessType",
                  e.target.value,
                )
              }
              options={["Proprietorship", "Partnership", "Private Limited"]}
            />

            <InputField
              label="Tax Number (GSTIN)"
              value={settings.businessInfo.taxNumber}
              onChange={(e) =>
                updateNestedValue("businessInfo", "taxNumber", e.target.value)
              }
            />

            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Address
              </label>
              <textarea
                value={settings.businessInfo.address}
                onChange={(e) =>
                  updateNestedValue("businessInfo", "address", e.target.value)
                }
                rows={3}
                className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            <InputField
              label="City"
              value={settings.businessInfo.city}
              onChange={(e) =>
                updateNestedValue("businessInfo", "city", e.target.value)
              }
            />

            <SelectField
              label="State"
              value={settings.businessInfo.state}
              onChange={(e) =>
                updateNestedValue("businessInfo", "state", e.target.value)
              }
              options={["Maharashtra", "Punjab", "Delhi", "Karnataka", "Sindh"]}
            />

            <InputField
              label="PIN Code"
              value={settings.businessInfo.pinCode}
              onChange={(e) =>
                updateNestedValue("businessInfo", "pinCode", e.target.value)
              }
            />

            <div className="md:col-span-2">
              <SaveButton
                onClick={() => saveSettings("Business information")}
              />
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="User / Profile Settings"
          desc="Manage your account and personal preferences."
          icon={User}
        >
          <div className="mb-4 flex justify-end">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-2xl font-bold text-slate-600">
                {settings.profileSettings.avatar ? (
                  <img
                    src={settings.profileSettings.avatar}
                    alt="Avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  settings.profileSettings.fullName?.charAt(0)?.toUpperCase() ||
                  "A"
                )}
              </div>

              <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm">
                <Camera size={15} />
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Full Name"
              value={settings.profileSettings.fullName}
              onChange={(e) =>
                updateNestedValue("profileSettings", "fullName", e.target.value)
              }
            />

            <InputField
              label="Email"
              value={settings.profileSettings.email}
              onChange={(e) =>
                updateNestedValue("profileSettings", "email", e.target.value)
              }
            />

            <InputField
              label="Role"
              value={settings.profileSettings.role}
              disabled
              onChange={() => {}}
            />

            <SelectField
              label="Language"
              value={settings.profileSettings.language}
              onChange={(e) =>
                updateNestedValue("profileSettings", "language", e.target.value)
              }
              options={["English (India)", "English (US)", "Urdu", "Hindi"]}
            />

            <SelectField
              label="Date Format"
              value={settings.profileSettings.dateFormat}
              onChange={(e) =>
                updateNestedValue(
                  "profileSettings",
                  "dateFormat",
                  e.target.value,
                )
              }
              options={[
                "DD MMM YYYY",
                "DD/MM/YYYY",
                "MM/DD/YYYY",
                "YYYY-MM-DD",
              ]}
            />

            <SelectField
              label="Time Zone"
              value={settings.profileSettings.timeZone}
              onChange={(e) =>
                updateNestedValue("profileSettings", "timeZone", e.target.value)
              }
              options={[
                "(GMT+05:30) Asia/Kolkata",
                "(GMT+05:00) Asia/Karachi",
                "(GMT+00:00) UTC",
              ]}
            />

            <div className="md:col-span-2">
              <SaveButton onClick={() => saveSettings("Profile settings")} />
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="Inventory Rules"
          desc="Set default rules for inventory management."
          icon={PackageCheck}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Low Stock Threshold"
              type="number"
              value={settings.inventoryRules.lowStockThreshold}
              onChange={(e) =>
                updateNestedValue(
                  "inventoryRules",
                  "lowStockThreshold",
                  e.target.value,
                )
              }
            />

            <InputField
              label="Expiry Alert Window"
              type="number"
              value={settings.inventoryRules.expiryAlertWindow}
              onChange={(e) =>
                updateNestedValue(
                  "inventoryRules",
                  "expiryAlertWindow",
                  e.target.value,
                )
              }
            />

            <div className="md:col-span-2 space-y-4">
              <ToggleRow
                title="Auto deduct stock on sale"
                desc="Automatically reduce stock when a sale is recorded."
                checked={settings.inventoryRules.autoDeductStock}
                onChange={() =>
                  updateNestedValue(
                    "inventoryRules",
                    "autoDeductStock",
                    !settings.inventoryRules.autoDeductStock,
                  )
                }
              />

              <ToggleRow
                title="Prevent negative stock"
                desc="Disallow stock quantity from going below zero."
                checked={settings.inventoryRules.preventNegativeStock}
                onChange={() =>
                  updateNestedValue(
                    "inventoryRules",
                    "preventNegativeStock",
                    !settings.inventoryRules.preventNegativeStock,
                  )
                }
              />

              <ToggleRow
                title="Batch tracking required"
                desc="Mandatory batch number for stock entry."
                checked={settings.inventoryRules.batchTrackingRequired}
                onChange={() =>
                  updateNestedValue(
                    "inventoryRules",
                    "batchTrackingRequired",
                    !settings.inventoryRules.batchTrackingRequired,
                  )
                }
              />

              <SaveButton onClick={() => saveSettings("Inventory rules")} />
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="Notifications"
          desc="Configure how you want to receive alerts and updates."
          icon={Bell}
        >
          <div className="space-y-4">
            <NotificationRow
              title="Low stock alerts"
              desc="Get notified when medicines reach low stock."
              data={settings.notifications.lowStock}
              onChange={(channel) =>
                updateNotificationValue(
                  "lowStock",
                  channel,
                  !settings.notifications.lowStock[channel],
                )
              }
            />

            <NotificationRow
              title="Expiry Alerts"
              desc="Get notified for medicines nearing expiry."
              data={settings.notifications.expiryAlerts}
              onChange={(channel) =>
                updateNotificationValue(
                  "expiryAlerts",
                  channel,
                  !settings.notifications.expiryAlerts[channel],
                )
              }
            />

            <NotificationRow
              title="New sale notifications"
              desc="Get notified for new sales."
              data={settings.notifications.newSales}
              onChange={(channel) =>
                updateNotificationValue(
                  "newSales",
                  channel,
                  !settings.notifications.newSales[channel],
                )
              }
            />

            <NotificationRow
              title="Supplier updates"
              desc="Get notified about supplier updates."
              data={settings.notifications.supplierUpdates}
              onChange={(channel) =>
                updateNotificationValue(
                  "supplierUpdates",
                  channel,
                  !settings.notifications.supplierUpdates[channel],
                )
              }
            />

            <NotificationRow
              title="System updates"
              desc="Important system and feature updates."
              data={settings.notifications.systemUpdates}
              onChange={(channel) =>
                updateNotificationValue(
                  "systemUpdates",
                  channel,
                  !settings.notifications.systemUpdates[channel],
                )
              }
            />

            <SaveButton onClick={() => saveSettings("Notifications")} />
          </div>
        </SettingsCard>

        <SettingsCard
          title="Billing Preferences"
          desc="Set your default billing and financial preferences."
          icon={ReceiptText}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SelectField
              label="Currency"
              value={settings.billingPreferences.currency}
              onChange={(e) =>
                updateNestedValue(
                  "billingPreferences",
                  "currency",
                  e.target.value,
                )
              }
              options={[
                "INR (₹) - Indian Rupee",
                "PKR (₨) - Pakistani Rupee",
                "USD ($) - US Dollar",
              ]}
            />

            <InputField
              label="Tax Rate (Default)"
              type="number"
              value={settings.billingPreferences.taxRate}
              onChange={(e) =>
                updateNestedValue(
                  "billingPreferences",
                  "taxRate",
                  e.target.value,
                )
              }
            />

            <SelectField
              label="Round Off"
              value={settings.billingPreferences.roundOff}
              onChange={(e) =>
                updateNestedValue(
                  "billingPreferences",
                  "roundOff",
                  e.target.value,
                )
              }
              options={["Round to nearest paise", "No round off"]}
            />

            <div className="md:col-span-2 space-y-4">
              <ToggleRow
                title="Show tax in invoice"
                desc="Display tax separately in invoices."
                checked={settings.billingPreferences.showTaxInInvoice}
                onChange={() =>
                  updateNestedValue(
                    "billingPreferences",
                    "showTaxInInvoice",
                    !settings.billingPreferences.showTaxInInvoice,
                  )
                }
              />

              <ToggleRow
                title="Print business details on invoice"
                desc="Include address and tax info in invoice print."
                checked={settings.billingPreferences.printBusinessDetails}
                onChange={() =>
                  updateNestedValue(
                    "billingPreferences",
                    "printBusinessDetails",
                    !settings.billingPreferences.printBusinessDetails,
                  )
                }
              />

              <SaveButton onClick={() => saveSettings("Billing preferences")} />
            </div>
          </div>
        </SettingsCard>

        <SettingsCard
          title="Data & System"
          desc="Manage your data and system preferences."
          icon={Database}
          className="xl:col-span-2"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <SystemAction
              icon={RefreshCcw}
              title="Backup & Restore"
              desc="Download backups or restore system data."
              buttonText="Manage"
              onClick={() => toast.info("Restore feature can be added later.")}
            />

            <SystemAction
              icon={Download}
              title="Export Data"
              desc="Export medicines, sales, and other data."
              buttonText="Export"
              onClick={handleExportData}
            />

            <SystemAction
              icon={Trash2}
              title="Clear Cache"
              desc="Improve performance by clearing cache."
              buttonText="Clear Now"
              onClick={handleClearCache}
            />
          </div>
        </SettingsCard>

        <SettingsCard
          title="Security"
          desc="Manage your password and account security."
          icon={ShieldCheck}
        >
          <div className="space-y-4">
            <SecurityRow
              icon={Lock}
              title="Change Password"
              desc="Update your account password regularly."
              buttonText="Change"
              onClick={handleChangePassword}
            />

            <SecurityRow
              icon={ShieldCheck}
              title="Two-Factor Authentication"
              desc="Add an extra layer of security to your account."
              buttonText={
                settings.security.twoFactorEnabled ? "Disable" : "Enable"
              }
              onClick={handleTwoFactor}
            />

            <button
              onClick={handleResetSettings}
              className="mt-3 rounded-lg border border-red-100 px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-50"
            >
              Reset Settings
            </button>
          </div>
        </SettingsCard>
      </section>
    </main>
  );
};

export default SettingsPage;

const SettingsCard = ({
  title,
  desc,
  icon: Icon,
  children,
  className = "",
}) => {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <Icon size={18} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-xs text-slate-500">{desc}</p>
        </div>
      </div>

      {children}
    </div>
  );
};

const InputField = ({
  label,
  value,
  onChange,
  type = "text",
  disabled = false,
}) => {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-500 disabled:bg-slate-50 disabled:text-slate-400"
      />
    </div>
  );
};

const SelectField = ({ label, value, onChange, options }) => {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-700">
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-600 outline-none focus:border-emerald-500"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
};

const SaveButton = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition hover:bg-emerald-700"
    >
      <Save size={16} />
      Save Changes
    </button>
  );
};

const ToggleRow = ({ title, desc, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{desc}</p>
      </div>

      <button
        type="button"
        onClick={onChange}
        className={`relative h-6 w-11 rounded-full transition ${
          checked ? "bg-emerald-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
};

const NotificationRow = ({ title, desc, data, onChange }) => {
  return (
    <div className="grid grid-cols-1 gap-3 border-b border-slate-100 pb-3 last:border-0 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{desc}</p>
      </div>

      <div className="flex gap-4 text-xs text-slate-600">
        {["email", "sms", "inApp"].map((channel) => (
          <label key={channel} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={data[channel]}
              onChange={() => onChange(channel)}
              className="accent-emerald-600"
            />
            {channel === "inApp" ? "In-App" : channel.toUpperCase()}
          </label>
        ))}
      </div>
    </div>
  );
};

const SystemAction = ({ icon: Icon, title, desc, buttonText, onClick }) => {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon size={18} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>

          <button
            onClick={onClick}
            className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

const SecurityRow = ({ icon: Icon, title, desc, buttonText, onClick }) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-500">
          <Icon size={18} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-500">{desc}</p>
        </div>
      </div>

      <button
        onClick={onClick}
        className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
      >
        {buttonText}
      </button>
    </div>
  );
};
