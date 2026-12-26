import type { MetadataRoute } from "next";
import { blogArticles } from "./blogData";
import { SITE_URL } from "./seo";

const LAST_UPDATED = new Date("2026-12-26T00:00:00.000Z");

const highPriorityHubs = new Set([
  "services",
  "school",
  "student",
  "tech",
  "appweb",
  "creative",
  "social",
]);

const indexablePaths = [
  "",
  "services",
  "school",
  "student",
  "tech",
  "appweb",
  "creative",
  "social",
  "why-choose-us",
  "blog",
  ...blogArticles.map((article) => `blog/${article.slug}`),
  "about",
  "contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({
    url: path ? `${SITE_URL}/${path}` : SITE_URL,
    lastModified: LAST_UPDATED,
    changeFrequency:
      path === "" || path === "blog" || path === "student" || path === "school"
        ? "weekly"
        : "monthly",
    priority:
      path === ""
        ? 1.0
        : highPriorityHubs.has(path)
          ? 0.9
          : path.startsWith("blog/")
            ? 0.7
            : 0.8,
  }));
}
