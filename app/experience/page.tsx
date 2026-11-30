"use client";

import React from "react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolioData";
import { CareerTimeline } from "@/components/portfolio/CareerTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Briefcase, Download, ArrowRight, GraduationCap } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export default function ExperiencePage() {
  const t = useTranslation();
  return (
    <div className="space-y-12">
      <SectionHeader
        badge={t("Career History")}
        badgeIcon={<Briefcase className="w-3 h-3" />}
        title={t("Experience & Education")}
        description={t("A timeline of my freelance work, internship, and education.")}
        action={
          <Button
            href="/resume.pdf"
            external
            variant="outline"
            size="sm"
            icon={<Download className="w-3.5 h-3.5" />}
          >
            {t("Download CV")}
          </Button>
        }
      />

      <section className="space-y-5">
        <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
          {t("Work Experience")}
        </h2>
        <CareerTimeline entries={EXPERIENCES} />
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5" style={{ color: "var(--accent)" }} />
          <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
            {t("Education")}
          </h2>
        </div>
        <CareerTimeline entries={EDUCATION} />
      </section>

      {/* Bottom CTA to contact */}
      <Card padding="lg" hoverEffect={false}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4
              className="text-lg font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {t("Interested in working together?")}
            </h4>
            <p
              className="text-xs sm:text-sm mt-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {t("I am open to freelance projects, web developer opportunities, and collaboration.")}
            </p>
          </div>
          <Button
            href="/contact"
            variant="primary"
            size="md"
            iconRight={<ArrowRight className="w-3.5 h-3.5" />}
          >
            {t("Get In Touch")}
          </Button>
        </div>
      </Card>
    </div>
  );
}
