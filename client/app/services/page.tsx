import Link from "next/link";
import LeadConversionSection from "../components/LeadConversionSection";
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

const servicePhotoMap: Record<string, { src: string; alt: string }> = {
  "school-policy-development": {
    src: "/images/school-campus-planning.jpg",
    alt: "School principal and academic coordinators reviewing school policy documents together",
  },
  "teacher-training": {
    src: "/images/teacher-training-session.jpg",
    alt: "Teachers participating in an interactive INPHA faculty training workshop",
  },
  "campus-environment-setup": {
    src: "/images/campus-classroom-setup.jpg",
    alt: "Modern organized classroom and learning environment designed by INPHA",
  },
  "summer-camp": {
    src: "/images/camp-summer-cricket.jpg",
    alt: "Students enjoying outdoor cricket and team activities at INPHA Summer Camp",
  },
  "winter-camp": {
    src: "/images/camp-winter-basketball.jpg",
    alt: "Students playing outdoor basketball during INPHA Winter Camp",
  },
  "specialized-workshops": {
    src: "/images/workshop-digital-safety.jpg",
    alt: "Students attending a digital safety, first-aid, and awareness workshop",
  },
  "public-speaking": {
    src: "/images/skill-debate-speaking.jpg",
    alt: "Student speaking confidently at a podium during a public speaking session",
  },
  "creative-writing": {
    src: "/images/skill-thinking-collaboration.jpg",
    alt: "Students collaborating on creative writing and storytelling tasks",
  },
  "critical-thinking": {
    src: "/images/camp-chess-indoor.jpg",
    alt: "Students practicing analytical thinking and strategy in an indoor session",
  },
  "design-thinking": {
    src: "/images/skill-design-prototyping.jpg",
    alt: "Students prototyping hands-on solutions in a Design Thinking lab",
  },
  "design-intelligence": {
    src: "/images/skill-design-prototyping.jpg",
    alt: "Students exploring visual reasoning and layout clarity in Design Intelligence",
  },
  "debating-skills": {
    src: "/images/skill-debate-speaking.jpg",
    alt: "Students participating in structured team debate rounds",
  },
  "app-development": {
    src: "/images/app-web-workspace.jpg",
    alt: "Laptop and smartphone showcasing custom mobile app and responsive UI planning",
  },
  "web-development": {
    src: "/images/app-web-workspace.jpg",
    alt: "Clean responsive website wireframe and modern workspace desk",
  },
  "video-editing": {
    src: "/images/video-brand-studio.jpg",
    alt: "Dual-monitor editing studio with clean video timeline and camera gear",
  },
  "graphic-design": {
    src: "/images/tech-creative-studio.jpg",
    alt: "Creative studio workspace displaying brand graphics and visual layout systems",
  },
  "logo-design": {
    src: "/images/video-brand-studio.jpg",
    alt: "Brand identity moodboard, typography, and colour system workstation",
  },
  "social-media-management": {
    src: "/images/tech-creative-studio.jpg",
    alt: "Creative studio managing consistent social media templates and campaigns",
  },
};

const servicesFaqs = [
  {
    question:
      "What services does INPHA offer across schools, students and businesses?",
    answer:
      "INPHA delivers School & Student Services (School Policy Development, Teacher Training, School Campus & Environment Setup, Summer Camp, Winter Camp, Specialized Workshops & Awareness, Public Speaking, Creative Writing, Critical Thinking, Design Thinking, Design Intelligence, Debating Skills) and Tech & Creative Services (App Development, Web Development, Video Editing, Graphic Design, Logo Design, Social Media Template Design & Campaign Management).",
  },
  {
    question: "Can schools combine multiple INPHA services together?",
    answer:
      "Yes. Schools frequently pair School Policy Development and Teacher Training with Campus Environment Setup, Student Camps, Skill Labs or Admissions Social Media Campaigns from one coordinated team.",
  },
  {
    question: "Does INPHA work with businesses outside the education sector?",
    answer:
      "Yes. Our Tech & Creative line serves growing businesses, startups and organizations with custom app development, responsive web development, video editing, graphic design, logo design and social media campaign management.",
  },
  {
    question: "Are INPHA services available online as well as on-site?",
    answer:
      "Our technology, design, video editing, social media and policy consulting services work seamlessly online, while teacher training, campus setup, camps, workshops and skill labs can be delivered on-site or online depending on your location and format.",
  },
];

