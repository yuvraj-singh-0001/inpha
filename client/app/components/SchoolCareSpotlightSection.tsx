import Link from "next/link";

const schoolCareItems = [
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
    title: "Campus & Environment Setup (online + offline)",
    href: "/school#campus-environment-setup",
  },
];

function PresentationIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M2 3h20" />
      <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
      <path d="m7 21 5-5 5 5" />
    </svg>
  );
}

function PhotoFrameIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8 text-white/35"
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

export default function SchoolCareSpotlightSection({
  badgeNumber = "04",
  id = "school-care",
}: {
  badgeNumber?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full scroll-mt-20 overflow-hidden bg-[radial-gradient(circle_at_88%_88%,rgba(39,179,134,0.28),transparent_44%),linear-gradient(135deg,#185296_0%,#113d73_55%,#0e325e_100%)] px-[clamp(16px,4vw,64px)] py-[clamp(34px,4.5vw,56px)] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-[clamp(24px,4vw,52px)] lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
            <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
              {badgeNumber}
            </span>
            <span className="pr-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
              SCHOOL CARE
            </span>
          </div>

          <h2
            id={`${id}-heading`}
            className="mb-3 mt-4 font-serif text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
          >
            The partner a
            <br />
            school can rely on.
          </h2>

          <p className="m-0 max-w-[540px] text-[15px] leading-[1.6] text-white/80">
            School policy development, teacher training, and campus and
            learning-environment setup — planned with you first, supported
            after delivery.
          </p>

          <ul className="mb-6 mt-5 list-none border-t border-white/15 p-0">
            {schoolCareItems.map((item) => (
              <li key={item.number} className="border-b border-white/15">
                <Link
                  href={item.href}
                  className="group flex items-center justify-between gap-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex min-w-[28px] items-center justify-center rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#ffc44d] transition-colors group-hover:bg-[#ffad13] group-hover:text-[#143a66]">
                      {item.number}
                    </span>
                    <span className="text-[14px] font-medium text-white/95 transition-colors group-hover:text-[#ffd275] sm:text-[15px]">
                      {item.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sm text-white/60 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <Link
              href="/school"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#ffbe33] to-[#ffa408] px-6 py-2.5 text-sm font-bold text-[#143a66] shadow-[0_10px_24px_rgba(255,173,19,0.32)] transition hover:brightness-105"
            >
              <span>Explore School Care</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/contact?service=school-policy-development"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/15"
            >
              Enquire for your school
            </Link>
          </div>
        </div>

        <div className="relative flex justify-end max-lg:justify-center">
          <div className="relative flex min-h-[240px] w-full max-w-[440px] flex-col items-center justify-center rounded-[22px] border border-white/15 bg-[linear-gradient(155deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.04)_55%,rgba(47,190,129,0.18)_100%)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-sm sm:min-h-[300px]">
            <div className="absolute right-3 top-3 z-20 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-[0_14px_30px_rgba(9,24,46,0.28)] sm:-right-3 sm:top-5 sm:gap-2.5 sm:px-4 sm:py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2fbe81] text-white">
                <PresentationIcon />
              </span>
              <span className="text-xs font-bold text-[#123c6d]">
                Dedicated Follow-up
              </span>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <PhotoFrameIcon />
            </div>

            <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0b2649]/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/80 backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
              <span>School Campus · Teacher Training Session</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
