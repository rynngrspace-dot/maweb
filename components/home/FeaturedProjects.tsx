import React from "react";
import { PROJECTS } from "@/data/portfolioData";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export function FeaturedProjects() {
  const t = useTranslation();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="space-y-6 pt-6">
      <SectionHeader
        badge={t("Selected Works")}
        badgeIcon={<FolderGit2 className="w-3 h-3" />}
        title={t("Featured Projects")}
        description={t("A few projects in web development, e-learning, and skincare technology.")}
        action={
          <Button
            href="/projects"
            variant="ghost"
            size="sm"
            iconRight={<ArrowRight className="w-3.5 h-3.5" />}
          >
            {t("View all")} ({PROJECTS.length})
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
