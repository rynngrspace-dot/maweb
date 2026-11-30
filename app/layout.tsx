import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { LayoutProvider } from "@/context/LayoutContext";
import { MainContent } from "@/components/layout/MainContent";
import { GlobalFooter } from "@/components/layout/GlobalFooter";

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
          {/* Mobile Navigation Header */}
          <MobileHeader />

          <div className="flex min-h-screen w-full">
            {/* Fixed Left Sidebar on Desktop */}
            <Sidebar />

            {/* Center Content Area */}
            <MainContent>
              {children}
              <GlobalFooter />
              </MainContent>
            </div>
            <MobileBottomNav />
          </LayoutProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
