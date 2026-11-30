"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS, SOCIAL_LINKS } from "@/data/navigation";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";
import { useLayout, useTranslation } from "@/context/LayoutContext";
import {
  User,
  FolderGit2,
  Briefcase,
  Cpu,
  Mail,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";

// Icon mapping helper
const ICONS: Record<string, React.ReactNode> = {
  User: <User className="w-4 h-4" />,
  FolderGit2: <FolderGit2 className="w-4 h-4" />,
  Briefcase: <Briefcase className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Mail: <Mail className="w-4 h-4" />,
  Github: <GithubIcon className="w-4 h-4" />,
  Linkedin: <LinkedinIcon className="w-4 h-4" />,
  Twitter: <TwitterIcon className="w-4 h-4" />,
};

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, language, setLanguage } = useLayout();
  const t = useTranslation();

  return (
    <aside
      className={`hidden lg:flex fixed left-0 top-0 bottom-0 flex-col justify-between z-40 select-none overflow-y-auto transition-[width] duration-300 ${
        sidebarCollapsed ? "w-20" : "w-72"
      }`}
      style={{
        backgroundColor: "var(--bg-sidebar)",
      }}
    >
      {/* Top Profile / Identity Section */}
      <div className={`${sidebarCollapsed ? "p-3" : "p-6"} pb-2 space-y-6 pt-7`}>
        <div className="space-y-4">
          {/* Avatar and status */}
          <div className={`flex min-h-10 ${sidebarCollapsed ? "justify-center" : "items-center justify-between"}`}>
            <Link href="/" className="relative group flex items-center gap-2">
              <Image
                src="/assets/icons/r.gif"
                alt=""
                width={32}
                height={32}
                unoptimized
                className={`shrink-0 rounded-md object-contain ${sidebarCollapsed ? "h-10 w-10" : "h-8 w-8"}`}
              />
              {!sidebarCollapsed && (
                <h2 style={{ color: "var(--text-primary)" }}>
                  {PERSONAL_INFO.name}
                </h2>
              )}
            </Link>

            {/* Quick status pill without borders */}
            {!sidebarCollapsed && (
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium"
                style={{
                  backgroundColor: "var(--bg-pill)",
                  color: "var(--text-secondary)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-ping"
                  style={{ backgroundColor: "var(--status-dot)" }}
                />
                <span>{t("Available")}</span>
              </div>
            )}
          </div>

          {!sidebarCollapsed && (
            <p
              className="text-xs font-medium leading-relaxed mt-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              {t(PERSONAL_INFO.title)}
            </p>
          )}
        </div>

        {/* Navigation Menu Links */}
        <nav className="space-y-1 pt-2">
          {!sidebarCollapsed && (
            <div className="px-3 pb-1.5">
              <span
                className="text-[10px] uppercase font-semibold tracking-wider opacity-60"
                style={{ color: "var(--text-muted)" }}
              >
                {t("Navigation")}
              </span>
            </div>
          )}

          {NAVIGATION_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 relative ${isActive
                  ? "font-semibold shadow-xs"
                  : "hover:opacity-100 opacity-75"
                  }`}
                style={{
                  backgroundColor: isActive
                    ? "var(--bg-pill-active)"
                    : "transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                {/* Active left indicator bar */}
                {isActive && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                )}

                <div className={`flex items-center ${sidebarCollapsed ? "justify-center w-full" : "gap-3"}`}>
                  <span
                    className={`transition-colors duration-200 ${isActive ? "" : "group-hover:scale-110"
                      }`}
                    style={{
                      color: isActive ? "var(--accent)" : "currentColor",
                    }}
                  >
                    {ICONS[item.icon] || <Sparkles className="w-4 h-4" />}
                  </span>
                  {!sidebarCollapsed && <span>{t(item.name)}</span>}
                </div>

                {item.badge && !sidebarCollapsed && (
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? "var(--badge-bg)"
                        : "var(--bg-pill)",
                      color: isActive
                        ? "var(--badge-text)"
                        : "var(--text-muted)",
                    }}
                  >
                    {t(item.badge)}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2">
          {!sidebarCollapsed && (
            <div
              className="px-3 text-[10px] uppercase font-semibold tracking-wider opacity-60"
              style={{ color: "var(--text-muted)" }}
            >
              {t("Connect")}
            </div>
          )}

          <div className="flex flex-col gap-1">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 rounded-lg transition-colors hover:bg-[var(--bg-pill)] ${
                  sidebarCollapsed ? "justify-center p-2.5" : "px-3 py-2"
                }`}
                style={{
                  color: "var(--text-secondary)",
                }}
                title={link.name}
              >
                {ICONS[link.icon] || <ArrowUpRight className="w-4 h-4" />}
                {!sidebarCollapsed && <span className="text-xs">{t(link.name)}</span>}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`${sidebarCollapsed ? "p-3" : "p-6"} pt-3`}>
        <div className={`flex ${sidebarCollapsed ? "flex-col items-center gap-3" : "items-center justify-between"}`}>
          <div>
            {!sidebarCollapsed && (
              <span
                className="block px-3 text-[10px] uppercase font-semibold tracking-wider opacity-60 mb-2"
                style={{ color: "var(--text-muted)" }}
              >
                {t("Bahasa")}
              </span>
            )}
            <div className="flex items-center gap-1 px-3">
              {(["IDN", "ENG"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLanguage(option)}
                  className="rounded-md px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: language === option ? "var(--bg-pill-active)" : "transparent",
                    color: language === option ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                  aria-pressed={language === option}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
