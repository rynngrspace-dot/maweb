import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Riyan Nugraha",
  description: "Get in touch with Riyan Nugraha for projects, advising, or collaboration.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
