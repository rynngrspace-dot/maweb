"use client";

import React from "react";
import { useTranslation } from "@/context/LayoutContext";

export function GlobalFooter() {
  const t = useTranslation();

  return (
    <footer
      className="pt-10 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
      style={{ color: "var(--text-muted)" }}
    >
      <div className="flex items-center gap-2">
        <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
          Riyan Nugraha
        </span>
        <span>&copy; 2026</span>
        <span>&bull;</span>
        <span>{t("All rights reserved")}</span>
      </div>

      <a
        href="#top"
        className="transition-colors hover:underline"
        style={{ color: "var(--text-secondary)" }}
      >
        {t("Back to top")} &uarr;
      </a>
    </footer>
  );
}