function ServiceDetailGrid({
  id,
  title,
  description,
  hubHref,
  hubLabel,
  secondaryHubHref,
  secondaryHubLabel,
  items,
}: {
  id: string;
  title: string;
  description: string;
  hubHref: string;
  hubLabel: string;
  secondaryHubHref?: string;
  secondaryHubLabel?: string;
  items: ServiceItem[];
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-[1360px] scroll-mt-24 px-[clamp(16px,4vw,32px)] py-14 sm:py-16"
    >
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="mb-2 mt-0 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
            {title}
          </h2>
          <p className="m-0 max-w-[700px] text-[15px] leading-[1.68] text-[#4a6583] sm:text-[16px]">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 max-sm:w-full">
          <Link
            href={hubHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-4 py-2.5 text-xs font-bold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.05)] transition hover:bg-[#fffaf0] sm:flex-initial"
          >
            <span>{hubLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
          {secondaryHubHref && secondaryHubLabel && (
            <Link
              href={secondaryHubHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-4 py-2.5 text-xs font-bold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.05)] transition hover:bg-[#fffaf0] sm:flex-initial"
            >
              <span>{secondaryHubLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {items.map((service, index) => {
          const media = servicePhotoMap[service.slug] || {
            src: "/images/school-campus-planning.jpg",
            alt: service.title,
          };
          const displayNumber = String(index + 1).padStart(2, "0");

          return (
            <article
              id={service.slug}
              key={service.slug}
              className="group flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,82,125,0.12)]"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-[#eaf3fb]">
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/65 via-[#0b2649]/15 to-transparent"
                  />
                  <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-[#ffad13] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#143a66] shadow-xs">
                      {displayNumber}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#123c6d] shadow-xs backdrop-blur-xs">
                      {service.parentHubLabel}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="m-0 font-serif text-[21px] font-bold leading-snug text-[#123c6d] sm:text-[22px]">
                    <Link
                      href={getServiceHref(service)}
                      className="transition-colors hover:text-[#1d5a96]"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mb-0 mt-2 text-[14px] leading-[1.65] text-[#4a6583]">
                    {service.shortDescription}
                  </p>

                  <ul className="mb-0 mt-4 list-none space-y-2 rounded-2xl border border-[#eaf1f7] bg-[#f7fbff] p-3.5 text-[13px] text-[#2a4a6b]">
                    {service.deliverables.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <span className="font-bold text-emerald-500">✓</span>
                        <span className="leading-snug">{item.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#eaf1f7] bg-[#fbfdff] px-5 py-3.5 text-xs font-bold sm:px-6">
                <Link
                  href={getServiceHref(service)}
                  className="text-[#1d5a96] transition hover:text-[#123c6d]"
                >
                  Explore {service.parentHubLabel} →
                </Link>
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[#ffad13] px-3.5 py-1.5 text-[#143a66] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const combinedSchoolStudentServices = [
    ...schoolStudentServices,
    ...studentSkillServices,
  ];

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

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,32px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(32px,5svh,64px)] text-center">
        <div className="mx-auto max-w-[1100px]">
          <h1 className="mx-auto mt-0 max-w-[920px] font-serif text-[clamp(34px,5.2vw,64px)] font-bold leading-[1.03] tracking-[-.04em] text-[#123c6d]">
            Everything INPHA does across education, technology and creative.
          </h1>
          <p className="mx-auto my-6 max-w-[720px] text-[16px] leading-[1.7] text-[#4a6583] sm:text-[17px]">
            Explore all INPHA services—from{" "}
            <strong className="font-semibold text-[#123c6d]">
              school policy development, teacher training, campus setup, summer
              &amp; winter camps, workshops and student skill labs
            </strong>{" "}
            to{" "}
            <strong className="font-semibold text-[#123c6d]">
              custom app development, web development, video editing, graphic
              design, logo design and social media campaign management
            </strong>
            .
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 max-sm:flex-col max-sm:items-stretch">
            <Link
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#ffad13] px-6 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
              href="#consultation"
            >
              Get Free Consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-3.5 text-sm font-semibold text-[#123c6d] transition hover:bg-[#fffbf0]"
              href="#services-directory"
            >
              Browse all services <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </section>

      <div id="services-directory" className="scroll-mt-20">
        <ServiceDetailGrid
          id="school-student-services"
          title="School & Student Services"
          description="Practical institutional support for schools alongside camps, workshops, speaking, writing, thinking and debating programs for students—delivered on-site and online."
          hubHref="/school"
          hubLabel="Explore School Care hub"
          secondaryHubHref="/student"
          secondaryHubLabel="Explore Student Programs hub"
          items={combinedSchoolStudentServices}
        />

        <div className="border-t border-[#dbe7ef] bg-[#f7fbfe]">
          <ServiceDetailGrid
            id="tech-creative-services"
            title="Tech & Creative Services"
            description="Modern digital products, responsive websites, visual branding and social campaign systems built by one unified team."
            hubHref="/tech"
            hubLabel="Explore Tech Solutions hub"
            items={techCreativeServices}
          />
        </div>
      </div>

      <section className="mx-auto max-w-[1360px] border-t border-[#dbe7ef] px-[clamp(16px,4vw,32px)] py-14 sm:py-16">
        <div className="mb-8">
          <h2 className="m-0 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] text-[#123c6d]">
            Frequently asked questions
          </h2>
          <p className="mt-2 max-w-[650px] text-[#4a6583]">
            Answers to common questions about booking INPHA services for
            schools, students and businesses.
          </p>
        </div>
        <div className="border-t border-[#dbe7ef]">
          {servicesFaqs.map((faq) => (
            <details
              key={faq.question}
              className="border-b border-[#dbe7ef] px-1 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#183f6d]">
                <span>{faq.question}</span>
                <span className="shrink-0 text-xl text-[#e9a323]">+</span>
              </summary>
              <p className="mb-0 mt-3 max-w-[760px] leading-relaxed text-[#4a6583]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <LeadConversionSection
        badgeNumber="05"
        badgeLabel="FREE CONSULTATION"
        heading="Not sure which service fits best? Let us help."
        subheading="Share your school or business requirements below and we will recommend the right services, delivery format and next steps."
      />
    </>
  );
}
