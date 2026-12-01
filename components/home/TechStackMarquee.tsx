import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Cpu } from "lucide-react";
import { SiLaravel, SiMysql, SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";
import { useTranslation } from "@/context/LayoutContext";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

const CORE_SKILL_ICONS: Record<string, React.ReactNode> = {
  React: <SiReact className="h-9 w-9" color="#61DAFB" />,
  "Next.js": <SiNextdotjs className="h-9 w-9" color="var(--text-primary)" />,
  Laravel: <SiLaravel className="h-9 w-9" color="#FF2D20" />,
  TypeScript: <SiTypescript className="h-9 w-9" color="#3178C6" />,
  MySQL: <SiMysql className="h-9 w-9" color="#4479A1" />,
};

export function TechStackMarquee() {
  const t = useTranslation();
  const coreSkillNames = ["React", "Next.js", "Laravel", "TypeScript", "MySQL"];
  const stack = SKILL_CATEGORIES.reduce<{ name: string; categories: string[] }[]>(
    (items, category) => {
      category.skills.forEach(({ name }) => {
        const existing = items.find((item) => item.name === name);
        if (existing) {
          existing.categories.push(category.category);
        } else {
          items.push({ name, categories: [category.category] });
        }
      });
      return items;
    },
    []
  ).filter((item) => coreSkillNames.includes(item.name));

  return (
    <section className="space-y-4 pt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="subtle" size="sm" icon={<Cpu className="w-3 h-3" />}>
            {t("Core Toolkit")}
          </Badge>
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            {t("Skills & Tools")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {stack.map((item) => (
          <div
            key={item.name}
            className="max-w-md flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl p-4 text-center transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--bg-card)",
            }}  
          >
            <div className="flex h-10 items-center justify-center" aria-hidden="true">
              {CORE_SKILL_ICONS[item.name]}
            </div>
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
