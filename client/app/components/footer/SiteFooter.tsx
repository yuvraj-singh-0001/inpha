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
  "text-[13px] text-[#c3d4e6] transition-colors hover:text-[#ffbe3b]";
const columnHeading =
  "mb-4 mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#83a3c4]";

export default function SiteFooter() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "";
  const workingHours = process.env.NEXT_PUBLIC_WORKING_HOURS || "";

  return (
    <footer className="bg-[#f4f8fc] px-[clamp(16px,3.5vw,44px)] pb-5 pt-0">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_90%_10%,rgba(46,121,189,0.22),transparent_42%),linear-gradient(155deg,#0f2d55_0%,#0b2242_60%,#091b35_100%)] px-[clamp(24px,4.5vw,56px)] pt-12 text-[#eaf2f8] shadow-[0_20px_48px_rgba(11,35,67,0.18)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 right-8 select-none font-serif text-[clamp(86px,13vw,170px)] font-bold leading-none tracking-[0.04em] text-white/[0.04]"
        >
          INPHA
        </div>

        <div className="relative z-10 grid gap-x-8 gap-y-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_1.05fr_1.1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              className="inline-flex items-center gap-3"
              href="/"
              aria-label="INPHA home"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px_14px_14px_5px] bg-[linear-gradient(145deg,#ffb31e,#2cbb82_55%,#176abc)] font-serif text-[22px] font-bold text-white shadow-md">
                I
              </span>
              <span>
                <strong className="block text-xl font-bold tracking-[0.06em] text-white">
                  INPHA
                </strong>
                <small className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.16em] text-[#8ab0d4]">
                  EMPOWER · INNOVATE · ELEVATE
                </small>
              </span>
            </Link>

            <p className="mb-4 mt-5 max-w-[300px] text-[13px] leading-[1.7] text-[#b5c9de]">
              Education, technology and creative support built around real
              school, student and business needs.
            </p>
            <Link
              href="/"
              className="text-xs font-bold text-white underline-offset-4 hover:text-[#ffbe3b] hover:underline"
            >
              inpha.in
            </Link>
          </div>

          <nav className="flex flex-col items-start gap-2.5" aria-label="Footer company links">
            <h2 className={columnHeading}>COMPANY</h2>
            {companyLinks.map(([href, label]) => (
              <Link className={linkStyle} key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col items-start gap-2.5" aria-label="Footer services">
            <h2 className={columnHeading}>SERVICES</h2>
            {serviceLinks.map(([href, label]) => (
              <Link className={linkStyle} key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-3 sm:col-span-2 lg:col-span-1">
            <h2 className={columnHeading}>CONTACT</h2>
            {contactAddress || contactPhone || contactEmail || workingHours ? (
              <div className="space-y-1.5 text-[13px] leading-relaxed text-[#c3d4e6]">
                {contactAddress && <p className="m-0">{contactAddress}</p>}
                {(contactPhone || contactEmail) && (
                  <p className="m-0">
                    {[contactPhone, contactEmail].filter(Boolean).join(" · ")}
                  </p>
                )}
                {workingHours && (
                  <p className="m-0 text-xs text-[#8fb0d0]">{workingHours}</p>
                )}
              </div>
            ) : (
              <div className="space-y-1.5 text-[13px] leading-relaxed text-[#c3d4e6]">
                <p className="m-0">On-site &amp; online service delivery</p>
                <p className="m-0 text-[#8fb0d0]">
                  Reach our school or digital team via{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-[#ffbe3b] underline-offset-4 hover:underline"
                  >
                    the enquiry form
                  </Link>
                  .
                </p>
              </div>
            )}

            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-white/90">
              {["WhatsApp", "Instagram", "Facebook", "YouTube", "LinkedIn"].map(
                (channel, idx) => (
                  <span key={channel} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                    )}
                    <Link
                      href="/contact"
                      className="transition-colors hover:text-[#ffbe3b]"
                    >
                      {channel}
                    </Link>
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex min-h-[64px] items-center justify-between border-t border-white/10 text-[#9db7d1] max-sm:flex-col max-sm:items-start max-sm:justify-center max-sm:gap-2.5 max-sm:py-4">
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
