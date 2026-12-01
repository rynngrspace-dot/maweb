"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function FullscreenCanvas({
  children,
  backHref = "/playground",
  backLabel = "Back to Playground",
}: {
  children?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
}) {
  const t = useTranslation();

  return (
    <main
      className="min-h-dvh w-full"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <Link
        href={backHref}
        className="fixed left-4 top-4 z-10 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:left-6 sm:top-6"
        style={{
          backgroundColor: "var(--bg-pill)",
          color: "var(--text-primary)",
          outlineColor: "var(--accent)",
        }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t(backLabel)}
      </Link>
      {children}
    </main>
  );
}
