"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TechStackMarquee } from "@/components/home/TechStackMarquee";
import { QuickContactCta } from "@/components/home/QuickContactCta";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TESTIMONIALS } from "@/data/portfolioData";
import { Quote, MessageSquare } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export default function HomePage() {
  const t = useTranslation();

  return (
    <div className="space-y-12">
      {/* Hero section */}
      <HeroSection />

      {/* Tech Stack Marquee */}
      <TechStackMarquee />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Testimonials / Client Quotes */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center gap-2">
          <Badge variant="subtle" size="sm" icon={<MessageSquare className="w-3 h-3" />}>
            {t("Colleagues & Clients")}
          </Badge>
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            {t("What Teams Say")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item, idx) => (
            <Card key={idx} padding="md" hoverEffect={false}>
              <div className="flex flex-col justify-between h-full space-y-4">
                <Quote
                  className="w-6 h-6 opacity-30 shrink-0"
                  style={{ color: "var(--accent)" }}
                />
                <p
                  className="text-xs sm:text-sm leading-relaxed italic"
                  style={{ color: "var(--text-secondary)" }}
                >
                  &ldquo;{t(item.quote)}&rdquo;
                </p>
                <div className="pt-3">
                  <div
                    className="text-xs font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.author}
                  </div>
                  <div
                    className="text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {t(item.role)}, {item.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Contact CTA */}
      <QuickContactCta />
    </div>
  );
}
