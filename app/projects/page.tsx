"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/portfolioData";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FolderGit2, Search } from "lucide-react";
import { useTranslation } from "@/context/LayoutContext";

export default function ProjectsPage() {
  const t = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", ...new Set(PROJECTS.map((project) => project.category))];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      [project.title, t(project.title), project.description, t(project.description)]
        .some((value) => value.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.technologies.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <SectionHeader
        badge={t("Portfolio")}
        badgeIcon={<FolderGit2 className="w-3 h-3" />}
        title={t("Featured Projects & Systems")}
        description={t("A selection of web applications for branch operations, education, and skincare.")}
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Category Pill Tabs without borders */}
        <div
          className="flex flex-wrap gap-1.5 p-1 rounded-2xl"
          style={{
            backgroundColor: "var(--bg-pill)",
          }}
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-sm text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "shadow-xs"
                    : "opacity-70 hover:opacity-100"
                }`}
                style={{
                  backgroundColor: isActive
                    ? "var(--bg-pill-active)"
                    : "transparent",
                  color: isActive ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {t(cat)}
              </button>
            );
          })}
        </div>

        <div className="min-w-[220px]">
          <label
            htmlFor="project-search"
            className="mb-1.5 block text-xs font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {t("Search projects")}
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50 pointer-events-none"
              style={{ color: "var(--text-muted)" }}
            />
            <input
              id="project-search"
              type="text"
              placeholder={t("Search tech or keyword...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs border-none focus:outline-none focus:ring-2 transition-all"
              style={{
                backgroundColor: "var(--bg-pill)",
                color: "var(--text-primary)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Results Count & Badges */}
      <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-muted)" }}>
        <div>
          {t("Showing")} <span className="font-bold" style={{ color: "var(--text-primary)" }}>{filteredProjects.length}</span> {t("of")} {PROJECTS.length} {t("projects")}
        </div>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="hover:underline text-[11px] cursor-pointer"
            style={{ color: "var(--accent)" }}
          >
            {t("Clear search")}
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      ) : (
        <div
          className="p-12 text-center rounded-2xl space-y-3"
          style={{
            backgroundColor: "var(--bg-card)",
          }}
        >
          <h3 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
            {t("No projects matched your criteria")}
          </h3>
          <p className="text-xs max-w-sm mx-auto" style={{ color: "var(--text-secondary)" }}>
            {t("Try adjusting your search terms or clearing the category filter to view all projects.")}
          </p>
        </div>
      )}
    </div>
  );
}
