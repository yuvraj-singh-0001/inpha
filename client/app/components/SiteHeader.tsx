"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { techStandaloneSpecs } from "../tech/techDetails";

const navItems = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/school", "School Care"],
  ["/student", "Student Programs"],
  ["/tech", "Tech Solutions"],
  ["/portfolio", "Our Work"],
  ["/about", "About"],
  ["/blog", "Blog"],
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [techDropdownOpen, setTechDropdownOpen] = useState(false);
  const [mobileTechExpanded, setMobileTechExpanded] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setTechDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setTechDropdownOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#dce8f2]/90 bg-white/95 shadow-[0_6px_22px_rgba(39,77,112,0.08)] backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center px-[clamp(16px,4vw,48px)] sm:h-[68px]">
        <div className="flex h-full w-full items-center justify-between gap-3 xl:gap-5">
          <Link
            className="flex h-full min-w-0 shrink-0 items-center py-0"
            href="/"
            aria-label="INPHA home"
          >
            <img
              src="/images/inpha-logo.png"
              alt="INPHA — Empower, Innovate, Elevate"
              width={940}
              height={259}
              loading="eager"
              decoding="async"
              className="h-full w-auto object-contain py-[2px]"
            />
          </Link>

          <nav
            className="hidden items-center justify-center gap-4 xl:flex 2xl:gap-5"
            aria-label="Primary navigation"
          >
            {navItems.map(([href, label]) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              if (href === "/tech") {
                return (
                  <div
                    key={href}
                    className="relative flex h-full items-center py-3"
                    onMouseEnter={() => setTechDropdownOpen(true)}
                    onMouseLeave={() => setTechDropdownOpen(false)}
                  >
                    <Link
                      href={href}
                      onFocus={() => setTechDropdownOpen(true)}
                      aria-expanded={techDropdownOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 whitespace-nowrap text-[14px] font-medium transition-colors ${
                        active
                          ? "font-bold text-[#e9a323]"
                          : "text-[#153c68] hover:text-[#e9a323]"
                      }`}
                    >
                      <span>{label}</span>
                      <svg
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          techDropdownOpen ? "rotate-180 text-[#e9a323]" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="m6 9 6 6 6-6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>

                    {techDropdownOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-1.5">
                        <div className="overflow-hidden rounded-2xl border border-[#d6e4f2] bg-white p-4 shadow-[0_22px_48px_rgba(18,60,109,0.16)]">
                          <div className="mb-3 flex items-center justify-between border-b border-[#edf3f9] pb-2.5">
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                              Tech &amp; Creative Solutions
                            </span>
                            <Link
                              href="/tech"
                              onClick={() => setTechDropdownOpen(false)}
                              className="text-xs font-bold text-[#c7860a] underline-offset-4 hover:underline"
                            >
                              View Tech Overview →
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            {techStandaloneSpecs.map((item, idx) => {
                              const itemHref = `/tech/${item.slug}`;
                              const itemActive = pathname === itemHref;
                              return (
                                <Link
                                  key={item.slug}
                                  href={itemHref}
                                  onClick={() => setTechDropdownOpen(false)}
                                  className={`group flex items-start gap-2.5 rounded-xl border p-2.5 transition ${
                                    itemActive
                                      ? "border-[#ffad13] bg-[#fffaf0]"
                                      : "border-transparent bg-[#f8fbff] hover:border-[#d6e4f2] hover:bg-white"
                                  }`}
                                >
                                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#fef6dc] text-[10px] font-bold text-[#b87a08]">
                                    0{idx + 1}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-[13px] font-bold text-[#123c6d] group-hover:text-[#1d5a96]">
                                      {item.navLabel}
                                    </span>
                                    <span className="block truncate text-[11.5px] text-[#587391]">
                                      {item.shortNavDesc}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={href}
                  href={href}
                  className={`whitespace-nowrap text-[14px] font-medium transition-colors ${
                    active
                      ? "font-bold text-[#e9a323]"
                      : "text-[#153c68] hover:text-[#e9a323]"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              className="hidden items-center gap-2 rounded-full bg-[#ffad13] px-4 py-2.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f] sm:inline-flex"
              href="/contact"
            >
              <span>Free Consultation</span>
              <span aria-hidden="true">↗</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#d6e4f2] bg-[#f7fbfe] text-[#123c6d] transition hover:border-[#ffad13] xl:hidden"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-[#e5eff7] bg-white px-[clamp(16px,4vw,48px)] py-3 shadow-[0_14px_34px_rgba(18,60,109,0.12)] xl:hidden"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-1.5 sm:grid-cols-2">
            {navItems.map(([href, label]) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              if (href === "/tech") {
                return (
                  <div
                    key={href}
                    className="rounded-xl border border-[#e5eff7] bg-[#f8fbff] p-2 sm:col-span-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href="/tech"
                        className={`px-2 py-1.5 text-sm font-bold ${
                          active ? "text-[#c7860a]" : "text-[#153c68]"
                        }`}
                      >
                        Tech Solutions Overview
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileTechExpanded((prev) => !prev)}
                        aria-expanded={mobileTechExpanded}
                        className="rounded-lg border border-[#d6e4f2] bg-white px-2.5 py-1 text-xs font-semibold text-[#123c6d]"
                      >
                        {mobileTechExpanded ? "Hide Services −" : "All 6 Services +"}
                      </button>
                    </div>
                    {mobileTechExpanded && (
                      <div className="mt-2 grid grid-cols-1 gap-1.5 border-t border-[#e5eff7] pt-2 sm:grid-cols-2">
                        {techStandaloneSpecs.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/tech/${item.slug}`}
                            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                              pathname === `/tech/${item.slug}`
                                ? "bg-[#123c6d] text-white"
                                : "bg-white text-[#153c68] hover:bg-[#eef5fc]"
                            }`}
                          >
                            {item.navLabel} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#eef5fc] text-[#1d5a96]"
                      : "text-[#153c68] hover:bg-[#f7fbfe]"
                  }`}
                >
                  <span>{label}</span>
                  <span aria-hidden="true" className="text-xs text-[#89a5c0]">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mx-auto mt-3 max-w-[1360px] border-t border-[#e5eff7] pt-3 sm:hidden">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ffad13] px-5 py-3 text-sm font-bold text-[#143a66] shadow-sm"
            >
              <span>Free Consultation</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
