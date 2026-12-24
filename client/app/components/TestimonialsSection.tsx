"use client";

import Link from "next/link";
import { useState } from "react";
import {
  testimonialSlots,
  type TestimonialCategory,
} from "../blogData";

const categories: Array<"All" | TestimonialCategory> = [
  "All",
  "Schools",
  "Parents",
  "Business Clients",
];

export default function TestimonialsSection({
  badgeNumber = "07",
  id = "testimonials",
  showFilter = true,
  fullScreen = false,
}: {
  badgeNumber?: string;
  id?: string;
  showFilter?: boolean;
  fullScreen?: boolean;
}) {
  const [selected, setSelected] = useState<"All" | TestimonialCategory>("All");

  const visibleSlots =
    selected === "All"
      ? testimonialSlots
      : testimonialSlots.filter((item) => item.category === selected);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full scroll-mt-20 border-b border-[#dbe7ef] bg-white px-[clamp(16px,4vw,32px)] py-[clamp(28px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#eef5fc] px-2.5 py-1">
              <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
                {badgeNumber}
              </span>
              <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                TESTIMONIALS
              </span>
            </div>

            <h2
              id={`${id}-heading`}
              className="mb-2 mt-3.5 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
            >
              What schools, parents
              <br />
              and clients say
            </h2>
            <p className="m-0 text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
              <strong className="font-semibold text-[#123c6d]">
                Verified partnerships &amp; client experiences
              </strong>{" "}
              across schools, parents and digital builds.
            </p>
          </div>

          {showFilter && (
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter testimonials by audience"
            >
              {categories.map((category) => {
                const active = selected === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelected(category)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-[#123c6d] bg-[#123c6d] text-white"
                        : "border-[#c9d8e6] bg-[#f8fbfe] text-[#355679] hover:border-[#ffad13]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          className={`grid gap-5 ${
            visibleSlots.length === 1
              ? "max-w-[460px] grid-cols-1"
              : "grid-cols-3 max-lg:grid-cols-1"
          }`}
        >
          {visibleSlots.map((slot) => (
            <Link
              key={slot.id}
              href={`/why-choose-us#${slot.id}`}
              className="group flex flex-col justify-between rounded-[20px] border border-[#e3edf5] bg-white p-6 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="font-serif text-4xl font-bold leading-none text-[#ffad13]"
                  >
                    “
                  </span>
                  <span className="rounded-full bg-[#eef5fc] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#1d5a96]">
                    {slot.category}
                  </span>
                </div>

                <p className="m-0 border-b border-dashed border-[#d99d3b]/45 pb-3 text-[15px] font-semibold text-[#9a6311]">
                  {slot.quoteLabel}
                </p>
                <p className="mb-0 mt-3 border-b border-dashed border-[#d99d3b]/40 pb-2.5 text-xs text-[#a16c1d]">
                  {slot.authorLabel}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                <span className="text-[#607995]">{slot.context}</span>
                <span className="shrink-0 font-bold text-[#1d5a96] group-hover:translate-x-0.5 transition">
                  Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
