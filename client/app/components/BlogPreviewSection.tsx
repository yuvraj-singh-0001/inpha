"use client";

import Link from "next/link";
import { useState } from "react";
import {
  blogArticles,
  blogCategories,
  type BlogCategory,
} from "../blogData";

const featuredIndexes = [0, 2, 4];

export default function BlogPreviewSection({
  id = "blog-preview",
  fullScreen = false,
}: {
  badgeNumber?: string;
  id?: string;
  fullScreen?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>(
    "All"
  );

  const filtered =
    selectedCategory === "All"
      ? featuredIndexes.map((idx) => blogArticles[idx]).filter(Boolean)
      : blogArticles.filter((a) => a.category === selectedCategory);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full scroll-mt-20 border-b border-[#dbe7ef] bg-[#f1f7fd] px-[clamp(16px,4vw,32px)] py-[clamp(32px,5.5svh,68px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 sm:mb-8">
          <div>
            <h2
              id={`${id}-heading`}
              className="mb-2 mt-0 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
            >
              From the INPHA journal
            </h2>
            <p className="m-0 max-w-[680px] text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
              Practical guides on{" "}
              <strong className="font-semibold text-[#123c6d]">
                school policies, student camps, branding, websites &amp; apps
              </strong>
              —written clearly for schools, parents, and teams.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0] max-sm:w-full"
          >
            <span>All articles ({blogArticles.length})</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div
          className="mb-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter articles by topic"
        >
          {blogCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#123c6d] bg-[#123c6d] text-white"
                    : "border-[#c9d8e6] bg-white text-[#355679] hover:border-[#ffad13]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          className={`grid grid-cols-1 gap-5 sm:gap-6 ${
            filtered.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filtered.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link
                href={`/blog/${article.slug}`}
                className="flex flex-1 flex-col overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white p-3.5 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(32,82,125,0.12)] sm:p-4"
              >
                <div className="relative h-[clamp(170px,22svh,215px)] overflow-hidden rounded-[16px] bg-[#eaf3fb]">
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

                <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-[#e8f1fb] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#587391]">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="mb-2 mt-3 font-serif text-[20px] font-bold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96] sm:text-[21px]">
                      {article.title}
                    </h3>
                    <p className="m-0 text-[13.5px] leading-relaxed text-[#4a6583]">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5a96]">
                    <span>Read full guide</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
