import Link from "next/link";

function UsersIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function DeliveryIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M3 9l1-5h16l1 5" />
      <path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 16v4" />
      <path d="M17 18h4" />
    </svg>
  );
}

const commitments = [
  {
    icon: <UsersIcon />,
    title: "End-to-end consultation",
    highlight: "Planning before any work starts",
    rest: "—aligned around your exact school or project goals.",
  },
  {
    icon: <DeliveryIcon />,
    title: "On-ground and online delivery",
    highlight: "Camps, training and campus setup",
    rest: "; delivered smoothly on-site or remotely where applicable.",
  },
  {
    icon: <ShieldIcon />,
    title: "Dedicated follow-up",
    highlight: "Continued support after delivery",
    rest: "—so your team or website stays supported long term.",
  },
  {
    icon: <SparkleIcon />,
    title: "One connected team",
    highlight: "School services + tech & branding",
    rest: "under one roof, so you never juggle multiple vendors.",
  },
];

const stats = [
  {
    value: "15+",
    label: "Schools served",
  },
  {
    value: "10,000+",
    label: "Students served",
  },
  {
    value: "100%",
    label: "Projects delivered with dedicated support",
  },
];

export default function WhyChooseSection({
  id = "why-choose-inpha",
  fullScreen = false,
}: {
  badgeNumber?: string;
  id?: string;
  fullScreen?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full scroll-mt-20 border-b border-[#dbe7ef] bg-[#f4f8fc] px-[clamp(16px,4vw,32px)] py-[clamp(28px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <h2
              id={`${id}-heading`}
              className="mb-1.5 mt-0 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
            >
              Why choose INPHA
            </h2>
            <p className="m-0 text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
              <strong className="font-semibold text-[#123c6d]">
                Four core commitments
              </strong>{" "}
              guiding every school, student, and technology partnership.
            </p>
          </div>

          <Link
            href="/why-choose-us"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0]"
          >
            <span>Why INPHA</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item) => (
            <article
              key={item.title}
              className="rounded-[20px] border border-[#e3edf5] bg-white p-5 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:border-[#c3d9ec] sm:p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fb] text-[#2e79bd]">
                {item.icon}
              </div>
              <h3 className="m-0 font-serif text-[20px] font-bold leading-snug text-[#123c6d]">
                {item.title}
              </h3>
              <p className="mb-0 mt-2.5 text-[13.5px] leading-relaxed text-[#4a6583]">
                <strong className="font-semibold text-[#123c6d]">
                  {item.highlight}
                </strong>{" "}
                {item.rest}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-[20px] border border-dashed border-[#e5c17d] bg-gradient-to-r from-[#fffdf7] to-[#fff8e7] px-5 py-5 sm:px-8 sm:py-6">
          <div className="grid grid-cols-3 divide-x divide-[#ebd8b2] max-md:grid-cols-1 max-md:divide-x-0 max-md:divide-y">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx === 0
                    ? "pr-6 max-md:pb-5 max-md:pr-0"
                    : idx === 1
                      ? "px-8 max-md:px-0 max-md:py-5"
                      : "pl-8 max-md:pl-0 max-md:pt-5"
                }`}
              >
                <strong className="block font-serif text-[clamp(32px,3.6vw,44px)] font-bold leading-none text-[#123c6d]">
                  {stat.value}
                </strong>
                <p className="mb-0 mt-2.5 text-[13.5px] font-semibold text-[#7a5406]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
