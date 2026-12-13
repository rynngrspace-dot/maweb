import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Riyan Nugraha",
  description: "About Riyan Nugraha, a fresh graduate and freelance web developer.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
