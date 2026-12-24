import Link from "next/link";
import ExploreServicesSection from "../components/ExploreServicesSection";
import LeadConversionSection from "../components/LeadConversionSection";
import SchoolCareSpotlightSection from "../components/SchoolCareSpotlightSection";
import ServicesOverviewSection from "../components/ServicesOverviewSection";
import WhyChooseSection from "../components/WhyChooseSection";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  pageMetadata,
  servicesCatalogJsonLd,
} from "../seo";
import {
  getServiceHref,
  schoolStudentServices,
  studentSkillServices,
  techCreativeServices,
  type ServiceItem,
} from "../servicesData";

export const metadata = pageMetadata("services");

const servicesFaqs = [
  {
    question: "What services does INPHA offer across schools, students and businesses?",
    answer:
      "INPHA delivers twelve services across two connected lines: School & Student (School Policy Development, Teacher Training, School Campus & Environment Setup, Summer Camp, Winter Camp, Specialized Workshops & Awareness Sessions) and Tech & Creative (App Development, Web Development, Video Editing, Graphic Design, Logo Design, Social Media Template Design & Campaign Management).",
  },
  {
    question: "Can schools combine multiple INPHA services together?",
    answer:
      "Yes. Schools frequently pair School Policy Development and Teacher Training with Campus Environment Setup, Student Camps or Admissions Social Media Campaigns from one coordinated team.",
  },
  {
    question: "Does INPHA work with businesses outside the education sector?",
    answer:
      "Yes. Our Tech & Creative line serves growing businesses, startups and organizations with custom app development, responsive web development, video editing, graphic design, logo design and social media campaign management.",
  },
  {
    question: "Are INPHA services available online as well as on-site?",
    answer:
      "Our technology, design, video editing, social media and policy consulting services work seamlessly online, while teacher training, campus setup, camps and workshops can be delivered on-site or online depending on your location and format.",
  },
];

