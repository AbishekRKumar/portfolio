import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://abishek-portfolio.vercel.app";

const routes = [
  "",
  "/about",
  "/research",
  "/experience",
  "/projects",
  "/volunteering",
  "/publications",
  "/certifications",
  "/resume",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
