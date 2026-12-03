import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LayoutProvider } from "@/context/LayoutContext";
import { AppShell } from "@/components/layout/AppShell";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { SITE_URL } from "@/data/siteConfig";
import { SOCIAL_LINKS } from "@/data/navigation";

const siteTitle = "Riyan Nugraha | Software Developer in Indonesia";
const siteDescription =
  "Riyan Nugraha is a software developer in Indonesia who builds thoughtful web experiences with Next.js, React, Laravel, and TypeScript. Explore selected projects, experience, skills, and contact details.";

const personStructuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  alternateName: "Riyan",
  url: SITE_URL,
  jobTitle: "Software Developer",
  address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
  },
  sameAs: SOCIAL_LINKS.filter((link) => link.href.startsWith("https://")).map(
    (link) => link.href,
  ),
}).replace(/</g, "\\u003c");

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s | Riyan Nugraha",
  },
  description: siteDescription,
  keywords: [
    "Riyan Nugraha",
    "Riyan",
    "software developer Indonesia",
    "web developer Indonesia",
    "portfolio developer",
    "Next.js",
    "React",
    "TypeScript",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: SITE_URL }],
  creator: PERSONAL_INFO.name,
  publisher: PERSONAL_INFO.name,
  applicationName: "Riyan Nugraha Portfolio",
  icons: {
    icon: [{ url: "/assets/icons/r.gif", type: "image/gif" }],
    shortcut: "/assets/icons/r.gif",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: siteTitle,
    description: siteDescription,
    siteName: "Riyan Nugraha",
    locale: "en_ID",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Riyan Nugraha, Software Developer in Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ??
      "5SPQlTe3GyIPZsj4yOKLHqto11DE_fVND0hg6edpHpo",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personStructuredData }}
        />
        <ThemeProvider>
        <LayoutProvider>
          <AppShell>{children}</AppShell>
          </LayoutProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
