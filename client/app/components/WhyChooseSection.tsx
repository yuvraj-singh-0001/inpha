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
      strokeWidth="1.9"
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
      strokeWidth="1.9"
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
      strokeWidth="1.9"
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
      strokeWidth="1.9"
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
    tag: "Planning",
    accentBar: "from-[#2e79bd] to-[#4f9ce0]",
    iconBg: "bg-[#eaf3fc] text-[#1d5a96] group-hover:bg-[#2e79bd] group-hover:text-white",
    tagClass: "bg-[#eef5fc] text-[#1d5a96]",
    icon: <UsersIcon />,
    title: "End-to-end consultation",
    highlight: "Clear discovery & planning",
    rest: "before any work begins—mapped to your school, student batch, or digital goal.",
    point: "Tailored scope & timeline",
  },
  {
    tag: "Execution",
    accentBar: "from-[#ffad13] to-[#ffc857]",
    iconBg: "bg-[#fff6dc] text-[#b87a08] group-hover:bg-[#ffad13] group-hover:text-[#143a66]",
    tagClass: "bg-[#fff7df] text-[#9a6504]",
    icon: <DeliveryIcon />,
    title: "On-ground and online delivery",
    highlight: "Campus workshops, camps & setup",
    rest: "delivered on-site, paired with seamless online programs, apps, and websites.",
    point: "School & remote ready",
  },
  {
    tag: "Support",
    accentBar: "from-[#2fbe81] to-[#56d69d]",
    iconBg: "bg-[#e7f8f0] text-[#158454] group-hover:bg-[#2fbe81] group-hover:text-white",
    tagClass: "bg-[#e8f8f1] text-[#158454]",
    icon: <ShieldIcon />,
    title: "Dedicated follow-up",
    highlight: "Ongoing support after delivery",
    rest: "so teachers, students, and digital teams stay confident well after launch.",
    point: "Post-delivery handholding",
  },
  {
    tag: "Unified",
    accentBar: "from-[#123c6d] to-[#2e79bd]",
    iconBg: "bg-[#eaf0f8] text-[#123c6d] group-hover:bg-[#123c6d] group-hover:text-white",
    tagClass: "bg-[#edf2f8] text-[#123c6d]",
    icon: <SparkleIcon />,
    title: "One connected team",
    highlight: "Education + tech + branding",
    rest: "under one roof—eliminating multi-vendor delays, gaps, and extra handoffs.",
    point: "Single trusted partner",
  },
];

const stats = [
  {
    value: "10+",
    label: "Partner schools",
  },
  {
    value: "1,500+",
    label: "Students engaged in camps & workshops",
  },
  {
    value: "Direct",
    label: "Consultation & post-delivery support",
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
      className={`w-full scroll-mt-20 border-b border-[#dbe7ef] bg-gradient-to-b from-[#f4f8fc] to-[#eef5fb] px-[clamp(16px,4vw,32px)] py-[clamp(32px,5.5svh,68px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto w-full max-w-[1340px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div>
            <h2
              id={`${id}-heading`}
              className="mb-2 mt-0 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
            >
              Why schools, parents &amp; brands choose INPHA
            </h2>
            <p className="m-0 max-w-[740px] text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16.5px]">
              <strong className="font-semibold text-[#123c6d]">
                Four practical commitments
              </strong>{" "}
              connecting thoughtful consultation, reliable on-site &amp; digital
              execution, and{" "}
              <strong className="font-semibold text-[#123c6d]">
                long-term follow-up
              </strong>
              .
            </p>
          </div>

          <Link
            href="/why-choose-us"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0] max-sm:w-full"
          >
            <span>Explore Why INPHA</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {commitments.map((item) => (
            <article
              key={item.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white p-5 shadow-[0_12px_30px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,82,125,0.12)] sm:p-6"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accentBar}`}
              />

              <div>
                <div className="mb-4 flex items-center justify-between gap-2 pt-1">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${item.iconBg}`}
                  >
                    {item.icon}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${item.tagClass}`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h3 className="m-0 font-serif text-[21px] font-bold leading-snug text-[#123c6d]">
                  {item.title}
                </h3>

                <p className="mb-0 mt-2.5 text-[14px] leading-[1.65] text-[#4a6583]">
                  <strong className="font-semibold text-[#123c6d]">
                    {item.highlight}
                  </strong>{" "}
                  {item.rest}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[#eef4f9] pt-3.5 text-xs font-semibold text-[#1d5a96]">
                <span className="font-bold text-emerald-500" aria-hidden="true">
                  ✓
                </span>
                <span>{item.point}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-[18px] border border-[#e6d7b2] bg-[#fffdf7] px-5 py-4 sm:mt-6 sm:px-7 sm:py-4">
          <div className="grid grid-cols-1 divide-y divide-[#ebd8b2] md:grid-cols-3 md:divide-x md:divide-y-0">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx === 0
                    ? "pb-3.5 md:pb-0 md:pr-6"
                    : idx === 1
                      ? "py-3.5 md:px-6 md:py-0"
                      : "pt-3.5 md:pl-6 md:pt-0"
                }`}
              >
                <strong className="block font-serif text-[clamp(24px,2.6vw,34px)] font-bold leading-none text-[#123c6d]">
                  {stat.value}
                </strong>
                <p className="mb-0 mt-1.5 text-[13px] font-medium leading-snug text-[#7a5406]">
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
