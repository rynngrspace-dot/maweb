"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Cpu, FlaskConical, FolderGit2, Mail } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { useTranslation } from "@/context/LayoutContext";

const ICONS: Record<string, React.ReactNode> = {
  FolderGit2: <FolderGit2 className="h-5 w-5" />,
  Briefcase: <Briefcase className="h-5 w-5" />,
  Cpu: <Cpu className="h-5 w-5" />,
  FlaskConical: <FlaskConical className="h-5 w-5" />,
  Mail: <Mail className="h-5 w-5" />,
};

export function MobileBottomNav() {
  const pathname = usePathname();
  const t = useTranslation();

  return (
    <nav
      aria-label={t("Navigation")}
      className="lg:hidden fixed inset-x-0 bottom-0 z-30 grid grid-flow-col auto-cols-fr gap-1 px-2 pt-2"
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "0 -1px 0 var(--bg-pill)",
        paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))",
      }}
    >
      {NAVIGATION_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className="flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[10px] font-medium transition-colors"
            style={{
              backgroundColor: isActive ? "var(--bg-pill-active)" : "transparent",
              color: isActive ? "var(--accent)" : "var(--text-secondary)",
            }}
          >
            <span aria-hidden="true">{ICONS[item.icon]}</span>
            <span className="max-w-full truncate">{t(item.name)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
