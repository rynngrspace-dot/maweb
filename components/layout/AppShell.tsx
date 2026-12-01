"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { MainContent } from "@/components/layout/MainContent";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { Sidebar } from "@/components/layout/Sidebar";

const FULLSCREEN_PATHS = [
  "/playground/game",
  "/playground/game/snake",
  "/playground/game/puzzle",
  "/playground/tools",
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (FULLSCREEN_PATHS.includes(pathname)) {
    return <>{children}</>;
  }

  return (
    <>
      <MobileHeader />
      <div className="flex min-h-screen w-full">
        <Sidebar />
        <MainContent>
          {children}
          <GlobalFooter />
        </MainContent>
      </div>
      <MobileBottomNav />
    </>
  );
}
