import Link from "next/link";
import LeadConversionSection from "../components/LeadConversionSection";
import TestimonialsSection from "../components/TestimonialsSection";
import WhyChooseSection from "../components/WhyChooseSection";
import { buildBreadcrumbJsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata("why");

export default function WhyChooseUsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Why Choose Us", path: "/why-choose-us" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(36px,5svh,64px)] pt-[clamp(32px,5svh,64px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-6 flex max-w-[900px] justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Why Choose INPHA</span>
        </nav>

        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
          INPHA / WHY US
        </p>
        <h1 className="mx-auto max-w-[840px] font-serif text-[clamp(38px,5.2vw,66px)] font-bold leading-[1.03] tracking-[-.04em] text-[#123c6d]">
          One connected partner for schools, students and growing brands.
        </h1>
        <p className="mx-auto mb-0 mt-5 max-w-[650px] text-[17px] leading-[1.7] text-[#587391]">
          From early consultation to delivery and dedicated follow-up, INPHA
          brings education, technology and creative execution under one roof.
        </p>
      </section>

      <WhyChooseSection badgeNumber="01" />

      <TestimonialsSection badgeNumber="02" showFilter={true} />

      <section className="mx-auto max-w-[1340px] px-[clamp(16px,4vw,32px)] py-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <article
            id="school-principal"
            className="scroll-mt-24 flex flex-col justify-between rounded-[22px] border border-[#dce8f3] bg-white p-6 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
          >
            <div>
              <span className="inline-flex rounded-full bg-[#eef5fc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                For Schools
              </span>
              <h2 className="mb-2.5 mt-3 font-serif text-[22px] font-bold text-[#123c6d]">
                School Care Partnerships
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[#4a6583]">
                <strong className="font-semibold text-[#123c6d]">
                  School policy development, interactive teacher training
                </strong>{" "}
                and campus learning-environment setup—supported on-site &amp;
                online after delivery.
              </p>
            </div>
            <Link
              href="/school"
              className="mt-5 inline-flex text-xs font-bold text-[#1d5a96] hover:underline"
            >
              Explore School Care →
            </Link>
          </article>

          <article
            id="parent-feedback"
            className="scroll-mt-24 flex flex-col justify-between rounded-[22px] border border-[#dce8f3] bg-white p-6 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
          >
            <div>
              <span className="inline-flex rounded-full bg-[#e8f8f1] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#158454]">
                For Parents &amp; Students
              </span>
              <h2 className="mb-2.5 mt-3 font-serif text-[22px] font-bold text-[#123c6d]">
                Student Programs &amp; Camps
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[#4a6583]">
                <strong className="font-semibold text-[#123c6d]">
                  Summer camps, winter camps, workshops &amp; skill labs
                </strong>{" "}
                built for public speaking, creative thinking, design, and
                real-world confidence.
              </p>
            </div>
            <Link
              href="/student"
              className="mt-5 inline-flex text-xs font-bold text-[#158454] hover:underline"
            >
              Explore Student Programs →
            </Link>
          </article>

          <article
            id="business-client"
            className="scroll-mt-24 flex flex-col justify-between rounded-[22px] border border-[#dce8f3] bg-white p-6 shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(32,82,125,0.1)]"
          >
            <div>
              <span className="inline-flex rounded-full bg-[#fff7df] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#9a6504]">
                For Businesses
              </span>
              <h2 className="mb-2.5 mt-3 font-serif text-[22px] font-bold text-[#123c6d]">
                Tech &amp; Creative Execution
              </h2>
              <p className="m-0 text-sm leading-relaxed text-[#4a6583]">
                <strong className="font-semibold text-[#123c6d]">
                  App development, website design, video editing, graphic &amp;
                  logo design
                </strong>{" "}
                plus social media campaigns—all from one creative tech team.
              </p>
            </div>
            <Link
              href="/tech"
              className="mt-5 inline-flex text-xs font-bold text-[#b87a08] hover:underline"
            >
              Explore Tech &amp; Creative →
            </Link>
          </article>
        </div>
      </section>

      <LeadConversionSection
        badgeNumber="03"
        badgeLabel="FREE CONSULTATION"
        heading="Start a conversation with INPHA"
        subheading="Share what your school or business is planning and our team will map out clear next steps."
      />
    </>
  );
}
