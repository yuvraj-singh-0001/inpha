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

  return (
    <section className="mx-auto max-w-[1240px] px-7 py-16 max-md:px-[22px] max-md:py-12">
      <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-2.5"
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
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "border-[#123c6d] bg-[#123c6d] text-white"
                    : "border-[#cadbe8] bg-white text-[#244b75] hover:border-[#ffad13]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="m-0 text-xs font-semibold text-[#587391]">
          Showing {visibleArticles.length}{" "}
          {visibleArticles.length === 1 ? "article" : "articles"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
        {visibleArticles.map((article) => (
          <article key={article.slug} className="group flex flex-col">
            <Link
              href={`/blog/${article.slug}`}
              className="flex flex-1 flex-col rounded-[24px] border border-[#dbe7ef] bg-white p-5 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
            >
              <div className="relative flex min-h-[210px] items-center justify-center rounded-[18px] bg-gradient-to-br from-[#eef5fc] via-[#dfebf7] to-[#c7dbf0]">
                <svg
                  aria-hidden="true"
                  className="h-10 w-10 text-[#7a9ab8]"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <rect height="18" rx="2.5" width="18" x="3" y="3" />
                  <circle cx="9" cy="9" r="1.5" />
                  <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L6 21" />
                </svg>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#4a6a8a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                  <span>{article.imageCaption}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pb-1 pt-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#e8f1fb] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                      {article.category}
                    </span>
                    <span className="text-xs font-medium text-[#607995]">
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mb-2.5 mt-3 font-serif text-2xl font-bold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96]">
                    {article.title}
                  </h2>
                  <p className="m-0 text-sm leading-relaxed text-[#587391]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#eaf1f7] pt-4 text-xs font-bold">
                  <span className="text-[#1d5a96]">Read full article →</span>
                  <span className="text-[#607995]">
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
