import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills & Stack — Riyan Nugraha",
  description: "Frontend, backend, database, and productivity tools.",
};

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
