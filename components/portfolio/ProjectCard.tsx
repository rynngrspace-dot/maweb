"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ExternalLink, Sparkles, Layers, ImageIcon } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const t = useTranslation();

  return (
    <Card
      padding="lg"
      className="h-full flex flex-col justify-between"
    >
      <div className="space-y-4">
        <div
          className="relative aspect-video overflow-hidden rounded-xl"
          style={{ backgroundColor: "var(--bg-pill)" }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={t(project.title)}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
              <ImageIcon className="h-6 w-6" aria-hidden="true" />
              <span>{t("Project image coming soon")}</span>
            </div>
          )}
        </div>

        {/* Top metadata row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="accent" size="sm" icon={<Layers className="w-3 h-3" />}>
              {t(project.category)}
            </Badge>
            {project.featured && (
              <Badge variant="status" size="sm" icon={<Sparkles className="w-3 h-3" />}>
                {t("Featured")}
              </Badge>
            )}
          </div>
          {project.year && (
            <span
              className="text-xs font-mono opacity-60"
              style={{ color: "var(--text-muted)" }}
            >
              {project.year}
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <div>
          <h3
            className="text-xl font-bold tracking-tight group-hover:text-theme-accent transition-colors duration-200"
            style={{ color: "var(--text-primary)" }}
          >
            {t(project.title)}
          </h3>
          <p
            className="text-xs font-medium mt-1 leading-snug"
            style={{ color: "var(--accent)" }}
          >
            {t(project.tagline)}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {t(project.description)}
        </p>

        {/* Key Metrics grid if provided */}
        {project.metrics && project.metrics.length > 0 && (
          <div
            className="grid grid-cols-3 gap-2 p-3 rounded-2xl text-center"
            style={{
              backgroundColor: "var(--bg-pill)",
            }}
          >
            {project.metrics.map((metric, i) => (
              <div key={i} className="space-y-0.5">
                <div
                  className="text-xs sm:text-sm font-bold font-mono"
                  style={{ color: "var(--text-primary)" }}
                >
                  {metric.value}
                </div>
                <div
                  className="text-[10px] uppercase tracking-wider opacity-70"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t(metric.label)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Technology tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg"
              style={{
                backgroundColor: "var(--bg-pill)",
                color: "var(--text-secondary)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

      </div>

      {/* Action links */}
      <div className="flex flex-wrap items-center gap-3 pt-6 mt-6">
        {project.liveUrl && (
          <Button
            href={project.liveUrl}
            external
            size="sm"
            variant="primary"
            iconRight={<ExternalLink className="w-3.5 h-3.5" />}
          >
            {t("Visit Website")}
          </Button>
        )}
      </div>
    </Card>
  );
}
