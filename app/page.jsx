import { Bell, ChevronDown, Search } from "lucide-react";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DashboardStats from "@/components/dashboardStats";
import DashboardCharts from "@/components/dashboardCharts";
import DashboardTables from "@/components/dashboardTables";

const Page = () => {
  return (
    <>
    <header className="flex w-full flex-col gap-3 border-b border-slate-200 bg-white px-4 py-3 md:h-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-0">
      {/* Top Row */}
      <div className="flex w-full items-center justify-between md:w-auto">
        <h1 className="text-sm font-semibold text-slate-900">Dashboard</h1>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 md:hidden">
          <button className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-slate-100">
            <Bell size={18} className="text-slate-600" />

            <span className="absolute right-1.5 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
              3
            </span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-100">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  Billing
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Right Side Desktop + Search */}
      <div className="flex w-full items-center gap-4 md:w-auto md:gap-6">
        {/* Search */}
        <div className="flex h-10 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 md:w-[440px]">
          <label htmlFor="search">
            <Search size={18} className="cursor-pointer text-slate-400" />
          </label>

          <input
            type="search"
            id="search"
            placeholder="Search medicines, suppliers, invoices..."
            className="w-full bg-transparent text-xs text-slate-600 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Desktop Bell */}
        <button className="relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100 md:flex">
          <Bell size={18} className="text-slate-600" />

          <span className="absolute right-1.5 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            3
          </span>
        </button>

        {/* Desktop Profile */}
        <div className="hidden md:block">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 px-3 py-0.5 hover:bg-gray-100">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>

              <div className="flex flex-col">
                <h3 className="text-sm font-bold">Admin</h3>
                <span className="text-xs text-gray-400">Super Admin</span>
              </div>

              <ChevronDown size={15} className="text-gray-500" />
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  Billing
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
    <DashboardStats/>
    <DashboardCharts/>
    <DashboardTables/>
    </>
  );
};

export default Page;