"use client";

import React from "react";
import { Paintbrush, Cpu } from "lucide-react";
import { DiPhotoshop } from "react-icons/di";
import {
  SiFigma,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { FaFileExcel, FaFileWord } from "react-icons/fa6";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTranslation } from "@/context/LayoutContext";

const skillLogos: Record<string, React.ReactNode> = {
  React: <SiReact className="h-9 w-9" color="#61DAFB" />,
  "Next.js": <SiNextdotjs className="h-9 w-9" color="var(--text-primary)" />,
  Laravel: <SiLaravel className="h-9 w-9" color="#FF2D20" />,
  TypeScript: <SiTypescript className="h-9 w-9" color="#3178C6" />,
  MySQL: <SiMysql className="h-9 w-9" color="#4479A1" />,
  PostgreSQL: <SiPostgresql className="h-9 w-9" color="#4169E1" />,
  Figma: <SiFigma className="h-9 w-9" color="#F24E1E" />,
  Photoshop: <DiPhotoshop className="h-9 w-9" color="#31A8FF" />,
  Canva: <Paintbrush className="h-9 w-9" color="#00C4CC" />,
  Word: <FaFileWord className="h-9 w-9" color="#185ABD" />,
  Excel: <FaFileExcel className="h-9 w-9" color="#217346" />,
};

export default function SkillsPage() {
  const t = useTranslation();

  return (
    <div className="space-y-10">
      <SectionHeader
        badge={t("Capabilities")}
        badgeIcon={<Cpu className="h-3 w-3" />}
        title={t("Frontend, Backend, Database & Tools")}
        description={t("Technologies and tools I work with.")}
      />

      <div className="space-y-8">
        {SKILL_CATEGORIES.map((category) => (
          <section key={category.category} className="space-y-4">
            <div>
              <h2
                className="text-xl font-bold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                {t(category.category)}
              </h2>
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                {t(category.description)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl p-4 text-center transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    boxShadow: "var(--card-shadow)",
                  }}
                >
                  <div className="flex h-10 items-center justify-center" aria-hidden="true">
                    {skillLogos[skill.name]}
                  </div>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
