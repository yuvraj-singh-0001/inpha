"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getServiceHref,
  techCreativeServices,
} from "../servicesData";

type SchoolMode = "b2b" | "b2c";

const schoolB2bItems = [
  {
    number: "01",
    title: "School Policy Development",
    href: "/school#school-policy-development",
  },
  {
    number: "02",
    title: "Teacher Training",
    href: "/school#teacher-training",
  },
  {
    number: "03",
    title: "School Campus & Environment Setup",
    href: "/school#campus-environment-setup",
  },
  {
    number: "04",
    title: "On-Campus Summer & Winter Camps",
    href: "/student#summer-camp",
  },
  {
    number: "05",
    title: "Specialized Workshops & Awareness Sessions",
    href: "/student#specialized-workshops",
  },
  {
    number: "06",
    title: "School Skill Labs (Speaking, Writing, Thinking & Debate)",
    href: "/student#public-speaking",
  },
];

const schoolB2cItems = [
  {
    number: "01",
    title: "Public Speaking",
    href: "/student#public-speaking",
  },
  {
    number: "02",
    title: "Creative Writing",
    href: "/student#creative-writing",
  },
  {
    number: "03",
    title: "Critical Thinking",
    href: "/student#critical-thinking",
  },
  {
    number: "04",
    title: "Design Thinking",
    href: "/student#design-thinking",
  },
  {
    number: "05",
    title: "Design Intelligence",
    href: "/student#design-intelligence",
  },
  {
    number: "06",
    title: "Debating Skills",
    href: "/student#debating-skills",
  },
  {
    number: "07",
    title: "Summer Camp & Winter Camp",
    href: "/student#summer-camp",
  },
];

const slides = [
  {
    id: "school-student",
    tabLabel: "01 · School & Student",
    eyebrow: "School & student support",
    title: "School & Student Services",
    description:
      "Practical school support, policy development, teacher training and campus setup (B2B), alongside student camps, public speaking, writing, thinking and debating programs (B2C)—delivered on-site and online.",
    ctaHref: "/school",
    ctaLabel: "Explore school & student services",
    chips: [
      { href: "/school", label: "School Care" },
      { href: "/student", label: "Student Programs" },
    ],
    bgClass: "from-[#2875bb] via-[#1f619e] to-[#174c84]",
  },
  {
    id: "tech-creative",
    tabLabel: "02 · Tech & Creative",
    eyebrow: "Technology & creative",
    title: "Tech & Creative Services",
    description:
      "App development, responsive website design, video editing, graphic and logo design, and social media template & campaign support—all from one creative technology team.",
    ctaHref: "/tech",
    ctaLabel: "Explore tech solutions",
    chips: [
      { href: "/appweb", label: "App & Web" },
      { href: "/creative", label: "Creative Studio" },
      { href: "/social", label: "Social Media" },
    ],
    bgClass: "from-[#1c3e67] via-[#153154] to-[#102844]",
  },
] as const;

