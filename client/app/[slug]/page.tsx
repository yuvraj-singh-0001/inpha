import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadConversionSection from "../components/LeadConversionSection";
import { pages } from "../content";
import {
  buildBreadcrumbJsonLd,
  buildCatalogJsonLd,
  buildFaqJsonLd,
  pageMetadata,
} from "../seo";
import { getServiceHref, getServicesForHubSlug } from "../servicesData";

const serviceSlugs = [
  "school",
  "student",
  "tech",
  "appweb",
  "creative",
  "social",
] as const;

const hubLabels: Record<(typeof serviceSlugs)[number], string> = {
  school: "School Care",
  student: "Student Programs",
  tech: "Tech Solutions",
  appweb: "App & Web Development",
  creative: "Creative Studio",
  social: "Social Media Management",
};

const serviceGalleryMap: Record<
  string,
  Array<{ src: string; alt: string }>
> = {
  "school-policy-development": [
    {
      src: "/images/school-campus-planning.jpg",
      alt: "INPHA school policy development planning session with educators",
    },
  ],
  "teacher-training": [
    {
      src: "/images/teacher-training-session.jpg",
      alt: "INPHA teacher training workshop with school faculty",
    },
  ],
  "campus-environment-setup": [
    {
      src: "/images/campus-classroom-setup.jpg",
      alt: "Modern organized school classroom environment setup by INPHA",
    },
    {
      src: "/images/campus-playground-setup.jpg",
      alt: "Outdoor school campus playground and activity environment setup",
    },
  ],
  "summer-camp": [
    {
      src: "/images/camp-summer-cricket.jpg",
      alt: "Students enjoying outdoor cricket and team activities at INPHA Summer Camp",
    },
    {
      src: "/images/camp-chess-indoor.jpg",
      alt: "Students focused in indoor chess and mind-sport session at INPHA camp",
    },
  ],
  "winter-camp": [
    {
      src: "/images/camp-winter-basketball.jpg",
      alt: "Students playing outdoor basketball during INPHA Winter Camp",
    },
    {
      src: "/images/camp-chess-indoor.jpg",
      alt: "Indoor chess and collaborative skill-building session during INPHA Winter Camp",
    },
  ],
  "specialized-workshops": [
    {
      src: "/images/workshop-digital-safety.jpg",
      alt: "INPHA digital footprint and online safety workshop for students",
    },
    {
      src: "/images/workshop-first-aid-cpr.jpg",
      alt: "First-aid and CPR life-saving awareness training session for students",
    },
    {
      src: "/images/workshop-fire-safety.jpg",
      alt: "School campus fire safety drill and awareness demonstration by INPHA",
    },
  ],
  "public-speaking": [
    {
      src: "/images/skill-debate-speaking.jpg",
      alt: "Student speaking confidently at podium during INPHA Public Speaking workshop",
    },
  ],
  "creative-writing": [
    {
      src: "/images/skill-thinking-collaboration.jpg",
      alt: "Students collaborating on creative writing and group storytelling tasks",
    },
  ],
  "critical-thinking": [
    {
      src: "/images/skill-thinking-collaboration.jpg",
      alt: "Students discussing and analyzing ideas in INPHA Critical Thinking lab",
    },
  ],
  "design-thinking": [
    {
      src: "/images/skill-design-prototyping.jpg",
      alt: "Students creating hands-on prototypes in INPHA Design Thinking workshop",
    },
  ],
  "design-intelligence": [
    {
      src: "/images/skill-design-prototyping.jpg",
      alt: "Students exploring visual layout and design intelligence concepts",
    },
  ],
  "debating-skills": [
    {
      src: "/images/skill-debate-speaking.jpg",
      alt: "Inter-team school debate round with moderator and student speakers",
    },
  ],
};

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(slug);
}

