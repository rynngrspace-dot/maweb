"use client";

import { FullscreenCanvas } from "@/components/playground/FullscreenCanvas";
import { useTranslation } from "@/context/LayoutContext";

export default function PlaygroundToolsPage() {
  const t = useTranslation();

  return (
    <FullscreenCanvas>
      <div className="flex min-h-dvh items-center justify-center px-6 pb-8 pt-24 text-center">
        <div className="max-w-md space-y-3">
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--accent)" }}
          >
            {t("Coming soon")}
          </p>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Tools")}
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {t("A collection of practical tools is in preparation.")}
          </p>
        </div>
      </div>
    </FullscreenCanvas>
  );
}
