import type { MetadataRoute } from "next";
import { blogArticles } from "./blogData";
import { SITE_URL } from "./seo";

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
  return indexablePaths.map((path, index) => ({
    url: path ? `${SITE_URL}/${path}` : SITE_URL,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      index === 0
        ? 1
        : path === "services"
          ? 0.9
          : path.startsWith("blog/")
            ? 0.7
            : 0.8,
  }));
}
