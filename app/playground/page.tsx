"use client";

import React from "react";
import Link from "next/link";
import { FlaskConical, Gamepad2, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTranslation } from "@/context/LayoutContext";

export default function PlaygroundPage() {
  const t = useTranslation();

  return (
    <div className="space-y-8">
      <SectionHeader
        badge={t("Playground")}
        badgeIcon={<FlaskConical className="h-3 w-3" />}
        title={t("Playground")}
        description={t("A space for experiments, games, and tools I'm building.")}
      />
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Link
          href="/playground/game"
          className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl p-2 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: "var(--bg-card)",
            color: "var(--text-primary)",
            outlineColor: "var(--accent)",
          }}
        >
          <Gamepad2 className="h-8 w-8" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <span className="text-sm font-semibold">{t("Game")}</span>
        </Link>
        <Link
          href="/playground/tools"
          className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-2xl p-6 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{
            backgroundColor: "var(--bg-card)",
            color: "var(--text-primary)",
            outlineColor: "var(--accent)",
          }}
        >
          <Wrench className="h-8 w-8" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <span className="text-sm font-semibold">{t("Tools")}</span>
        </Link>
      </div>
    </div>
  );
}
