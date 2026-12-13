"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/data/navigation";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";
import { useLayout, useTranslation } from "@/context/LayoutContext";
import {
  Menu,
  X,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";

const ICONS: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-4 h-4" />,
  Github: <GithubIcon className="w-4 h-4" />,
  Linkedin: <LinkedinIcon className="w-4 h-4" />,
  Twitter: <TwitterIcon className="w-4 h-4" />,
};

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLayout();
  const t = useTranslation();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        window.requestAnimationFrame(() => triggerRef.current?.focus());
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => !element.hasAttribute("hidden"));

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.requestAnimationFrame(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      first?.focus();
    });

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className="lg:hidden sticky top-0 z-50 flex items-center justify-between gap-3 px-3 py-3 sm:px-5 backdrop-blur-md shadow-xs"
        style={{
          backgroundColor: "var(--bg-card)",
        }}
      >
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <Image
            src="/assets/icons/r.gif"
            alt=""
            width={32}
            height={32}
            unoptimized
            className="h-8 w-8 shrink-0 rounded-md object-contain"
          />
          <div className="min-w-0">
            <div
              className="truncate text-sm font-bold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {PERSONAL_INFO.name}
            </div>
            <div
              className="mt-1 flex items-center gap-1.5 text-[10px] leading-tight"
              style={{ color: "var(--text-secondary)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--status-dot)" }} />
              {t("Available")}
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl transition-colors cursor-pointer"
            style={{
              backgroundColor: "var(--bg-pill)",
              color: "var(--text-primary)",
            }}
            aria-label={t("Toggle menu")}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu for language and social links */}
      {isOpen && (
        <div
          ref={dialogRef}
          className="lg:hidden fixed inset-0 z-40 backdrop-blur-xs animate-in fade-in duration-200"
          style={{ backgroundColor: "var(--bg-primary)" }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={t("Menu and settings")}
        >
          <div
            className="absolute top-[60px] left-0 right-0 max-h-[calc(100dvh-60px)] overflow-y-auto p-5 space-y-6 shadow-2xl"
            style={{
              backgroundColor: "var(--bg-primary)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-2">
              <span className="block px-2 text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--text-muted)" }}>
                {t("Bahasa")}
              </span>
              <div className="flex items-center gap-1">
                {(["IDN", "ENG"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLanguage(option)}
                    className="rounded-md px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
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

            <div className="space-y-2">
              <span className="block px-2 text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--text-muted)" }}>
                {t("Connect")}
              </span>
              <div className="flex flex-col gap-1">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm"
                    style={{
                      backgroundColor: "var(--bg-pill)",
                      color: "var(--text-secondary)",
                    }}
                    title={link.name}
                  >
                    {ICONS[link.icon] || <ArrowUpRight className="w-4 h-4" />}
                    <span>{t(link.name)}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
