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
            <p className="m-0 max-w-[660px] text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
              Real highlights from{" "}
              <strong className="font-semibold text-[#123c6d]">
                partner schools, parents, and digital brand teams
              </strong>{" "}
              working with INPHA.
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
              ? "max-w-[520px] grid-cols-1"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {visibleSlots.map((slot) => (
            <Link
              key={slot.id}
              href={`/why-choose-us#${slot.id}`}
              className="group flex flex-col justify-between rounded-[22px] border border-[#ffad13]/80 bg-white p-6 shadow-[0_10px_28px_rgba(235,163,36,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e59200] hover:shadow-[0_18px_42px_rgba(235,163,36,0.24)] sm:p-7"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="font-serif text-4xl font-bold leading-none text-[#ffad13]"
                  >
                    “
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                      slot.category === "Schools"
                        ? "bg-[#eef5fc] text-[#1d5a96]"
                        : slot.category === "Parents"
                          ? "bg-[#e8f8f1] text-[#158454]"
                          : "bg-[#fff7df] text-[#9a6504]"
                    }`}
                  >
                    {slot.category}
                  </span>
                </div>

                <p className="m-0 text-[15px] font-medium leading-[1.7] text-[#123c6d] sm:text-[15.5px]">
                  “{slot.quoteLabel}”
                </p>
              </div>

              <div className="mt-6 border-t border-[#e8eff6] pt-4">
                <p className="m-0 text-[14px] font-bold text-[#123c6d]">
                  {slot.authorLabel}
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="leading-snug text-[#4a6583]">
                    {slot.context}
                  </span>
                  <span className="shrink-0 font-bold text-[#1d5a96] transition-transform group-hover:translate-x-0.5">
                    Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
