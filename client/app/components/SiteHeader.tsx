"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="sticky top-1.5 z-50 mx-auto w-full max-w-[1240px] px-[clamp(14px,3.5vw,28px)] pt-1.5">
      <header className="relative rounded-[20px] border border-[#dce8f2]/90 bg-white/95 px-4 py-2.5 shadow-[0_8px_26px_rgba(39,77,112,0.12)] backdrop-blur-md sm:px-5 sm:py-3">
        <div className="flex items-center justify-between gap-3 xl:gap-6">
          <Link
            className="flex min-w-0 shrink-0 items-center gap-2.5"
            href="/"
            aria-label="INPHA home"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[50%_50%_45%_45%] bg-[linear-gradient(150deg,#ffb31e_20%,#2cbb82_55%,#176abc)] font-serif text-lg font-bold text-white sm:h-10 sm:w-10 sm:text-xl">
              I
            </span>
            <span className="min-w-0">
              <strong className="block text-lg leading-none tracking-[.03em] text-[#17477c] sm:text-[21px]">
                INPHA
              </strong>
              <small className="mt-1 hidden truncate text-[10px] tracking-[.12em] text-[#7185a0] min-[370px]:block">
                Education · Technology · Creative
              </small>
            </span>
          </Link>

          <nav
            className="hidden items-center justify-center gap-5 xl:flex"
            aria-label="Primary navigation"
          >
            {navItems.map(([href, label]) => {
              const active =
                href === "/" ? pathname === "/" : pathname.startsWith(href);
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

        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="mt-3 max-h-[calc(100svh-96px)] overflow-y-auto border-t border-[#e5eff7] pt-3 xl:hidden"
          >
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {navItems.map(([href, label]) => {
                const active =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);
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
            <div className="mt-3 border-t border-[#e5eff7] pt-3 sm:hidden">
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
    </div>
  );
}
