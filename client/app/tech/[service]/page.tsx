import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadConversionSection from "../../components/LeadConversionSection";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  SITE_URL,
} from "../../seo";
import { getServiceBySlug } from "../../servicesData";
import { getTechSpecBySlug, techStandaloneSpecs } from "../techDetails";

export function generateStaticParams() {
  return techStandaloneSpecs.map((item) => ({ service: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  const spec = getTechSpecBySlug(slug);
  if (!service || !spec) {
    return { title: "Service not found", robots: { index: false, follow: true } };
  }

  const canonical = `${SITE_URL}/tech/${slug}`;
  const ogImageUrl = `${SITE_URL}${spec.heroImage}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: spec.keywords,
    authors: [{ name: "INPHA", url: SITE_URL }],
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "INPHA",
      title: `${service.seoTitle} | INPHA`,
      description: service.seoDescription,
      url: canonical,
      locale: "en_IN",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 675,
          alt: spec.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | INPHA`,
      description: service.seoDescription,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export default async function TechServiceStandalonePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  const spec = getTechSpecBySlug(slug);
  if (!service || !spec) notFound();

  const otherServices = techStandaloneSpecs.filter((item) => item.slug !== slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Tech Solutions", path: "/tech" },
    { name: spec.navLabel, path: `/tech/${slug}` },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: `${SITE_URL}/tech/${slug}`,
    areaServed: { "@type": "Country", name: "India" },
    provider: {
      "@type": "Organization",
      name: "INPHA",
      url: SITE_URL,
    },
  };

  const faqJsonLd = buildFaqJsonLd(service.faqs);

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
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Dark-Navy Studio Hero with Architectural Grid */}
      <section className="relative overflow-hidden border-b border-[#1d4575] bg-[radial-gradient(circle_at_85%_20%,rgba(255,173,19,0.2),transparent_42%),linear-gradient(135deg,#0b1e38_0%,#123c6d_56%,#0f2c52_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(40px,6.5svh,72px)] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
        <div className="relative mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/70"
            >
              <Link className="transition hover:text-[#ffad13]" href="/">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link className="transition hover:text-[#ffad13]" href="/tech">
                Tech Solutions
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#ffd275]" aria-current="page">
                {spec.navLabel}
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ffd275] backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
              {spec.badge}
            </span>

            <h1 className="mb-0 mt-5 font-serif text-[clamp(30px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {spec.headline}
            </h1>

            <p className="mb-0 mt-4 max-w-[640px] text-[clamp(15px,1.25vw,17.5px)] leading-[1.7] text-white/85">
              {spec.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 max-sm:flex-col">
              <Link
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_10px_24px_rgba(255,173,19,0.28)] transition hover:bg-[#ffc64f] max-sm:w-full"
              >
                <span>Start {spec.navLabel} Project</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/tech"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20 max-sm:w-full"
              >
                <span>All 6 Tech Services</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/15 bg-white/5 p-3 shadow-[0_24px_54px_rgba(5,16,32,0.45)] backdrop-blur-sm">
            <div className="mb-2.5 flex items-center justify-between px-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-white/65">
                inpha.in/tech/{slug}
              </span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#0a192e]">
              <img
                src={spec.heroImage}
                alt={spec.heroAlt}
                loading="eager"
                decoding="async"
                className={`h-full w-full object-cover ${spec.objectPos || "object-center"}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Standalone Service Switcher Bar */}
      <nav
        aria-label="Tech services switcher"
        className="border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-3.5"
      >
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {techStandaloneSpecs.map((item, idx) => {
              const isActive = item.slug === slug;
              return (
                <Link
                  key={item.slug}
                  href={`/tech/${item.slug}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "border-[#ffad13] bg-[#123c6d] text-white shadow-sm"
                      : "border-[#dce8f3] bg-[#f8fbff] text-[#224770] hover:border-[#ffad13] hover:bg-[#fffaf0]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? "text-[#ffd275]" : "text-[#c7860a]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{item.navLabel}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Section 1: Problem vs Solution + 4-Card Deliverable Bento Grid */}
      <section className="border-b border-[#dbe7ef] bg-[#f4f7fb] px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            <div className="rounded-[22px] border border-[#dce6f2] bg-white p-6 shadow-[0_8px_24px_rgba(18,60,109,0.04)] sm:p-7">
              <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-rose-700">
                Why Teams Struggle Today
              </span>
              <p className="mb-0 mt-3.5 text-[15.5px] leading-[1.7] text-[#3f5976]">
                {spec.problemSummary}
              </p>
            </div>
            <div className="rounded-[22px] border border-[#ffad13]/50 bg-white p-6 shadow-[0_8px_24px_rgba(18,60,109,0.05)] sm:p-7">
              <span className="inline-flex rounded-full bg-[#fef6dc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9b6400]">
                The INPHA Solution
              </span>
              <p className="mb-0 mt-3.5 text-[15.5px] leading-[1.7] text-[#1a3e68]">
                {spec.solutionSummary}
              </p>
            </div>
          </div>

          <div className="mt-12">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="m-0 text-xs font-bold uppercase tracking-[0.15em] text-[#e09309]">
                  Core Deliverables
                </p>
                <h2 className="mb-0 mt-1.5 font-serif text-[clamp(26px,3.2vw,38px)] font-bold leading-[1.12] text-[#123c6d]">
                  What INPHA Builds in {spec.navLabel}
                </h2>
              </div>
              <Link
                href={`/contact?service=${slug}`}
                className="text-xs font-bold text-[#1d5a96] underline-offset-4 hover:underline"
              >
                Request custom quote for {spec.navLabel} →
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {service.deliverables.map((item, idx) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-[20px] border border-[#dbe7ef] bg-white p-6 shadow-[0_10px_28px_rgba(18,60,109,0.04)] transition hover:-translate-y-0.5 hover:border-[#ffad13]"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#eef5fc] text-xs font-bold text-[#123c6d]">
                      0{idx + 1}
                    </span>
                    <h3 className="mb-2 mt-4 font-serif text-[19px] font-bold leading-snug text-[#123c6d]">
                      {item.title}
                    </h3>
                    <p className="m-0 text-[13.5px] leading-[1.65] text-[#4a6583]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Tailored Use Cases (Businesses + Schools) + Engineering/Format Stack */}
      <section className="border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 max-w-[740px]">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.15em] text-[#e09309]">
              Tailored Scope
            </p>
            <h2 className="mb-2 mt-1.5 font-serif text-[clamp(26px,3.2vw,38px)] font-bold leading-[1.12] text-[#123c6d]">
              {service.audienceTitle}
            </h2>
            <p className="m-0 text-[15.5px] leading-[1.7] text-[#4a6583]">
              {service.audienceDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            <div className="rounded-[22px] border border-[#dce8f3] border-l-4 border-l-[#ffad13] bg-[#fcfdff] p-6 sm:p-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#b87a08]">
                Businesses · Startups · Creators
              </span>
              <h3 className="mb-4 mt-1.5 font-serif text-[22px] font-bold text-[#123c6d]">
                {spec.useCases.forBusinessesTitle}
              </h3>
              <ul className="m-0 list-none space-y-2.5 p-0 text-[14.5px] text-[#2a4a6b]">
                {spec.useCases.forBusinessesPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] border border-[#dce8f3] border-l-4 border-l-[#123c6d] bg-[#fcfdff] p-6 sm:p-7">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                Schools · Colleges · Academies
              </span>
              <h3 className="mb-4 mt-1.5 font-serif text-[22px] font-bold text-[#123c6d]">
                {spec.useCases.forSchoolsTitle}
              </h3>
              <ul className="m-0 list-none space-y-2.5 p-0 text-[14.5px] text-[#2a4a6b]">
                {spec.useCases.forSchoolsPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technical / Format Specifications Bar */}
          <div className="mt-8 rounded-[22px] bg-[#123c6d] p-6 text-white shadow-[0_14px_34px_rgba(18,60,109,0.16)] sm:p-7">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.15em] text-[#ffd275]">
              {spec.stackTitle}
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {spec.stackItems.map((st) => (
                <div key={st.label} className="border-l border-white/20 pl-4">
                  <p className="m-0 text-[11px] font-bold uppercase tracking-wider text-white/70">
                    {st.label}
                  </p>
                  <p className="mb-0 mt-1 text-sm font-semibold text-white">
                    {st.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 3-Step Delivery Process & Other Tech Services */}
      <section className="border-b border-[#dbe7ef] bg-[#f4f7fb] px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 max-w-[740px]">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.15em] text-[#e09309]">
              Execution Workflow
            </p>
            <h2 className="mb-0 mt-1.5 font-serif text-[clamp(26px,3.2vw,38px)] font-bold leading-[1.12] text-[#123c6d]">
              How INPHA Takes Your {spec.navLabel} Project Live
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
            {service.process.map((step, idx) => (
              <article
                key={step.title}
                className="rounded-[22px] border border-[#dce8f3] bg-white p-6 shadow-[0_8px_22px_rgba(32,82,125,0.04)]"
              >
                <span className="inline-flex rounded-full bg-[#ffad13] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#143a66]">
                  STEP 0{idx + 1}
                </span>
                <h3 className="mb-2 mt-4 font-serif text-[21px] font-bold text-[#123c6d]">
                  {step.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.68] text-[#4a6583]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          {/* Explore Other Standalone Tech Pages */}
          <div className="mt-12 border-t border-[#dce6f2] pt-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="m-0 font-serif text-[22px] font-bold text-[#123c6d]">
                Explore Other Tech &amp; Creative Services
              </h3>
              <Link
                href="/tech"
                className="text-xs font-bold text-[#1d5a96] underline-offset-4 hover:underline"
              >
                View Tech Overview →
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-3.5 max-lg:grid-cols-3 max-sm:grid-cols-1">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/tech/${item.slug}`}
                  className="group rounded-2xl border border-[#dce8f3] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#ffad13]"
                >
                  <p className="m-0 font-serif text-[16px] font-bold text-[#123c6d] group-hover:text-[#1d5a96]">
                    {item.navLabel} →
                  </p>
                  <p className="mb-0 mt-1 text-xs leading-relaxed text-[#587391]">
                    {item.shortNavDesc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white px-[clamp(16px,3.5vw,40px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="mb-6 mt-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
            Frequently asked questions about {service.title}
          </h2>
          <div className="border-t border-[#dbe7ef]">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="border-b border-[#dbe7ef] px-1 py-4"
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
        badgeLabel={`ENQUIRE · ${spec.navLabel.toUpperCase()}`}
        heading={`Start your ${spec.navLabel} project with INPHA`}
        subheading="Tell us your goals, timeline, and whether it's for a school, business, or startup—we will reply directly with a tailored scope."
        defaultService={slug}
      />
    </>
  );
}
