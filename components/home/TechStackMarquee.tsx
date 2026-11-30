import React from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Cpu, CheckCircle } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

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

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stack.map((item) => (
          <div
            key={item.name}
            className="p-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--bg-card)",
              boxShadow: "var(--card-shadow)",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider opacity-60" style={{ color: "var(--text-muted)" }}>
                {item.categories.map((category) => t(category)).join(" / ")}
              </span>
              <CheckCircle
                className="w-3.5 h-3.5"
                style={{ color: "var(--accent)" }}
              />
            </div>
            <div
              className="text-sm font-bold mt-1 tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {item.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
