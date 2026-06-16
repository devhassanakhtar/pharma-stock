"use client";

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  LayoutDashboard,
  Pill,
  User2,
  Package,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Medicines", url: "/medicines", icon: Pill },
  { title: "Suppliers", url: "/suppliers", icon: Users },
  { title: "Stock", url: "/stock", icon: Package },
  { title: "Sales", url: "/sales", icon: ShoppingCart },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
];

const AppSidebar = () => {
  const pathname = usePathname();
  const { toggleSidebar } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-4 group-data-[collapsible=icon]:px-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <button
              type="button"
              onClick={toggleSidebar}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-emerald-600 text-white transition hover:bg-emerald-700 group-data-[collapsible=icon]:h-9 group-data-[collapsible=icon]:w-9 cursor-pointer"
            >
              <Pill className="h-6 w-6 group-data-[collapsible=icon]:h-5 group-data-[collapsible=icon]:w-5" />
            </button>

            <div className="group-data-[collapsible=icon]:hidden">
              <h2 className="text-sm font-bold text-slate-900">PharmaStock</h2>
              <p className="text-xs text-slate-400">Inventory System</p>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="font-medium">
            Main Menu
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      isActive={isActive}
                      render={
                        <Link
                          href={item.url}
                          className={`flex h-11 w-full items-center gap-3 rounded-xl px-3 overflow-hidden transition-all ${
                            isActive
                              ? "!text-emerald-600 hover:!bg-emerald-50"
                              : "!text-slate-500 hover:!bg-emerald-50"
                          } group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0`}
                        />
                      }
                    >
                      <Icon
                        size={18}
                        className={`shrink-0 ${isActive ? "text-emerald-600" : "text-slate-400"}`}
                      />

                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 py-4 group-data-[collapsible=icon]:px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="h-11 rounded-xl group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:justify-center hover:!bg-emerald-50 cursor-pointer active:bg-emerald-700">
              <User2 size={18} className="shrink-0" />
              <span className="group-data-[collapsible=icon]:hidden ">
                Admin
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
