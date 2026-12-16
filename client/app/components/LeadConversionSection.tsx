import EnquiryForm from "./EnquiryForm";

export default function LeadConversionSection({
  badgeNumber = "04",
  badgeLabel = "START A PROJECT",
  heading = "Ready to discuss your school or business goals?",
  subheading = "Share a few quick details below. Whether you need teacher training, a student camp, a website, an app, or brand creatives, our team will map out clear next steps with you.",
  defaultService,
  redirectOnSuccess = true,
  fullScreen = false,
}: {
  badgeNumber?: string;
  badgeLabel?: string;
  heading?: string;
  subheading?: string;
  defaultService?: string;
  redirectOnSuccess?: boolean;
  fullScreen?: boolean;
}) {
  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className={`w-full scroll-mt-20 border-t border-[#dbe7ef] bg-gradient-to-br from-[#f6fafe] via-[#eef5fc] to-[#fffaf0] px-[clamp(16px,4vw,32px)] py-[clamp(28px,5svh,64px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-[1fr_1.05fr] items-start gap-12 max-lg:grid-cols-1 max-lg:gap-8">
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
            id="consultation-heading"
            className="mb-3 mt-4 font-serif text-[clamp(30px,3.8vw,46px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#123c6d]"
          >
            {heading}
          </h2>
          <p className="m-0 max-w-[520px] text-[15px] leading-[1.7] text-[#587391]">
            {subheading}
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#e3edf5] bg-white/90 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fef6dc] text-xs font-bold text-[#b87a08]">
                01
              </span>
              <div>
                <h3 className="m-0 text-sm font-bold text-[#123c6d]">
                  Tell us what you need
                </h3>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[#587391]">
                  Pick your audience type and service—takes under 60 seconds.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-[#e3edf5] bg-white/90 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fef6dc] text-xs font-bold text-[#b87a08]">
                02
              </span>
              <div>
                <h3 className="m-0 text-sm font-bold text-[#123c6d]">
                  Focused discovery conversation
                </h3>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[#587391]">
                  Speak directly with the INPHA education or tech team—no pushy sales scripts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-[#e3edf5] bg-white/90 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fef6dc] text-xs font-bold text-[#b87a08]">
                03
              </span>
              <div>
                <h3 className="m-0 text-sm font-bold text-[#123c6d]">
                  Clear scope &amp; delivery plan
                </h3>
                <p className="m-0 mt-1 text-xs leading-relaxed text-[#587391]">
                  Receive a tailored plan covering deliverables, format (on-site or online) and timeline.
                </p>
              </div>
            </div>
          </div>
        </div>

        <EnquiryForm
          defaultService={defaultService}
          redirectOnSuccess={redirectOnSuccess}
          compact={true}
        />
      </div>
    </section>
  );
}