export default function ExploreServicesSection({
  badgeNumber = "02",
  badgeLabel = "SERVICE LINES",
  heading = "Explore our services",
  subheading = "Practical support for schools and students (B2B & B2C), plus technology and creative services for growing businesses.",
  showBadge = true,
  fullScreen = false,
}: {
  badgeNumber?: string;
  badgeLabel?: string;
  heading?: string;
  subheading?: string;
  showBadge?: boolean;
  fullScreen?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [schoolMode, setSchoolMode] = useState<SchoolMode>("b2b");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = slides[activeIndex];

  return (
    <section
      className={`w-full scroll-mt-20 border-y border-[#dbe7ef] bg-white px-[clamp(16px,4vw,40px)] py-[clamp(32px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            {showBadge && (
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#f1f7fd] px-2.5 py-1">
                <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
                  {badgeNumber}
                </span>
                <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                  {badgeLabel}
                </span>
              </div>
            )}

            <h2 className="m-0 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-tight tracking-[-.03em] text-[#123c6d]">
              {heading}
            </h2>
            <p className="mb-0 mt-2.5 max-w-3xl text-[clamp(14px,1.2vw,16px)] leading-relaxed text-[#587391]">
              {subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Switch service line"
            className="inline-flex rounded-full border border-[#d6e4f2] bg-[#f1f7fd] p-1"
          >
            {slides.map((slide, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? "bg-[#123c6d] text-white shadow-sm"
                      : "text-[#4a6a8a] hover:text-[#123c6d]"
                  }`}
                >
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          className={`relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br ${currentSlide.bgClass} text-white shadow-[0_18px_42px_rgba(17,44,72,0.16)] transition-colors duration-700 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(rgba(255,255,255,.075)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.075)_1px,transparent_1px)] before:bg-[size:29px_29px]`}
        >
          <div className="grid">
            {slides.map((slide, idx) => {
              const isActive = activeIndex === idx;
              const isSchool = slide.id === "school-student";

              return (
                <article
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 grid min-h-[clamp(380px,48svh,460px)] grid-cols-1 items-center gap-8 p-7 transition-all duration-700 ease-out sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12 ${
                    isActive
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                        <span>{slide.eyebrow}</span>
                      </span>

                      <h3 className="mb-3 mt-4 max-w-[580px] font-serif text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.06] tracking-[-.03em] text-white">
                        {slide.title}
                      </h3>

                      <p className="m-0 max-w-[560px] text-[15px] font-medium leading-relaxed text-white/85 sm:text-base">
                        {slide.description}
                      </p>
                    </div>

                    <div className="mt-7">
                      <div className="flex flex-wrap gap-2.5">
                        {slide.chips.map((chip) => (
                          <Link
                            key={chip.href}
                            href={chip.href}
                            tabIndex={isActive ? undefined : -1}
                            className="rounded-full border border-white/35 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                          >
                            {chip.label}
                          </Link>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <Link
                          href={slide.ctaHref}
                          tabIndex={isActive ? undefined : -1}
                          className="inline-flex items-center gap-3 text-sm font-bold text-white"
                        >
                          <span>{slide.ctaLabel}</span>
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#173d68] transition hover:translate-x-1">
                            →
                          </span>
                        </Link>

                        <div className="flex items-center gap-2">
                          {slides.map((dot, dotIdx) => (
                            <button
                              key={dot.id}
                              type="button"
                              tabIndex={isActive ? undefined : -1}
                              aria-label={`Show ${dot.title}`}
                              onClick={() => setActiveIndex(dotIdx)}
                              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                                activeIndex === dotIdx
                                  ? "w-7 bg-[#ffad13]"
                                  : "w-2 bg-white/35 hover:bg-white/60"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-xs sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                        Included in this line
                      </span>

                      {isSchool ? (
                        <div
                          role="group"
                          aria-label="School & Student B2B or B2C services"
                          className="inline-flex rounded-full border border-white/20 bg-black/20 p-0.5"
                        >
                          <button
                            type="button"
                            tabIndex={isActive ? undefined : -1}
                            onClick={() => setSchoolMode("b2b")}
                            aria-pressed={schoolMode === "b2b"}
                            className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-bold transition ${
                              schoolMode === "b2b"
                                ? "bg-[#ffad13] text-[#143a66] shadow-xs"
                                : "text-white/80 hover:text-white"
                            }`}
                          >
                            B2B
                          </button>
                          <button
                            type="button"
                            tabIndex={isActive ? undefined : -1}
                            onClick={() => setSchoolMode("b2c")}
                            aria-pressed={schoolMode === "b2c"}
                            className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-bold transition ${
                              schoolMode === "b2c"
                                ? "bg-[#ffad13] text-[#143a66] shadow-xs"
                                : "text-white/80 hover:text-white"
                            }`}
                          >
                            B2C
                          </button>
                        </div>
                      ) : (
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#ffd275]">
                          06 Services
                        </span>
                      )}
                    </div>

                    {isSchool ? (
                      <>
                        <p className="mb-2 mt-0 text-[11px] font-semibold text-[#ffd275]">
                          {schoolMode === "b2b"
                            ? "B2B · Institutional Programs for Schools"
                            : "B2C · Direct Skill & Camp Programs for Students"}
                        </p>
                        <div className="grid">
                          <ul
                            aria-hidden={schoolMode !== "b2b"}
                            className={`col-start-1 row-start-1 m-0 list-none divide-y divide-white/10 p-0 transition-all duration-300 ${
                              schoolMode === "b2b"
                                ? "pointer-events-auto opacity-100"
                                : "pointer-events-none opacity-0"
                            }`}
                          >
                            {schoolB2bItems.map((service) => (
                              <li key={`b2b-${service.number}`}>
                                <Link
                                  href={service.href}
                                  tabIndex={
                                    isActive && schoolMode === "b2b"
                                      ? undefined
                                      : -1
                                  }
                                  className="group flex items-center justify-between gap-3 py-2 text-[13px] font-medium text-white/95 transition hover:text-[#ffd275] sm:text-sm"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <span className="inline-flex min-w-[26px] items-center justify-center rounded-full bg-[#ffad13] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#143a66]">
                                      {service.number}
                                    </span>
                                    <span>{service.title}</span>
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="text-xs opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                                  >
                                    →
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>

                          <ul
                            aria-hidden={schoolMode !== "b2c"}
                            className={`col-start-1 row-start-1 m-0 list-none divide-y divide-white/10 p-0 transition-all duration-300 ${
                              schoolMode === "b2c"
                                ? "pointer-events-auto opacity-100"
                                : "pointer-events-none opacity-0"
                            }`}
                          >
                            {schoolB2cItems.map((service) => (
                              <li key={`b2c-${service.number}`}>
                                <Link
                                  href={service.href}
                                  tabIndex={
                                    isActive && schoolMode === "b2c"
                                      ? undefined
                                      : -1
                                  }
                                  className="group flex items-center justify-between gap-3 py-2 text-[13px] font-medium text-white/95 transition hover:text-[#ffd275] sm:text-sm"
                                >
                                  <span className="flex items-center gap-2.5">
                                    <span className="inline-flex min-w-[26px] items-center justify-center rounded-full bg-[#ffad13] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#143a66]">
                                      {service.number}
                                    </span>
                                    <span>{service.title}</span>
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="text-xs opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                                  >
                                    →
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <ul className="m-0 list-none divide-y divide-white/10 p-0">
                        {techCreativeServices.map((s) => (
                          <li key={`tech-${s.slug}`}>
                            <Link
                              href={getServiceHref(s)}
                              tabIndex={isActive ? undefined : -1}
                              className="group flex items-center justify-between gap-3 py-2 text-[13px] font-medium text-white/95 transition hover:text-[#ffd275] sm:text-sm"
                            >
                              <span className="flex items-center gap-2.5">
                                <span className="inline-flex min-w-[26px] items-center justify-center rounded-full bg-[#ffad13] px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-[#143a66]">
                                  {s.number}
                                </span>
                                <span>{s.title}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className="text-xs opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                              >
                                →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
