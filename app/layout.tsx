import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LayoutProvider } from "@/context/LayoutContext";
import { AppShell } from "@/components/layout/AppShell";

const builderSans = localFont({
  src: [
    {
      path: "../public/fonts/BuilderSans-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/BuilderSans-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/BuilderSans-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/BuilderSans-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/BuilderSans-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-builder-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Riyan Nugraha — Software Developer",
  description:
    "Portfolio of Riyan Nugraha, software developer in Indonesia. Featuring Builder Sans typography, fixed sidebar layout, and multi-theme experience.",
  keywords: [
    "Riyan Nugraha",
    "Riyan",
    "Portfolio",
    "Builder Sans",
    "Frontend Architect",
    "Design Systems",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Riyan Nugraha" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${builderSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-sky-500 selection:text-white">
        <ThemeProvider>
        <LayoutProvider>
          <AppShell>{children}</AppShell>
          </LayoutProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
