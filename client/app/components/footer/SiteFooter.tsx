import Link from "next/link";

const companyLinks = [
  ["/about", "About Us"],
  ["/services", "All Services"],
  ["/portfolio", "Portfolio"],
  ["/why-choose-us", "Why INPHA"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

const serviceLinks = [
  ["/school", "School Care"],
  ["/student", "Student Programs"],
  ["/tech", "Tech Solutions"],
  ["/appweb", "App & Web Development"],
  ["/creative", "Creative Studio"],
  ["/social", "Social Media Marketing"],
];

const linkStyle =
  "text-[13.5px] text-[#c8d8ea] transition-colors hover:text-[#ffbe3b]";
const columnHeading =
  "mb-4 mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8eb0d2]";

function PhoneIcon() {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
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
      <rect height="16" rx="2" width="20" x="2" y="4" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.86 9.86 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.31-1.97 1.39-.5.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.33 2.39 1.48.3.15.48.12.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

function InstagramIcon() {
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
      <rect height="20" rx="5" width="20" x="2" y="2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H8v3h2.4v8h3.1z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM5 10h3.8v9.8H5V10zm6 0h3.6v1.3h.1c.5-.9 1.7-1.7 3.5-1.7 3.7 0 4.4 2.4 4.4 5.6v4.6h-3.8v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1v4.2H11V10z" />
    </svg>
  );
}

export default function SiteFooter() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "";
  const workingHours = process.env.NEXT_PUBLIC_WORKING_HOURS || "";
  const whatsappNumber = (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ""
  ).replace(/\D/g, "");

  const socialChannels = [
    {
      name: "WhatsApp",
      href: whatsappNumber
        ? `https://wa.me/${whatsappNumber}`
        : "/contact?channel=whatsapp",
      external: Boolean(whatsappNumber),
      icon: <WhatsAppIcon />,
      style:
        "border-[#25D366]/45 bg-[#25D366]/15 text-[#5bf293] hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#082213]",
    },
    {
      name: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "/contact?channel=instagram",
      external: Boolean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
      icon: <InstagramIcon />,
      style:
        "border-[#ff6b9d]/45 bg-[#ff6b9d]/15 text-[#ff9ec0] hover:border-[#ff6b9d] hover:bg-gradient-to-tr hover:from-[#f58529] hover:via-[#dd2a7b] hover:to-[#8134af] hover:text-white",
    },
    {
      name: "Facebook",
      href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "/contact?channel=facebook",
      external: Boolean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
      icon: <FacebookIcon />,
      style:
        "border-[#4d9cff]/45 bg-[#4d9cff]/15 text-[#8cc2ff] hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
    },
    {
      name: "YouTube",
      href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "/contact?channel=youtube",
      external: Boolean(process.env.NEXT_PUBLIC_YOUTUBE_URL),
      icon: <YouTubeIcon />,
      style:
        "border-[#ff5a5a]/45 bg-[#ff5a5a]/15 text-[#ff9b9b] hover:border-[#ff2e2e] hover:bg-[#ff2e2e] hover:text-white",
    },
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "/contact?channel=linkedin",
      external: Boolean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
      icon: <LinkedInIcon />,
      style:
        "border-[#38a3ff]/45 bg-[#38a3ff]/15 text-[#7ec4ff] hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
    },
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[radial-gradient(circle_at_90%_10%,rgba(46,121,189,0.22),transparent_42%),linear-gradient(155deg,#0f2d55_0%,#0b2242_60%,#091b35_100%)] px-[clamp(16px,4vw,64px)] pt-[clamp(36px,5svh,56px)] text-[#eaf2f8]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-[clamp(16px,4vw,64px)] select-none font-serif text-[clamp(76px,13vw,180px)] font-bold leading-none tracking-[0.04em] text-white/[0.04]"
      >
        INPHA
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid gap-x-8 gap-y-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_1fr_1.2fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              className="inline-flex items-center transition hover:opacity-90"
              href="/"
              aria-label="INPHA home"
            >
              <img
                src="/images/inpha-logo-light.png"
                alt="INPHA — Empower, Innovate, Elevate"
                width={940}
                height={259}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>

            <p className="mb-4 mt-5 max-w-[310px] text-[13.5px] leading-[1.7] text-[#b5c9de]">
              Education, technology and creative support built around real
              school, student and business needs.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffbe3b] underline-offset-4 hover:underline"
            >
              <span>inpha.in</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <nav
            className="flex flex-col items-start gap-2.5"
            aria-label="Footer company links"
          >
            <h2 className={columnHeading}>COMPANY</h2>
            {companyLinks.map(([href, label]) => (
              <Link className={linkStyle} key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <nav
            className="flex flex-col items-start gap-2.5"
            aria-label="Footer services"
          >
            <h2 className={columnHeading}>SERVICES</h2>
            {serviceLinks.map(([href, label]) => (
              <Link className={linkStyle} key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-3 sm:col-span-2 lg:col-span-1">
            <h2 className={columnHeading}>DIRECT CONTACT &amp; SOCIAL</h2>

            <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {contactPhone ? (
                <a
                  href={`tel:${contactPhone.replace(/[^\d+]/g, "")}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition hover:border-[#ffbe3b]/60 hover:bg-white/[0.1]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ffad13] text-[#143a66]">
                    <PhoneIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#8eb0d2]">
                      Mobile / Call
                    </span>
                    <span className="block truncate text-xs font-semibold text-white group-hover:text-[#ffbe3b]">
                      {contactPhone}
                    </span>
                  </span>
                </a>
              ) : (
                <Link
                  href="/contact?channel=phone"
                  className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition hover:border-[#ffbe3b]/60 hover:bg-white/[0.1]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ffad13] text-[#143a66]">
                    <PhoneIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#8eb0d2]">
                      Mobile / Callback
                    </span>
                    <span className="block truncate text-xs font-semibold text-white group-hover:text-[#ffbe3b]">
                      Request direct phone call →
                    </span>
                  </span>
                </Link>
              )}

              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition hover:border-[#56d69d]/60 hover:bg-white/[0.1]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2fbe81] text-white">
                    <MailIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#8eb0d2]">
                      Email / Gmail
                    </span>
                    <span className="block truncate text-xs font-semibold text-white group-hover:text-[#5bf293]">
                      {contactEmail}
                    </span>
                  </span>
                </a>
              ) : (
                <Link
                  href="/contact?channel=email"
                  className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition hover:border-[#56d69d]/60 hover:bg-white/[0.1]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2fbe81] text-white">
                    <MailIcon />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#8eb0d2]">
                      Email / Gmail
                    </span>
                    <span className="block truncate text-xs font-semibold text-white group-hover:text-[#5bf293]">
                      Send an email enquiry →
                    </span>
                  </span>
                </Link>
              )}
            </div>

            {(contactAddress || workingHours) && (
              <div className="space-y-1 text-xs text-[#9cb8d4]">
                {contactAddress && <p className="m-0">{contactAddress}</p>}
                {workingHours && <p className="m-0">{workingHours}</p>}
              </div>
            )}

            <div className="mt-1 w-full">
              <p className="mb-2 mt-0 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8eb0d2]">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {socialChannels.map((item) =>
                  item.external ? (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${item.style}`}
                    >
                      {item.icon}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-label={item.name}
                      title={item.name}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${item.style}`}
                    >
                      {item.icon}
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-h-[64px] items-center justify-between border-t border-white/10 text-[#9db7d1] max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-2.5 max-sm:py-4">
          <small className="text-xs">
            © {new Date().getFullYear()} INPHA · All rights reserved
          </small>
          <div className="flex items-center gap-3 text-xs">
            <Link className={linkStyle} href="/privacy">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <Link className={linkStyle} href="/terms">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
