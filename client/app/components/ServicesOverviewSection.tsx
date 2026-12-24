"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { serviceLines } from "../servicesData";

interface OverviewRowItem {
  title: string;
  href: string;
  note?: string;
}

const schoolStudentList: OverviewRowItem[] = [
  {
    title: "School Policy Development",
    href: "/school#school-policy-development",
  },
  {
    title: "Teacher Training",
    href: "/school#teacher-training",
  },
  {
    title: "School Campus & Environment Setup",
    href: "/school#campus-environment-setup",
  },
  {
    title: "Summer Camp",
    href: "/student#summer-camp",
  },
  {
    title: "Winter Camp",
    href: "/student#winter-camp",
  },
  {
    title: "Specialized Workshops & Awareness",
    href: "/student#specialized-workshops",
  },
  {
    title: "Public Speaking",
    href: "/student#public-speaking",
  },
  {
    title: "Creative Writing",
    href: "/student#creative-writing",
  },
  {
    title: "Critical Thinking",
    href: "/student#critical-thinking",
  },
  {
    title: "Design Thinking",
    href: "/student#design-thinking",
  },
  {
    title: "Design Intelligence",
    href: "/student#design-intelligence",
  },
  {
    title: "Debating Skills",
    href: "/student#debating-skills",
  },
];

const techCreativeList: OverviewRowItem[] = [
  {
    title: "App Development",
    href: "/appweb#app-development",
    note: "Custom Android, iOS & web applications built to scale.",
  },
  {
    title: "Web Development",
    href: "/appweb#web-development",
    note: "Fast, SEO-ready websites, portals & landing pages.",
  },
  {
    title: "Video Editing",
    href: "/creative#video-editing",
    note: "Event highlights, reels, brand films & educational edits.",
  },
  {
    title: "Graphic Design",
    href: "/creative#graphic-design",
    note: "Brochures, admissions kits, posters & campaign visuals.",
  },
  {
    title: "Logo Design",
    href: "/creative#logo-design",
    note: "Memorable brand identities & visual style guidelines.",
  },
  {
    title: "Social Media Templates & Campaigns",
    href: "/social#social-media-management",
    note: "Consistent post templates & structured social campaigns.",
  },
];

function GraduationCapIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <rect height="14" rx="2" width="20" x="2" y="3" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function OverviewRow({
  item,
  linkToAnchorOnly = false,
  tone = "blue",
}: {
  item: OverviewRowItem;
  linkToAnchorOnly?: boolean;
  tone?: "blue" | "gold";
}) {
  const anchor = item.href.split("#")[1];
  const href = linkToAnchorOnly && anchor ? `#${anchor}` : item.href;

  return (
    <li className="flex border-b border-[#e8eff6] last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0">
      <Link
        href={href}
        className={`group -mx-2 flex w-full items-center justify-between gap-3 rounded-xl px-2.5 transition-colors hover:bg-[#f5f9fd] focus-visible:bg-[#f5f9fd] focus-visible:outline-none ${
          item.note ? "py-4 sm:py-5" : "py-3 sm:py-3.5"
        }`}
      >
        <span className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ring-4 transition-all group-hover:scale-110 ${
              tone === "blue"
                ? "bg-[#2e79bd] ring-[#e4f0fb] group-hover:bg-[#123c6d] group-hover:ring-[#d3e6f9]"
                : "bg-[#f59e0b] ring-[#fef3d1] group-hover:bg-[#b87a08] group-hover:ring-[#fde6a8]"
            }`}
          />
          <span className="min-w-0">
            <span
              className={`block font-semibold leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96] ${
                item.note
                  ? "text-[16px] sm:text-[17.5px]"
                  : "text-[15.5px] sm:text-[16.5px]"
              }`}
            >
              {item.title}
            </span>
            {item.note && (
              <span className="mt-1 block text-[13.5px] leading-relaxed text-[#587391] sm:text-[14.5px]">
                {item.note}
              </span>
            )}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-base font-semibold text-[#1d5a96] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
        >
          →
        </span>
      </Link>
    </li>
  );
}

export default function ServicesOverviewSection({
  badgeNumber = "03",
  badgeLabel = "SERVICES",
  heading = "Everything INPHA does",
  subheading = "Our core work in School & Student growth, backed by our in-house Tech & Creative expert team.",
  showAllServicesButton = true,
  linkToAnchorOnly = false,
  id = "services-overview",
}: {
  badgeNumber?: string;
  badgeLabel?: string;
  heading?: string;
  subheading?: string;
  showAllServicesButton?: boolean;
  linkToAnchorOnly?: boolean;
  id?: string;
  fullScreen?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const card1Ref = useRef<HTMLElement | null>(null);
  const card2Ref = useRef<HTMLElement | null>(null);
  const [scrollRaw, setScrollRaw] = useState(0);
  const [isDesktopStage, setIsDesktopStage] = useState(false);

  useEffect(() => {
    const mediaDesktop = window.matchMedia("(min-width: 768px)");
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateModeAndProgress = () => {
      const active = mediaDesktop.matches && !mediaReduced.matches;
      setIsDesktopStage(active);

      if (!active || !trackRef.current || !stageRef.current) {
        setScrollRaw(0);
        return;
      }

      const rect = trackRef.current.getBoundingClientRect();
      const stickyOffset = 72;
      const scrollable =
        trackRef.current.offsetHeight - stageRef.current.offsetHeight;

      if (scrollable <= 0) {
        setScrollRaw(0);
        return;
      }

      const raw = (stickyOffset - rect.top) / scrollable;
      setScrollRaw(Math.max(0, Math.min(1, raw)));
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateModeAndProgress();
      });
    };

    updateModeAndProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    mediaDesktop.addEventListener("change", updateModeAndProgress);
    mediaReduced.addEventListener("change", updateModeAndProgress);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      mediaDesktop.removeEventListener("change", updateModeAndProgress);
      mediaReduced.removeEventListener("change", updateModeAndProgress);
    };
  }, []);

  const jumpToCard = (target: "school" | "tech") => {
    if (!isDesktopStage) {
      const targetEl = target === "school" ? card1Ref.current : card2Ref.current;
      targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (!trackRef.current || !stageRef.current) return;
    const stickyOffset = 72;
    const scrollable =
      trackRef.current.offsetHeight - stageRef.current.offsetHeight;
    if (scrollable <= 0) return;

    const trackTop =
      window.scrollY + trackRef.current.getBoundingClientRect().top;
    const targetRaw = target === "school" ? 0.05 : 0.86;
    const targetScrollY = trackTop - stickyOffset + targetRaw * scrollable;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  // Phase 1 (0 -> 0.14): Card 1 rests centered on screen
  // Phase 2 (0.14 -> 0.78): Card 2 rises from below and overlaps Card 1 at the exact same spot
  // Phase 3 (0.78 -> 1.00): Card 2 stays overlapped, then whole section scrolls down with clean bottom gap
  const linearOverlap = Math.max(0, Math.min(1, (scrollRaw - 0.14) / 0.64));
  const easedOverlap =
    linearOverlap * linearOverlap * (3 - 2 * linearOverlap);

  const card1Style = isDesktopStage
    ? {
        transform: `scale(${1 - easedOverlap * 0.025})`,
        opacity: 1 - easedOverlap * 0.7,
      }
    : undefined;

  const card2Style = isDesktopStage
    ? {
        transform: `translate3d(0, ${(1 - easedOverlap) * 106}%, 0)`,
        opacity: linearOverlap <= 0.01 ? 0 : Math.min(1, linearOverlap * 6),
      }
    : undefined;

  const schoolLine = serviceLines["school-student"];
  const techLine = serviceLines["tech-creative"];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full scroll-mt-20 border-t border-[#dbe7ef] bg-[#f1f7fd] px-[clamp(12px,3vw,32px)] pb-12 pt-[clamp(32px,5svh,60px)] md:pb-[clamp(48px,6svh,80px)]"
    >
      <div className="mx-auto mb-6 flex w-full max-w-[1380px] flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#e5effa] px-2.5 py-1">
            <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
              {badgeNumber}
            </span>
            <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
              {badgeLabel}
            </span>
          </div>
          <h2
            id={`${id}-heading`}
            className="mb-1.5 mt-3 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
          >
            {heading}
          </h2>
          <p className="m-0 max-w-[740px] text-[15px] leading-relaxed text-[#587391] sm:text-[16px]">
            {subheading}
          </p>
        </div>

        <div
          aria-label="Service card switcher"
          className="inline-flex items-center gap-1 rounded-full border border-[#d6e4f2] bg-white p-1 shadow-[0_4px_12px_rgba(32,82,125,0.06)]"
        >
          <button
            type="button"
            onClick={() => jumpToCard("school")}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              easedOverlap < 0.5
                ? "bg-[#123c6d] text-white"
                : "text-[#4a6a8a] hover:text-[#123c6d]"
            }`}
          >
            School &amp; Student
          </button>
          <button
            type="button"
            onClick={() => jumpToCard("tech")}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              easedOverlap >= 0.5
                ? "bg-[#ffad13] text-[#143a66]"
                : "text-[#4a6a8a] hover:text-[#123c6d]"
            }`}
          >
            Tech &amp; Creative
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="relative mx-auto w-full max-w-[1380px] md:min-h-[1180px] md:h-[190svh]"
      >
        <div
          ref={stageRef}
          className="md:sticky md:top-[72px] md:flex md:min-h-[calc(100svh-72px)] md:flex-col md:justify-center md:py-5"
        >
          <div className="relative grid grid-cols-1 items-stretch gap-6 md:min-h-[clamp(430px,calc(100svh-148px),580px)] md:overflow-hidden md:rounded-[26px] md:p-1.5">
            <article
              ref={card1Ref}
              style={card1Style}
              className={`flex h-full w-full flex-col justify-between rounded-[24px] border-2 border-[#b7d4ef] bg-white p-6 shadow-[0_12px_30px_rgba(32,82,125,0.08)] transition-[border-color] hover:border-[#2e79bd] sm:p-7 lg:p-8 md:col-start-1 md:row-start-1 md:z-10 ${
                isDesktopStage && easedOverlap > 0.65 ? "pointer-events-none" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex flex-col gap-4 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaf1f7] pb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#2e79bd] text-white shadow-[0_8px_18px_rgba(46,121,189,0.28)] sm:h-12 sm:w-12">
                        <GraduationCapIcon />
                      </div>
                      <div>
                        <h3 className="m-0 font-serif text-[23px] font-bold leading-tight text-[#123c6d] sm:text-[27px]">
                          <Link
                            href={schoolLine.hubHref}
                            className="transition-colors hover:text-[#1d5a96]"
                          >
                            {schoolLine.title}
                          </Link>
                        </h3>
                        <p className="m-0 mt-0.5 text-[13.5px] text-[#587391] sm:text-[14.5px]">
                          School care, campus setup, holiday camps, workshops &amp; skill labs
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c5ddf3] bg-[#edf5fd] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#2e79bd]" />
                        <span>Main Focus</span>
                      </span>
                      <Link
                        href={schoolLine.hubHref}
                        className="text-sm font-bold text-[#1d5a96] hover:underline"
                      >
                        Explore School &amp; Student →
                      </Link>
                    </div>
                  </div>

                  <ul className="m-0 grid flex-1 list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2 md:auto-rows-fr">
                    {schoolStudentList.map((item) => (
                      <OverviewRow
                        key={item.title}
                        item={item}
                        linkToAnchorOnly={linkToAnchorOnly}
                        tone="blue"
                      />
                    ))}
                  </ul>
                </div>

                {showAllServicesButton && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf1f7] pt-3.5">
                    <span className="text-[13.5px] font-medium text-[#587391]">
                      Institutional school programs, holiday camps &amp; youth skill labs
                    </span>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-2 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0]"
                    >
                      <span>All services</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
              </div>
            </article>

            <article
              ref={card2Ref}
              style={card2Style}
              className={`flex h-full w-full flex-col justify-between rounded-[24px] border-2 border-[#f0cf85] bg-white p-6 shadow-[0_12px_32px_rgba(32,82,125,0.12)] transition-[border-color] hover:border-[#ffad13] sm:p-7 lg:p-8 md:col-start-1 md:row-start-1 md:z-20 ${
                isDesktopStage && easedOverlap < 0.35 ? "pointer-events-none" : ""
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex flex-col gap-4 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3ead4] pb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#ffbe33] to-[#f59e0b] text-[#143a66] shadow-[0_8px_18px_rgba(245,158,11,0.32)] sm:h-12 sm:w-12">
                        <MonitorIcon />
                      </div>
                      <div>
                        <h3 className="m-0 font-serif text-[23px] font-bold leading-tight text-[#123c6d] sm:text-[27px]">
                          <Link
                            href={techLine.hubHref}
                            className="transition-colors hover:text-[#1d5a96]"
                          >
                            {techLine.title}
                          </Link>
                        </h3>
                        <p className="m-0 mt-0.5 text-[13.5px] text-[#587391] sm:text-[14.5px]">
                          In-house digital product, creative design &amp; social campaign division
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5dca2] bg-[#fffaf0] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a6504]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
                        <span>In-House Expert Team</span>
                      </span>
                      <Link
                        href="/tech"
                        className="text-sm font-bold text-[#b87a08] hover:underline"
                      >
                        Explore Tech &amp; Creative →
                      </Link>
                    </div>
                  </div>

                  <ul className="m-0 grid flex-1 list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2 md:auto-rows-fr">
                    {techCreativeList.map((item) => (
                      <OverviewRow
                        key={item.title}
                        item={item}
                        linkToAnchorOnly={linkToAnchorOnly}
                        tone="gold"
                      />
                    ))}
                  </ul>
                </div>

                {showAllServicesButton && (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#f3ead4] pt-3.5">
                    <span className="text-[13.5px] font-medium text-[#587391]">
                      Apps, websites, video editing, graphic branding &amp; social growth
                    </span>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-2 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0]"
                    >
                      <span>All services</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
