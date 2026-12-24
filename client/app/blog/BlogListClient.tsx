"use client";

import Link from "next/link";
import { useState } from "react";
import {
  blogArticles,
  blogCategories,
  type BlogCategory,
} from "../blogData";

export default function BlogListClient() {
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");

  const visibleArticles =
    selected === "All"
      ? blogArticles
      : blogArticles.filter((article) => article.category === selected);

  const showFeatured = selected === "All" && visibleArticles.length > 2;
  const featuredArticle = showFeatured ? visibleArticles[0] : null;
  const gridArticles = showFeatured ? visibleArticles.slice(1) : visibleArticles;

  const categoryCounts = (cat: "All" | BlogCategory) =>
    cat === "All"
      ? blogArticles.length
      : blogArticles.filter((a) => a.category === cat).length;

  return (
    <section className="mx-auto max-w-[1340px] px-[clamp(16px,4vw,32px)] py-10 sm:py-14">
      <div className="mb-8 flex flex-col gap-4 border-b border-[#e5eef6] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter blog articles by category"
        >
          {blogCategories.map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelected(category)}
                aria-pressed={active}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "border-[#123c6d] bg-[#123c6d] text-white shadow-xs"
                    : "border-[#cadbe8] bg-white text-[#244b75] hover:bg-[#f7fbff]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#eef5fc] text-[#4a6a8a]"
                  }`}
                >
                  {categoryCounts(category)}
                </span>
              </button>
            );
          })}
        </div>

        <p className="m-0 text-xs font-semibold text-[#587391]">
          Showing {visibleArticles.length}{" "}
          {visibleArticles.length === 1 ? "guide" : "guides"}
        </p>
      </div>

      {featuredArticle && (
        <article className="group mb-8">
          <Link
            href={`/blog/${featuredArticle.slug}`}
            className="grid grid-cols-1 items-stretch overflow-hidden rounded-[26px] border border-[#dce8f3] bg-white shadow-[0_14px_36px_rgba(32,82,125,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(32,82,125,0.12)] lg:grid-cols-[1.08fr_0.92fr]"
          >
            <div className="relative min-h-[220px] overflow-hidden bg-[#eaf3fb] sm:min-h-[290px]">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/50 via-transparent to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#ffad13] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#143a66] shadow-xs">
                Featured Guide
              </span>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#123c6d] shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                <span>{featuredArticle.imageCaption}</span>
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-9">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[#e8f1fb] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                    {featuredArticle.category}
                  </span>
                  <span className="text-xs font-medium text-[#587391]">
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h2 className="mb-3 mt-4 font-serif text-[clamp(24px,2.5vw,32px)] font-bold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96]">
                  {featuredArticle.title}
                </h2>
                <p className="m-0 text-[15px] leading-[1.7] text-[#4a6583]">
                  {featuredArticle.excerpt}
                </p>

                <ul className="mb-0 mt-5 list-none space-y-2 border-t border-[#eef4f9] p-0 pt-4 text-[13px] text-[#355679]">
                  {featuredArticle.takeaways.slice(0, 2).map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="font-bold text-emerald-500">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#eaf1f7] pt-4 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-sm text-[#1d5a96]">
                  <span>Read full guide</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
                <span className="text-[#587391]">
                  {featuredArticle.relatedServiceLabel}
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}

      <div
        className={`grid grid-cols-1 gap-5 sm:gap-6 ${
          gridArticles.length === 2
            ? "md:grid-cols-2"
            : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {gridArticles.map((article) => (
          <article key={article.slug} className="group flex flex-col">
            <Link
              href={`/blog/${article.slug}`}
              className="flex flex-1 flex-col overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white p-4 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(32,82,125,0.12)] sm:p-5"
            >
              <div className="relative h-[clamp(180px,24svh,225px)] overflow-hidden rounded-[16px] bg-[#eaf3fb]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/55 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#123c6d] shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                  <span>{article.imageCaption}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#e8f1fb] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                      {article.category}
                    </span>
                    <span className="text-xs font-medium text-[#587391]">
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mb-2.5 mt-3 font-serif text-[20px] font-bold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96] sm:text-[21px]">
                    {article.title}
                  </h2>
                  <p className="m-0 text-[14px] leading-relaxed text-[#4a6583]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#eaf1f7] pt-4 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-[#1d5a96]">
                    <span>Read full guide</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                  <span className="text-[#587391]">
                    {article.relatedServiceLabel}
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