export default async function ServiceHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();

  const hubTitle =
    hubLabels[slug as (typeof serviceSlugs)[number]] || page.title;
  const services = getServicesForHubSlug(slug);
  const allFaqs = services.flatMap((service) => service.faqs);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: hubTitle, path: `/${slug}` },
  ]);
  const catalogJsonLd = buildCatalogJsonLd(
    services,
    `INPHA ${hubTitle}`,
    `/${slug}`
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
      {allFaqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(32px,5svh,64px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-7 flex max-w-[900px] flex-wrap justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="underline-offset-4 hover:underline" href="/services">
            Services
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{hubTitle}</span>
        </nav>

        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
          INPHA / {slug.toUpperCase()}
        </p>
        <h1 className="mx-auto max-w-[920px] font-serif text-[clamp(38px,5.4vw,66px)] font-bold leading-[1.02] tracking-[-.04em] text-[#123c6d]">
          {page.title}
        </h1>
        <p className="mx-auto my-6 max-w-[680px] text-[17px] leading-[1.7] text-[#587391]">
          {page.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 max-sm:flex-col">
          <Link
            className="inline-flex items-center gap-3 rounded-full bg-[#ffad13] px-6 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
            href="#consultation"
          >
            Get Free Consultation <span aria-hidden="true">↗</span>
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-3 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13]"
            href="/services"
          >
            All 12 INPHA Services <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mx-auto mt-8 flex max-w-[920px] flex-wrap justify-center gap-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`#${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
            >
              <span className="rounded-full bg-[#fef6dc] px-1.5 py-0.5 text-[10px] font-bold text-[#b87a08]">
                {service.number}
              </span>
              <span>{service.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {slug === "tech" && (
        <section className="mx-auto max-w-[1184px] px-7 pt-14 max-md:px-[22px]">
          <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            {[
              {
                href: "/appweb",
                label: "App & Web",
                desc: "Mobile apps, custom web applications and fast, SEO-ready websites.",
              },
              {
                href: "/creative",
                label: "Creative Studio",
                desc: "Video editing, graphic design collateral and distinctive logo design.",
              },
              {
                href: "/social",
                label: "Social Media",
                desc: "Reusable social media templates, content calendars and campaign management.",
              },
            ].map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group rounded-2xl border border-[#dbe7ef] bg-white p-6 shadow-[0_6px_20px_rgba(32,82,125,0.05)] transition hover:border-[#ffad13]"
              >
                <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#e9a323]">
                  Dedicated hub
                </p>
                <h2 className="mb-2 mt-2 font-serif text-2xl font-bold text-[#123c6d] group-hover:text-[#1d5a96]">
                  {hub.label} →
                </h2>
                <p className="m-0 text-sm leading-relaxed text-[#587391]">
                  {hub.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="divide-y divide-[#dbe7ef]">
        {services.map((service, index) => (
          <section
            key={service.slug}
            id={service.slug}
            className="mx-auto max-w-[1184px] scroll-mt-24 px-7 py-16 max-md:px-[22px] max-md:py-12"
          >
            <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-10 max-lg:grid-cols-1">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#f1f7fd] px-2.5 py-1">
                  <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
                    0{index + 1}
                  </span>
                  <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                    {service.lineLabel}
                  </span>
                </div>

                <h2 className="mb-2.5 mt-4 font-serif text-[clamp(30px,3.8vw,44px)] font-bold leading-[1.08] text-[#123c6d]">
                  {service.title}
                </h2>
                <p className="m-0 font-serif text-lg font-medium text-[#1d5a96]">
                  {service.heroHeadline}
                </p>
                <p className="mb-0 mt-4 leading-[1.7] text-[#587391]">
                  {service.audienceDescription}
                </p>

                <ul className="mt-5 list-none space-y-2.5 p-0 text-sm text-[#355679]">
                  {service.audiencePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-bold text-emerald-500">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#123864] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#1d4e89]"
                  >
                    Enquire about {service.title} <span aria-hidden="true">↗</span>
                  </Link>
                  {slug === "tech" && (
                    <Link
                      href={getServiceHref(service)}
                      className="text-xs font-bold text-[#1d5a96] underline-offset-4 hover:underline"
                    >
                      Open in {service.parentHubLabel} →
                    </Link>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                {serviceGalleryMap[service.slug] && (
                  <div
                    className={`grid gap-3 ${
                      serviceGalleryMap[service.slug].length >= 3
                        ? "grid-cols-3 max-sm:grid-cols-1"
                        : serviceGalleryMap[service.slug].length === 2
                          ? "grid-cols-2 max-sm:grid-cols-1"
                          : "grid-cols-1"
                    }`}
                  >
                    {serviceGalleryMap[service.slug].map((photo) => (
                      <div
                        key={photo.src}
                        className="relative h-48 overflow-hidden rounded-2xl border border-[#dbe7ef] bg-[#eef5fc] shadow-[0_8px_22px_rgba(32,82,125,0.08)]"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-[24px] border border-[#dbe7ef] bg-white p-6 shadow-[0_10px_28px_rgba(32,82,125,0.06)]">
                  <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                    What INPHA delivers
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
                    {service.deliverables.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-[#eaf1f7] bg-[#f9fcff] p-4"
                      >
                        <h3 className="m-0 font-serif text-base font-bold text-[#123c6d]">
                          {item.title}
                        </h3>
                        <p className="m-0 mt-1.5 text-xs leading-relaxed text-[#587391]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#e3edf5] bg-[#f1f7fd] p-5">
                  <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                    Delivery process
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-3 max-sm:grid-cols-1">
                    {service.process.map((step, stepIdx) => (
                      <div key={step.title}>
                        <span className="text-[11px] font-bold text-[#c7860a]">
                          0{stepIdx + 1} · {step.title}
                        </span>
                        <p className="m-0 mt-1 text-xs leading-relaxed text-[#587391]">
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {allFaqs.length > 0 && (
        <section className="mx-auto max-w-[1184px] border-t border-[#dbe7ef] px-7 py-16 max-md:px-[22px] max-md:py-12">
          <span className="text-xs font-bold text-[#e9a323]">FAQ</span>
          <h2 className="mb-8 mt-2 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] text-[#123c6d]">
            Frequently asked questions about {hubTitle}
          </h2>
          <div className="border-t border-[#dbe7ef]">
            {allFaqs.map((faq) => (
              <details
                key={faq.question}
                className="border-b border-[#dbe7ef] px-1 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#183f6d]">
                  <span>{faq.question}</span>
                  <span className="text-xl text-[#e9a323]">+</span>
                </summary>
                <p className="mb-0 mt-3 max-w-[760px] leading-relaxed text-[#607995]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}

      <LeadConversionSection
        badgeNumber="04"
        badgeLabel="FREE CONSULTATION"
        heading={`Plan your ${hubTitle} project with INPHA`}
        subheading={`Share a few details about what you need in ${hubTitle} and our team will get back to you with a clear scope and next steps.`}
        defaultService={services[0]?.slug}
      />
    </>
  );
}
