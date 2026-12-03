import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/siteConfig";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/experience", priority: 0.8 },
  { path: "/skills", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/playground", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}