"use client";

import Link from "next/link";
import { useState } from "react";
import {
  blogArticles,
  blogCategories,
  type BlogCategory,
} from "../blogData";

function ArticlePlaceholderIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-9 w-9 text-[#7a9ab8]"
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
  );
}

export default function BlogPreviewSection({
  badgeNumber = "08",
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
      ? blogArticles.slice(0, 3)
      : blogArticles.filter((a) => a.category === selectedCategory);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full scroll-mt-20 border-b border-[#dbe7ef] bg-[#f1f7fd] px-[clamp(16px,4vw,32px)] py-[clamp(28px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#e5effa] px-2.5 py-1">
              <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
                {badgeNumber}
              </span>
              <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                BLOG
              </span>
            </div>

            <h2
              id={`${id}-heading`}
              className="mb-2 mt-3.5 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
            >
              From the INPHA journal
            </h2>
            <p className="m-0 text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
              Practical guides on{" "}
              <strong className="font-semibold text-[#123c6d]">
                school policies, student camps, branding, websites &amp; apps
              </strong>
              .
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0]"
          >
            <span>All articles</span>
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

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filtered.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link
                href={`/blog/${article.slug}`}
                className="flex flex-1 flex-col rounded-[22px] border border-[#e3edf5] bg-white p-3.5 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:border-[#b7d0e6] hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
              >
                <div className="relative flex min-h-[clamp(145px,21svh,185px)] items-center justify-center overflow-hidden rounded-[16px] bg-gradient-to-br from-[#eef5fc] via-[#dfebf7] to-[#c7dbf0]">
                  <ArticlePlaceholderIcon />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#4a6a8a] shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                    <span>{article.imageCaption}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-2 pb-2 pt-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-[#e8f1fb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#607995]">
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="mb-2 mt-3 font-serif text-[20px] font-bold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96]">
                      {article.title}
                    </h3>
                    <p className="m-0 text-xs leading-relaxed text-[#587391]">
                      {article.excerpt}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5a96]">
                    <span>Read article</span>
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
