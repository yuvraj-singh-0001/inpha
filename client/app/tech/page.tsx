import type { Metadata } from "next";
import Link from "next/link";
import LeadConversionSection from "../components/LeadConversionSection";
import {
  buildBreadcrumbJsonLd,
  buildCatalogJsonLd,
  buildFaqJsonLd,
  pageMetadata,
} from "../seo";
import { getServicesForHubSlug } from "../servicesData";
import { techStandaloneSpecs } from "./techDetails";

export const metadata: Metadata = pageMetadata("tech");

export default function TechSolutionsPage() {
  const services = getServicesForHubSlug("tech");
  const allFaqs = services.flatMap((service) => service.faqs);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: "Tech Solutions", path: "/tech" },
  ]);
  const catalogJsonLd = buildCatalogJsonLd(
    services,
    "INPHA Tech & Creative — App Development, Web Development, Video Editing, Graphic Design, Logo Design & Social Media",
    "/tech"
  );
  const faqJsonLd = buildFaqJsonLd(allFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(catalogJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Clean Light Overview Hero */}
      <section className="border-b border-[#dbe7ef] bg-[radial-gradient(circle_at_12%_16%,rgba(255,173,19,0.08),transparent_36%),linear-gradient(180deg,#f7fbfe_0%,#ecf5fb_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(40px,6svh,68px)]">
        <div className="mx-auto max-w-[1360px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1d5a96] shadow-[0_4px_12px_rgba(32,82,125,0.05)]">
            <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
            Tech &amp; Creative · Service Summary
          </span>

          <h1 className="mx-auto mb-0 mt-5 max-w-[960px] font-serif text-[clamp(28px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#123c6d]">
            App, Website, Video, Graphic, Logo &amp; Social Media Services
          </h1>

          <p className="mx-auto mb-0 mt-4 max-w-[760px] text-[clamp(14.5px,1.25vw,17px)] leading-[1.72] text-[#4a6583]">
            Read a quick, clear summary of every INPHA digital and branding service below.
            Whenever you want complete deliverables, process, and specifications, click{" "}
            <strong className="font-semibold text-[#123c6d]">
              Explore in Details
            </strong>{" "}
            on any service.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 max-sm:flex-col">
            <Link
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ffad13] px-7 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_10px_22px_rgba(235,163,36,0.26)] transition hover:bg-[#ffc64f] max-sm:w-full"
              href="#consultation"
            >
              Book Free Tech Consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13] max-sm:w-full"
              href="/services"
            >
              Explore all 12 INPHA services <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Quick Jump Pills for Summary Cards */}
          <div className="mx-auto mt-8 flex max-w-[1200px] flex-wrap justify-center gap-2.5">
            {techStandaloneSpecs.map((spec, idx) => (
              <Link
                key={spec.slug}
                href={`#${spec.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
              >
                <span className="rounded-full bg-[#fef6dc] px-1.5 py-0.5 text-[10px] font-bold text-[#b87a08]">
                  0{idx + 1}
                </span>
                <span>{spec.navLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Complete Summary Grid for All 6 Services */}
      <section className="border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 max-w-[760px]">
            <h2 className="mb-2 mt-0 font-serif text-[clamp(26px,3.3vw,38px)] font-bold leading-[1.1] text-[#123c6d]">
              Everything INPHA Builds in Tech &amp; Creative
            </h2>
            <p className="m-0 text-[15.5px] leading-[1.7] text-[#4a6583]">
              Clear summaries of what each service covers, who it is built for, and quick
              access to its dedicated detail page.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
            {techStandaloneSpecs.map((spec, idx) => {
              const serviceItem = services.find((s) => s.slug === spec.slug);
              return (
                <article
                  id={spec.slug}
                  key={spec.slug}
                  className="group flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#fcfdff] shadow-[0_8px_24px_rgba(32,82,125,0.05)] transition-all duration-300 hover:border-[#ffad13] hover:shadow-[0_16px_36px_rgba(32,82,125,0.1)]"
                >
                  <div>
                    <div className="grid grid-cols-[190px_1fr] gap-5 p-6 max-sm:grid-cols-1">
                      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#e3edf7] bg-[#eaf3fb] max-sm:aspect-[16/9]">
                        <img
                          src={spec.heroImage}
                          alt={spec.heroAlt}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover ${spec.objectPos || "object-center"} transition-transform duration-500 group-hover:scale-[1.04]`}
                        />
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef6dc] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#9b6400]">
                          <span>0{idx + 1}</span>
                          <span>·</span>
                          <span>Tech &amp; Creative</span>
                        </span>
                        <h3 className="mb-0 mt-2.5 font-serif text-[23px] font-bold leading-snug text-[#123c6d]">
                          {spec.navLabel}
                        </h3>
                        <p className="mb-0 mt-2 text-[14px] leading-[1.65] text-[#4a6583]">
                          {serviceItem?.shortDescription || spec.subheadline}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-5">
                      <div className="rounded-2xl border border-[#eaf1f7] bg-white p-4">
                        <p className="m-0 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                          Summary of What Is Covered
                        </p>
                        <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                          {spec.solutionSummary}
                        </p>
                        {serviceItem && (
                          <ul className="mb-0 mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 list-none p-0 text-[13px] text-[#2a4a6b] max-sm:grid-cols-1">
                            {serviceItem.deliverables.map((del) => (
                              <li key={del.title} className="flex items-start gap-1.5">
                                <span className="font-bold text-emerald-500">✓</span>
                                <span>{del.title}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eff6] bg-white px-6 py-4">
                    <span className="text-xs font-semibold text-[#587391]">
                      For Schools (B2B) &amp; Businesses (B2C)
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/contact?service=${spec.slug}`}
                        className="text-xs font-bold text-[#1d5a96] underline-offset-4 transition hover:underline"
                      >
                        Quick Enquire ↗
                      </Link>
                      <Link
                        href={`/tech/${spec.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#ffad13] px-4 py-2 text-xs font-bold text-[#143a66] shadow-[0_6px_14px_rgba(235,163,36,0.2)] transition hover:bg-[#ffc64f]"
                      >
                        <span>Explore in Details</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs (Warm Ivory) */}
      <section className="border-t border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="mb-6 mt-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
            Frequently asked questions about Tech &amp; Creative
          </h2>
          <div className="border-t border-[#e7e2d4]">
            {allFaqs.map((faq) => (
              <details
                key={faq.question}
                className="border-b border-[#e7e2d4] px-1 py-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#183f6d]">
                  <span>{faq.question}</span>
                  <span className="text-xl text-[#e9a323]">+</span>
                </summary>
                <p className="mb-0 mt-2.5 max-w-[820px] text-sm leading-relaxed text-[#607995]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <LeadConversionSection
        badgeNumber="04"
        badgeLabel="TECH & CREATIVE CONSULTATION"
        heading="Plan your App, Website, Video, Brand Design or Social Campaign"
        subheading="Tell us what you are looking for—our team will reply with the right approach and timeline."
        defaultService="app-development"
      />
    </>
  );
}
