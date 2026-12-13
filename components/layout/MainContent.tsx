"use client";

import React from "react";
import { useLayout, useTranslation } from "@/context/LayoutContext";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

export function MainContent({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed, toggleSidebar } = useLayout();
  const t = useTranslation();

  return (
    <main
      id="top"
      className={`flex-1 flex justify-center w-full transition-[padding] duration-300 ${
        sidebarCollapsed ? "lg:pl-20" : "lg:pl-64 2xl:pl-72"
      }`}
    >
      <div className="w-full max-w-6xl px-3 sm:px-5 lg:px-5 2xl:px-6 pt-6 sm:pt-8 pb-28 lg:pb-8 space-y-6 2xl:space-y-8">
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={toggleSidebar}
            className="p-2 rounded-lg transition-colors hover:bg-[var(--bg-pill)] cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
            title={t(sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar")}
            aria-label={t(sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar")}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>
        <div className="space-y-10 2xl:space-y-12">
          {children}
        </div>
      </div>
    </main>
  );
}