function ServiceDetailGrid({
  sectionNumber,
  eyebrow,
  title,
  description,
  hubHref,
  hubLabel,
  items,
}: {
  sectionNumber: string;
  eyebrow: string;
  title: string;
  description: string;
  hubHref: string;
  hubLabel: string;
  items: ServiceItem[];
}) {
  return (
    <section className="mx-auto max-w-[1240px] px-7 py-16 max-md:px-[22px] max-md:py-12">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-5 max-md:gap-3">
          <span className="pt-2 text-xs font-bold text-[#e9a323]">
            {sectionNumber}
          </span>
          <div>
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4a6a8a]">
              {eyebrow}
            </p>
            <h2 className="mb-2 mt-1.5 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] text-[#123c6d]">
              {title}
            </h2>
            <p className="m-0 max-w-[660px] leading-[1.65] text-[#587391]">
              {description}
            </p>
          </div>
        </div>
        <Link
          href={hubHref}
          className="inline-flex items-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-4 py-2 text-xs font-bold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
        >
          <span>{hubLabel}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {items.map((service) => (
          <article
            id={service.slug}
            key={service.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#dbe7ef] bg-white p-6 shadow-[0_8px_24px_rgba(32,82,125,0.06)] transition hover:border-[#b7d0e6] hover:shadow-[0_12px_30px_rgba(32,82,125,0.1)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex rounded-full bg-[#fef6dc] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#b87a08]">
                  {service.number}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#607995]">
                  {service.parentHubLabel}
                </span>
              </div>
              <h3 className="mb-2.5 mt-5 font-serif text-[22px] font-bold leading-snug text-[#123c6d]">
                <Link
                  href={getServiceHref(service)}
                  className="transition-colors hover:text-[#1d5a96]"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="m-0 text-sm leading-relaxed text-[#587391]">
                {service.shortDescription}
              </p>
              <ul className="mb-5 mt-4 list-none space-y-1.5 p-0 text-xs text-[#4b6784]">
                {service.deliverables.slice(0, 3).map((item) => (
                  <li key={item.title} className="flex items-start gap-2">
                    <span className="text-emerald-500">✓</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-[#eaf1f7] pt-4 text-xs font-bold">
              <Link
                href={getServiceHref(service)}
                className="text-[#1d5a96] transition hover:text-[#123c6d]"
              >
                Explore in {service.parentHubLabel} →
              </Link>
              <Link
                href={`/contact?service=${service.slug}`}
                className="text-[#c7860a] transition hover:text-[#9a6504]"
              >
                Enquire ↗
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
  ]);
  const faqJsonLd = buildFaqJsonLd(servicesFaqs);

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
          __html: JSON.stringify(servicesCatalogJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(32px,5svh,64px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-7 flex max-w-[900px] justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Services</span>
        </nav>

        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
          INPHA / SERVICES
        </p>
        <h1 className="mx-auto max-w-[920px] font-serif text-[clamp(40px,5.6vw,68px)] font-bold leading-[1.02] tracking-[-.04em] text-[#123c6d]">
          Everything INPHA does across education, technology and creative.
        </h1>
        <p className="mx-auto my-6 max-w-[680px] text-[17px] leading-[1.7] text-[#587391]">
          Explore all twelve INPHA services—from school policy development,
          teacher training, campus setup and student camps to custom app
          development, web development, video editing, graphic design, logo
          design and social media campaign management.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 max-sm:flex-col">
          <Link
            className="inline-flex items-center gap-3 rounded-full bg-[#ffad13] px-6 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
            href="#consultation"
          >
            Get Free Consultation <span aria-hidden="true">↗</span>
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-3 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13]"
            href="#services-directory"
          >
            Browse all 12 services <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </section>

      <ExploreServicesSection
        badgeNumber="02"
        badgeLabel="SERVICE LINES"
        heading="Explore our services"
        subheading="Practical support for schools and students, plus technology and creative services for growing businesses."
        showBadge={true}
      />

      <ServicesOverviewSection
        id="services-directory"
        badgeNumber="03"
        badgeLabel="SERVICES"
        heading="Everything INPHA does"
        subheading="Our core work in School & Student growth, backed by our in-house Tech & Creative expert team."
        showAllServicesButton={false}
      />

      <SchoolCareSpotlightSection badgeNumber="04" />

      <WhyChooseSection badgeNumber="05" />

      <ServiceDetailGrid
        sectionNumber="01"
        eyebrow="School & Student Line"
        title="School & Student Services"
        description="Practical institutional support for schools and engaging experiential programs for children—delivered on-site and online."
        hubHref="/school"
        hubLabel="Explore School Care hub"
        items={schoolStudentServices}
      />

      <div className="border-t border-[#dbe7ef] bg-[#f7fbfe]">
        <ServiceDetailGrid
          sectionNumber="02"
          eyebrow="B2B Schools & B2C Student Batches"
          title="Student Skill & Thinking Labs"
          description="Specialized skill programs in Public Speaking, Creative Writing, Critical Thinking, Design Thinking, Design Intelligence and Debating Skills."
          hubHref="/student"
          hubLabel="Explore Student Programs hub"
          items={studentSkillServices}
        />
      </div>

      <div className="border-t border-[#dbe7ef] bg-white">
        <ServiceDetailGrid
          sectionNumber="03"
          eyebrow="Tech & Creative Line"
          title="Tech & Creative Services"
          description="Modern digital products, responsive websites, visual branding and social campaign systems built by one unified team."
          hubHref="/tech"
          hubLabel="Explore Tech Solutions hub"
          items={techCreativeServices}
        />
      </div>

      <section className="mx-auto max-w-[1240px] px-7 py-16 max-md:px-[22px] max-md:py-12">
        <div className="mb-8 flex items-start gap-5 max-md:gap-3">
          <span className="pt-2 text-xs font-bold text-[#e9a323]">03</span>
          <div>
            <h2 className="m-0 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] text-[#123c6d]">
              Frequently asked questions
            </h2>
            <p className="mt-2 max-w-[650px] text-[#587391]">
              Answers to common questions about booking INPHA services for
              schools, students and businesses.
            </p>
          </div>
        </div>
        <div className="border-t border-[#dbe7ef]">
          {servicesFaqs.map((faq) => (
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

      <LeadConversionSection
        badgeNumber="06"
        badgeLabel="FREE CONSULTATION"
        heading="Not sure which service fits best? Let us help."
        subheading="Share your school or business requirements below and we will recommend the right services, delivery format and next steps."
      />
    </>
  );
}
