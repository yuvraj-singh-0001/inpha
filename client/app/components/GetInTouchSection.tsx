import Link from "next/link";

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

function CampIcon() {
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
      <path d="M3 20h18L12 4 3 20z" />
      <path d="M12 13v7" />
      <path d="M9.5 20 12 14l2.5 6" />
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

function ChatBubbleIcon() {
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
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function GetInTouchSection({
  id = "get-in-touch",
  fullScreen = false,
}: {
  id?: string;
  fullScreen?: boolean;
}) {
  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
    /\D/g,
    ""
  );
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "/contact?channel=whatsapp";

  const cards = [
    {
      title: "School enquiry",
      subtitle: "Policy, training, campus setup",
      href: "/contact?audience=School+%2F+Institution&service=school-policy-development",
      icon: <GraduationCapIcon />,
      iconStyle: "bg-[#ffad13] text-[#143a66]",
      external: false,
    },
    {
      title: "Parent enquiry",
      subtitle: "Camps and workshops",
      href: "/contact?audience=Parent+%2F+Student&service=summer-camp",
      icon: <CampIcon />,
      iconStyle: "bg-[#ffad13] text-[#143a66]",
      external: false,
    },
    {
      title: "Project enquiry",
      subtitle: "Apps, web, creative, social",
      href: "/contact?audience=Business+%2F+Startup&service=app-development",
      icon: <MonitorIcon />,
      iconStyle: "bg-[#ffad13] text-[#143a66]",
      external: false,
    },
    {
      title: "WhatsApp",
      subtitle: "Chat directly with our team",
      href: whatsappHref,
      icon: <ChatBubbleIcon />,
      iconStyle: "bg-[#2fbe81] text-white",
      external: Boolean(whatsappNumber),
    },
  ];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full scroll-mt-20 bg-[#f4f8fc] px-[clamp(16px,4vw,32px)] pb-[clamp(32px,5svh,56px)] pt-[clamp(24px,4svh,52px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_10%_95%,rgba(39,179,134,0.22),transparent_40%),linear-gradient(145deg,#123969_0%,#0f2f58_55%,#0b2343_100%)] px-[clamp(18px,4vw,52px)] py-[clamp(28px,5svh,56px)] text-white shadow-[0_20px_48px_rgba(11,35,67,0.22)] sm:rounded-[28px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
        />

        <div className="relative z-10">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
              GET IN TOUCH
            </span>
          </div>

          <h2
            id={`${id}-heading`}
            className="mb-0 mt-5 max-w-[580px] font-serif text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
          >
            Tell us what you need.
            <br />
            We&apos;ll take it from there.
          </h2>

          <svg
            aria-hidden="true"
            className="my-7 h-5 w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1200 24"
          >
            <path
              d="M2 12 C 180 2, 360 22, 540 12 C 720 2, 920 22, 1198 10"
              fill="none"
              stroke="#ffad13"
              strokeDasharray="2 10"
              strokeLinecap="round"
              strokeOpacity="0.65"
              strokeWidth="2.5"
            />
          </svg>

          <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {cards.map((card) => {
              const cardContent = (
                <>
                  <div>
                    <div
                      className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${card.iconStyle}`}
                    >
                      {card.icon}
                    </div>
                    <h3 className="m-0 font-serif text-[21px] font-bold leading-snug text-white">
                      {card.title}
                    </h3>
                    <p className="mb-0 mt-1.5 text-[13px] leading-relaxed text-white/70">
                      {card.subtitle}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#ffbe3b]">
                    <span>Start</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition-transform group-hover:translate-x-1 group-hover:bg-[#ffad13] group-hover:text-[#143a66]">
                      →
                    </span>
                  </span>
                </>
              );

              const className =
                "group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xs transition hover:border-[#ffad13]/60 hover:bg-white/[0.11]";

              return card.external ? (
                <a
                  key={card.title}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {cardContent}
                </a>
              ) : (
                <Link key={card.title} href={card.href} className={className}>
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
