"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TechStackMarquee } from "@/components/home/TechStackMarquee";
import { QuickContactCta } from "@/components/home/QuickContactCta";
export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero section */}
      <HeroSection />

      {/* Tech Stack Marquee */}
      <TechStackMarquee />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Quick Contact CTA */}
      <QuickContactCta />
    </div>
  );
}
