
import type { MetadataRoute } from "next";

const SITE_URL = "https://quill-and-ink-web.vercel.app";

const publicRoutes = [
  "",
  "/explore",
  "/pricing",
  "/about",
  "/privacy",
  "/terms",
  "/refunds",
  "/shipping",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/explore" ? 0.9 : 0.7,
  }));
}
