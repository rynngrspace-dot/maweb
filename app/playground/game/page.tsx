"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Gamepad2, Puzzle } from "lucide-react";
import { FullscreenCanvas } from "@/components/playground/FullscreenCanvas";
import { useTranslation } from "@/context/LayoutContext";

export default function PlaygroundGamePage() {
  const t = useTranslation();

  return (
    <FullscreenCanvas backLabel="Back to Playground">
      <div className="flex min-h-dvh flex-col items-center gap-8 px-4 pb-8 pt-24">
        <header className="text-center">
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Choose a game")}
          </h1>
          <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
            {t("Pick a game to play.")}
          </p>
        </header>

        <div className="grid w-full max-w-md gap-4">
          <Link
            href="/playground/game/snake"
            className="flex min-h-28 items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
              outlineColor: "var(--accent)",
            }}
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--bg-pill)",
                color: "var(--accent)",
              }}
            >
              <Gamepad2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold">Snake</span>
              <span
                className="mt-1 block text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("A classic arcade game.")}
              </span>
            </span>
            <ChevronRight
              className="h-5 w-5 shrink-0"
              style={{ color: "var(--text-muted)" }}
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/playground/game/puzzle"
            className="flex min-h-28 items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
              outlineColor: "var(--accent)",
            }}
          >
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--bg-pill)",
                color: "var(--accent)",
              }}
            >
              <Puzzle className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-semibold">
                {t("Sliding Puzzle")}
              </span>
              <span
                className="mt-1 block text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("A classic 3x3 sliding puzzle.")}
              </span>
            </span>
            <ChevronRight
              className="h-5 w-5 shrink-0"
              style={{ color: "var(--text-muted)" }}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </FullscreenCanvas>
  );
}
