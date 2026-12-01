"use client";

import React from "react";
import { FlaskConical } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTranslation } from "@/context/LayoutContext";

export default function PlaygroundPage() {
  const t = useTranslation();

  return (
    <SectionHeader
      badge={t("Playground")}
      badgeIcon={<FlaskConical className="h-3 w-3" />}
      title={t("Playground")}
      description={t("A space for experiments, games, and tools I'm building.")}
    />
  );
}
