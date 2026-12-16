import Link from "next/link";

export default function ExploreServicesSection({
  badgeNumber = "02",
  badgeLabel = "EXPLORE",
  heading = "Explore our services",
  subheading = "Practical support for schools and students, plus technology and creative services for growing businesses.",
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
  return (
    <section
      className={`w-full scroll-mt-20 border-y border-[#dbe7ef] bg-white px-[clamp(16px,4vw,32px)] py-[clamp(28px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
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

        <div className="mb-3">
          <h2 className="m-0 font-serif text-[clamp(30px,4vw,54px)] font-bold leading-tight tracking-[-.035em] text-[#123c6d]">
            {heading}
          </h2>
        </div>
        <p className="mb-7 mt-0 max-w-4xl text-[clamp(14px,1.2vw,16px)] leading-relaxed text-[#587391]">
          {subheading}
        </p>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <article className="relative isolate flex min-h-[clamp(270px,36svh,355px)] flex-col justify-between overflow-hidden rounded-[18px] bg-gradient-to-br from-[#2875bb] to-[#174c84] p-6 text-white shadow-[0_12px_24px_rgba(17,44,72,0.12)] sm:px-8 sm:pb-[30px] sm:pt-10 before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] before:bg-[size:29px_29px]">
            <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3 py-[7px] text-[10px] font-extrabold uppercase tracking-[.08em]">
              School &amp; student support
            </span>
            <h3 className="relative mb-2.5 mt-3 max-w-[520px] font-serif text-[clamp(30px,3vw,38px)] font-semibold leading-[1.08] tracking-[-.045em] text-white">
              School &amp; Student Services
            </h3>
            <p className="relative m-0 max-w-[470px] text-sm font-medium leading-relaxed text-white/85">
              Practical school support, policy development, teacher training and
              campus setup, plus student camps and workshops—delivered on-site
              and online.
            </p>
            <div className="relative mt-[26px] flex flex-wrap gap-2">
              <Link
                className="rounded-full border border-white/35 px-[11px] py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                href="/school"
              >
                School Care
              </Link>
              <Link
                className="rounded-full border border-white/35 px-[11px] py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                href="/student"
              >
                Student Programs
              </Link>
            </div>
            <Link
              className="relative mt-[18px] inline-flex items-center gap-3 text-xs font-bold text-white"
              href="/school"
            >
              Explore school services{" "}
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white text-[#173d68] transition hover:translate-x-1">
                →
              </span>
            </Link>
          </article>

          <article className="relative isolate flex min-h-[clamp(270px,36svh,355px)] flex-col justify-between overflow-hidden rounded-[18px] bg-gradient-to-br from-[#1c3e67] to-[#102844] p-6 text-white shadow-[0_12px_24px_rgba(17,44,72,0.12)] sm:px-8 sm:pb-[30px] sm:pt-10 lg:mt-9 before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] before:bg-[size:29px_29px]">
            <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3 py-[7px] text-[10px] font-extrabold uppercase tracking-[.08em]">
              Technology &amp; creative
            </span>
            <h3 className="relative mb-2.5 mt-3 font-serif text-[clamp(30px,3vw,38px)] font-semibold leading-[1.08] tracking-[-.045em] text-white">
              Tech &amp; Creative Services
            </h3>
            <p className="relative m-0 max-w-[470px] text-sm font-medium leading-relaxed text-white/85">
              App development, website design, video, graphic and logo design,
              and social media support—all from one creative technology team.
            </p>
            <div className="relative mt-[26px] flex flex-wrap gap-2">
              <Link
                className="rounded-full border border-white/35 px-[11px] py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                href="/appweb"
              >
                App &amp; Web
              </Link>
              <Link
                className="rounded-full border border-white/35 px-[11px] py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                href="/creative"
              >
                Creative Studio
              </Link>
              <Link
                className="rounded-full border border-white/35 px-[11px] py-1.5 text-[11px] font-bold text-white transition hover:bg-white/15"
                href="/social"
              >
                Social Media
              </Link>
            </div>
            <Link
              className="relative mt-[18px] inline-flex items-center gap-3 text-xs font-bold text-white"
              href="/tech"
            >
              Explore tech solutions{" "}
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white text-[#173d68] transition hover:translate-x-1">
                →
              </span>
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
