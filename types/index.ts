export type ThemeMode = "light" | "dark";

export interface NavItem {
  name: string;
  href: string;
  icon: string;
  badge?: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  handle: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "Full Stack" | "AI & ML" | "Open Source" | "Design Systems" | "Mobile";
  technologies: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  image?: string;
  year?: string;
}

export interface CareerTimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: "Freelance" | "Internship" | "Education";
  description: string | string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: { name: string }[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
