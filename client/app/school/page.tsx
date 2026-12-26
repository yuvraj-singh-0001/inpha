import type { Metadata } from "next";
import Link from "next/link";
import LeadConversionSection from "../components/LeadConversionSection";
import {
  buildBreadcrumbJsonLd,
  buildCatalogJsonLd,
  buildFaqJsonLd,
  pageMetadata,
} from "../seo";
import {
  allServicesCatalog,
  getServicesForHubSlug,
  studentSkillServices,
} from "../servicesData";

export const metadata: Metadata = pageMetadata("school");

interface SchoolCardItem {
  slug: string;
  number: string;
  tag: string;
  title: string;
  image: string;
  alt: string;
  whatItIs: string;
  whySchoolNeedsIt: string;
  impactPoints: string[];
  highlights: string[];
}

const coreSchoolCards: SchoolCardItem[] = [
  {
    slug: "school-policy-development",
    number: "01",
    tag: "Governance & Safety",
    title: "School Policy Development",
    image: "/images/school-campus-planning.jpg",
    alt: "INPHA school policy development planning session with educators",
    whatItIs:
      "Clear, plain-language school handbooks covering child safety, anti-bullying, attendance, classroom conduct, and staff expectations.",
    whySchoolNeedsIt:
      "Verbal rules create confusion for teachers and parents. Written standards keep daily school decisions fair, consistent, and transparent.",
    impactPoints: [
      "Safeguarding, bus safety & anti-bullying protocols",
      "Aligned staff & leadership workflow handbooks",
      "Clear parent guides that build immediate family trust",
    ],
    highlights: ["Academic Policies", "Safeguarding", "Staff Handbooks", "Parent Guides"],
  },
  {
    slug: "teacher-training",
    number: "02",
    tag: "Faculty & Pedagogy",
    title: "Teacher Training",
    image: "/images/teacher-training-session.jpg",
    alt: "Interactive INPHA teacher training workshop with school faculty",
    whatItIs:
      "Hands-on faculty workshops on activity-based teaching, calm classroom management, student engagement, and empathetic communication.",
    whySchoolNeedsIt:
      "Finishing textbooks is only half the job—trained teachers build genuine concept clarity and help shy learners participate actively.",
    impactPoints: [
      "Interactive lesson strategies beyond rote notes",
      "Positive discipline & confident classroom tone",
      "Ready-to-use teacher checklists & activity guides",
    ],
    highlights: ["Active Learning", "Lesson Planning", "Empathy & Tone", "Faculty Toolkits"],
  },
  {
    slug: "campus-environment-setup",
    number: "03",
    tag: "Classrooms & Spaces",
    title: "School Campus & Environment Setup",
    image: "/images/campus-classroom-setup.jpg",
    alt: "Modern organized school classroom and campus environment setup",
    whatItIs:
      "Thoughtful classroom layouts, reading corners, activity stations, safety signage, and welcoming campus zones—planned on-site or online.",
    whySchoolNeedsIt:
      "Organized, child-friendly spaces boost focus, comfort, and daily safety while giving visiting parents instant confidence in your campus.",
    impactPoints: [
      "Age-appropriate seating & classroom movement flow",
      "Reading corners & hands-on discovery zones",
      "Cohesive wall visuals, values signage & safety boards",
    ],
    highlights: ["Classroom Layouts", "Activity Corners", "Visual Signage", "Campus Safety"],
  },
];

/* Preserved for future enablement:
const beyondSyllabusSpecs = [
  {
    label: "Clear School Standards",
    detail: "Written safety & anti-bullying policies shared openly with parents.",
  },
  {
    label: "Real Understanding",
    detail: "Trained teachers spark curiosity so children explain ideas, not just memorize.",
  },
  {
    label: "Everyday Safety Basics",
    detail: "Hands-on First Aid, Fire Safety & smart digital habits beyond exam books.",
  },
  {
    label: "Visible Confidence",
    detail: "Organized classrooms, camps & speaking labs parents notice at home.",
  },
];
*/

const schoolPageExtraFaqs = [
  {
    question: "How can our school become an INPHA partner?",
    answer:
      "Becoming an INPHA partner school starts with a free discovery conversation with your Principal or Management team. We listen to your priorities—whether School Policy Development, Teacher Training, Campus Environment Setup, Student Safety Workshops, Camps, or Skill Labs—share a transparent scope tailored to your academic calendar, and guide delivery with ongoing follow-up.",
  },
  {
    question:
      "What if our school wants to start with a single workshop before a full partnership?",
    answer:
      "You are never locked into a bulky annual bundle. Many schools begin by partnering on a single Teacher Training workshop, a Policy audit, or one Safety & Awareness session, verify teacher and parent satisfaction firsthand, and expand gradually.",
  },
  {
    question:
      "Will partnering with INPHA disturb our regular school syllabus or timetable?",
    answer:
      "No. Every school partnership plan is scheduled around your existing bell timings, Saturday faculty slots, activity periods, or holiday breaks so textbook syllabus progress stays completely uninterrupted.",
  },
  {
    question:
      "How does INPHA ensure lasting satisfaction after workshops or setup delivery?",
    answer:
      "Every partnership includes structured take-home faculty guides, leadership orientation, clear student/parent takeaways, and dedicated post-delivery check-ins so policies and classroom practices continue working smoothly months after rollout.",
  },
  {
    question:
      "Are INPHA School Care partnership programs available on-site and online?",
    answer:
      "Yes. Policy consulting, faculty development, classroom planning, and student skill labs can be run live online or delivered directly on your school campus across India.",
  },
];

export default function SchoolCarePage() {
  const coreServices = getServicesForHubSlug("school");
  const extraServices = allServicesCatalog.filter((s) =>
    ["summer-camp", "winter-camp", "specialized-workshops"].includes(s.slug)
  );
  const allShownServices = [
    ...coreServices,
    ...extraServices,
    ...studentSkillServices,
  ];
  const serviceFaqs = coreServices.flatMap((s) => s.faqs);
  const allFaqs = [...schoolPageExtraFaqs, ...serviceFaqs];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: "School Care", path: "/school" },
  ]);
  const catalogJsonLd = buildCatalogJsonLd(
    allShownServices,
    "INPHA School Care — Policy, Teacher Training, Campus Setup & Workshops",
    "/school"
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

      {/* SEO-First Spacious Dynamic Hero */}
      <section className="flex min-h-[clamp(430px,64svh,610px)] flex-col justify-center border-b border-[#dbe7ef] bg-[radial-gradient(circle_at_12%_16%,rgba(255,173,19,0.08),transparent_36%),linear-gradient(180deg,#f7fbfe_0%,#ecf5fb_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(36px,5.5svh,64px)]">
        <div className="mx-auto w-full max-w-[1360px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1d5a96] shadow-[0_4px_12px_rgba(32,82,125,0.05)]">
            <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
            School Care · On-Site &amp; Online Across India
          </span>

          <h1 className="mx-auto mt-5 max-w-[980px] font-serif text-[clamp(28px,4vw,54px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#123c6d]">
            School Policy Development, Teacher Training &amp; Campus Setup
          </h1>

          <p className="mx-auto mb-0 mt-5 max-w-[780px] text-[clamp(14.5px,1.25vw,17px)] leading-[1.72] text-[#4a6583]">
            Practical institutional support for schools—clear policies, interactive faculty
            workshops, welcoming classrooms, plus on-campus safety sessions, holiday camps,
            and student skill labs that help parents see real-life learning beyond the
            syllabus.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 max-sm:flex-col">
            <Link
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ffad13] px-7 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_10px_22px_rgba(235,163,36,0.26)] transition hover:bg-[#ffc64f] max-sm:w-full"
              href="#consultation"
            >
              Book Free School Consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13] max-sm:w-full"
              href="/services"
            >
              Explore all 12 INPHA services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mx-auto mt-8 flex max-w-[1280px] flex-wrap justify-center gap-2.5 sm:gap-3">
            {[
              { href: "#school-policy-development", num: "01", label: "Policy Development" },
              { href: "#teacher-training", num: "02", label: "Teacher Training" },
              { href: "#campus-environment-setup", num: "03", label: "Campus Setup" },
              { href: "#on-campus-camps", num: "04", label: "Holiday Camps" },
              { href: "#safety-awareness-workshops", num: "05", label: "Safety Workshops" },
              { href: "#school-skill-labs", num: "06", label: "Skill Labs" },
              { href: "#school-partnership", num: "★", label: "Partner With Us" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0] sm:px-4 sm:py-2"
              >
                <span className="rounded-full bg-[#fef6dc] px-1.5 py-0.5 text-[10px] font-bold text-[#b87a08]">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 1: One-Screen School Policy Development Section */}
      <section
        id="school-policy-development"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            <div>
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                School Policy Development
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Practical{" "}
                <strong className="font-semibold text-[#123c6d]">
                  school policy development services
                </strong>{" "}
                turning daily{" "}
                <strong className="font-semibold text-[#123c6d]">
                  academic standards, child safeguarding, anti-bullying frameworks, staff
                  handbooks, and parent guidelines
                </strong>{" "}
                into clear rules every classroom can follow—delivered on-site and online.
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included in this service
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Academic &amp; Classroom Policies:
                      </strong>{" "}
                      Clear rules for assessment, homework, attendance, and classroom
                      conduct.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Student Wellbeing &amp; Safeguarding:
                      </strong>{" "}
                      Practical child-safety, anti-bullying, and escalation protocols.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Staff &amp; Operations Handbooks:
                      </strong>{" "}
                      Teacher role clarity, communication norms, and daily school
                      workflows.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Parent &amp; Student Code Guides:
                      </strong>{" "}
                      Clear family summaries helping parents understand shared
                      expectations.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Transport, Gate &amp; Campus Safety Rules:
                      </strong>{" "}
                      Visitor verification, pickup/drop safety, and school-bus
                      supervision steps.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Digital &amp; Screen-Use Guidelines:
                      </strong>{" "}
                      Healthy classroom device norms, cyber-safety, and parent-group
                      communication standards.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Inclusion &amp; Remedial Support Frameworks:
                      </strong>{" "}
                      Supportive steps for diverse learners so no quiet student gets
                      left behind.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?service=school-policy-development"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for School Policy Development</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <span className="text-xs font-semibold text-[#587391]">
                  Available On-Site &amp; Online Across India
                </span>
              </div>
            </div>

            <div className="relative h-[280px] overflow-hidden rounded-[24px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_14px_34px_rgba(18,60,109,0.09)] sm:h-[360px] lg:mt-[84px] lg:h-[430px]">
              <img
                src={coreSchoolCards[0].image}
                alt={coreSchoolCards[0].alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Full-Width Benefits Strip Inside School Policy Development */}
          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools, Teachers &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Fair & Consistent Decisions",
                  desc: "Every teacher and coordinator handles attendance, discipline, and parent concerns under one clear standard.",
                },
                {
                  title: "Safer, Bullying-Free Campus",
                  desc: "Written safeguarding, bus-gate, and escalation steps protect children across classrooms and corridors.",
                },
                {
                  title: "Stronger Parent Trust",
                  desc: "Families clearly see school values, safety care, and open standards beyond syllabus completion.",
                },
                {
                  title: "Smooth Staff Onboarding",
                  desc: "New faculty understand school expectations, routines, and communication habits from their very first day.",
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="border-l-2 border-[#ffad13] pl-4"
                >
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: One-Screen Teacher Training Section (Image on Left, Content on Right) */}
      <section
        id="teacher-training"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#dbe7ef] bg-[#fbfdff] px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
            <div className="order-2 relative h-[280px] overflow-hidden rounded-[24px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_14px_34px_rgba(18,60,109,0.09)] sm:h-[360px] lg:order-1 lg:mt-[84px] lg:h-[430px]">
              <img
                src={coreSchoolCards[1].image}
                alt={coreSchoolCards[1].alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                Teacher Training
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Interactive{" "}
                <strong className="font-semibold text-[#123c6d]">
                  teacher training workshops and faculty development programs
                </strong>{" "}
                built around real classrooms—helping educators turn textbook concepts into{" "}
                <strong className="font-semibold text-[#123c6d]">
                  activity-based lessons, empathetic communication, calm discipline, and
                  confident student participation
                </strong>
                .
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included in this service
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Classroom Engagement Strategies:
                      </strong>{" "}
                      Practical techniques keeping students curious, attentive, and
                      participating actively.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Activity-Based Lesson Planning:
                      </strong>{" "}
                      Frameworks turning textbook chapters into hands-on classroom
                      experiences.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Student Communication &amp; Empathy:
                      </strong>{" "}
                      Positive classroom tone, constructive feedback, and calm behaviour
                      habits.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Drawing Quiet Learners In:
                      </strong>{" "}
                      Gentle questioning and small-group habits so hesitant students
                      speak with confidence.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Parent-Teacher Communication:
                      </strong>{" "}
                      Meaningful ways to share student habits, curiosity, and real growth
                      during PTMs.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Session Toolkits &amp; Faculty Guides:
                      </strong>{" "}
                      Take-home checklists and lesson templates teachers apply from the
                      very next morning.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?service=teacher-training"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for Teacher Training</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <span className="text-xs font-semibold text-[#587391]">
                  Available On-Site &amp; Live Online Across India
                </span>
              </div>
            </div>
          </div>

          {/* Full-Width Benefits Strip Inside Teacher Training */}
          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools, Teachers &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Deeper Concept Clarity",
                  desc: "Students explain ideas in their own words instead of just memorizing notes for exams.",
                },
                {
                  title: "Calm, Respectful Classrooms",
                  desc: "Teachers gain practical engagement routines that reduce stress and keep focus steady.",
                },
                {
                  title: "Quiet Students Speak Up",
                  desc: "Inclusive classroom questioning helps hesitant learners participate without fear.",
                },
                {
                  title: "Stronger PTM Conversations",
                  desc: "Parents hear genuine insight into thinking, social habits, and confidence beyond marks.",
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="border-l-2 border-[#ffad13] pl-4"
                >
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: One-Screen School Campus & Environment Setup Section */}
      <section
        id="campus-environment-setup"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            <div>
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                School Campus &amp; Environment Setup
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Thoughtful{" "}
                <strong className="font-semibold text-[#123c6d]">
                  school campus and classroom environment setup
                </strong>{" "}
                helping institutions create{" "}
                <strong className="font-semibold text-[#123c6d]">
                  organized classrooms, reading corners, activity zones, educational wall
                  visuals, safety signage, and outdoor play spaces
                </strong>
                —guided online or right on campus.
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included in this service
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Classroom Seating &amp; Flow Planning:
                      </strong>{" "}
                      Functional room layouts for comfortable seating, movement, and
                      group learning.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Reading &amp; Activity Corners:
                      </strong>{" "}
                      Dedicated hands-on discovery zones, library nooks, and creative
                      stations inside classrooms.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Educational Wall Visuals &amp; Signage:
                      </strong>{" "}
                      Cohesive learning displays, school values graphics, and clear
                      corridor direction cues.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Campus &amp; Playground Safety Zoning:
                      </strong>{" "}
                      Age-safe outdoor play zones, visibility checks, and hazard-free
                      movement pathways.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Early-Years &amp; Wing Refreshes:
                      </strong>{" "}
                      Inviting colours, child-height storage, and calming spaces for
                      nursery and primary classes.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Online Blueprints &amp; On-Site Setup:
                      </strong>{" "}
                      Remote layout guidance or hands-on implementation alongside your
                      campus team.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?service=campus-environment-setup"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for Campus &amp; Environment Setup</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <span className="text-xs font-semibold text-[#587391]">
                  Available On-Site &amp; Online Across India
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[84px] lg:grid-cols-1">
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src={coreSchoolCards[2].image}
                  alt={coreSchoolCards[2].alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/campus-playground-setup.jpg"
                  alt="Safe outdoor school playground and activity environment setup by INPHA"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width Benefits Strip Inside Campus Environment Setup */}
          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools, Teachers &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Calmer Student Focus",
                  desc: "Clutter-free, well-lit classrooms lower distractions and help children settle into learning fast.",
                },
                {
                  title: "Daily Curiosity & Joy",
                  desc: "Reading corners and hands-on discovery zones spark active curiosity outside regular textbooks.",
                },
                {
                  title: "Safer Campus Movement",
                  desc: "Clear safety boards, age-wise zoning, and organized play spaces protect students all day.",
                },
                {
                  title: "Stronger Parent Pride",
                  desc: "Parents visiting during PTMs or admissions immediately feel genuine care in every room.",
                },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="border-l-2 border-[#ffad13] pl-4"
                >
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Page Subheading Theme Banner: On-Campus Camps, Safety Workshops & Skill Labs */}
      <section
        id="on-campus-programs"
        className="scroll-mt-20 border-b border-[#0f3460] bg-[radial-gradient(circle_at_88%_45%,rgba(255,173,19,0.22),transparent_48%),linear-gradient(135deg,#123c6d_0%,#154680_55%,#0e325c_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(40px,5.8svh,68px)] text-white"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-[800px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#ffd275]">
                <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
                Beyond the Syllabus · Real-Life Essentials Every Student Needs
              </span>

              <h2 className="mb-3 mt-4 font-serif text-[clamp(28px,3.8vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
                On-Campus Camps, Safety Workshops &amp; Skill Labs
              </h2>

              <p className="m-0 text-[15.5px] leading-[1.72] text-white/90 sm:text-[17px]">
                Every school finishes its syllabus on time—notebooks get checked and exams
                wrap up on schedule. Yet{" "}
                <strong className="font-semibold text-[#ffd275]">
                  almost no school slows down to teach the real-life essentials
                </strong>{" "}
                children actually face outside textbooks: how to act calmly in an
                emergency, stay safe online, speak without stage fear, or think
                independently. Below are the practical programs INPHA brings for{" "}
                <strong className="font-semibold text-white">
                  schools, colleges, parents, and students
                </strong>
                .
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="#on-campus-camps"
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  Summer &amp; Winter Camps
                </Link>
                <Link
                  href="#safety-awareness-workshops"
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  First Aid, Fire &amp; Digital Safety
                </Link>
                <Link
                  href="#school-skill-labs"
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  Speaking, Writing &amp; Debating
                </Link>
                <Link
                  href="#school-skill-labs"
                  className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  Critical, Design Thinking &amp; Design Intelligence
                </Link>
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
              <Link
                href="/student"
                className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(0,0,0,0.2)] transition hover:bg-[#ffc64f]"
              >
                <span>Full Details on Student Programs</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: One-Screen Summer & Winter Camps (Color 1: Subtle Warm Ivory) */}
      <section
        id="on-campus-camps"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
            <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:mt-[84px] lg:grid-cols-1">
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/camp-summer-cricket.jpg"
                  alt="Students playing outdoor cricket during INPHA Summer Camp"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/camp-winter-basketball.jpg"
                  alt="Students playing outdoor basketball during INPHA Winter Camp"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                Summer &amp; Winter Camps
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Primarily organized for{" "}
                <strong className="font-semibold text-[#123c6d]">schools</strong>—and also
                open for{" "}
                <strong className="font-semibold text-[#123c6d]">
                  parents and individual students
                </strong>{" "}
                looking for healthy, screen-free holiday programs blending sports, chess,
                storytelling, and collaborative teamwork.
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included (Short Summary)
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Outdoor Sports &amp; Group Games:
                      </strong>{" "}
                      Cricket, basketball, relays, and energetic campus fitness activities.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Indoor Chess &amp; Mind Challenges:
                      </strong>{" "}
                      Focus-building board games, strategy rounds, and calm peer
                      problem-solving.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Creative Making &amp; Storytelling:
                      </strong>{" "}
                      Hands-on craft, group projects, and joyful expression away from
                      mobile screens.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Schools &amp; Personal Batches:
                      </strong>{" "}
                      Hosted right inside partner school campuses or joined directly by
                      families.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
                <Link
                  href="/contact?service=summer-camp"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for Summer &amp; Winter Camps</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/student#summer-camp"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-xs font-bold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
                >
                  <span>Full Details on Student Programs</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Healthy Screen-Free Breaks",
                  desc: "Replaces passive phone scrolling with outdoor play, friendships, and curious activities.",
                },
                {
                  title: "Safe Campus Supervision",
                  desc: "Structured holiday schedules inside familiar, protected school spaces parents trust.",
                },
                {
                  title: "Confidence & Teamwork",
                  desc: "Mixed-group sports and mind games help shy children build real social confidence.",
                },
                {
                  title: "Open for Schools & Families",
                  desc: "Schools run campus-wide camps, and parents can also enquire for holiday batches.",
                },
              ].map((benefit) => (
                <div key={benefit.title} className="border-l-2 border-[#ffad13] pl-4">
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: One-Screen Specialized Safety Workshops (Color 2: Crisp White) */}
      <section
        id="safety-awareness-workshops"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            <div>
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                Specialized Safety Workshops
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Action-oriented real-life readiness sessions primarily built for{" "}
                <strong className="font-semibold text-[#123c6d]">schools</strong>—and also
                available for{" "}
                <strong className="font-semibold text-[#123c6d]">
                  colleges and parent/youth groups
                </strong>{" "}
                so students know what to actually do in real emergencies beyond exam
                textbooks.
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included (Short Summary)
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#faf8f2]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        First Aid &amp; Basic CPR Awareness:
                      </strong>{" "}
                      Practical demonstration of calm emergency response and everyday
                      first-aid habits.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#faf8f2]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Fire Safety &amp; Evacuation Drills:
                      </strong>{" "}
                      Clear, panic-free fire hazard recognition and campus evacuation
                      steps.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#faf8f2]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Digital &amp; Online Safety Habits:
                      </strong>{" "}
                      Understanding digital footprints, cyber-safety boundaries, and smart
                      online judgment.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#faf8f2]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Built for Schools, Colleges &amp; Parents:
                      </strong>{" "}
                      Age-appropriate modules tailored for school wings, college
                      orientations, or local groups.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
                <Link
                  href="/contact?service=specialized-workshops"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for Safety Workshops</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/student#specialized-workshops"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-xs font-bold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
                >
                  <span>Full Details on Student Programs</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[84px] lg:grid-cols-1">
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/workshop-first-aid-cpr.jpg"
                  alt="Students practicing First Aid and CPR awareness during INPHA workshop"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/workshop-fire-safety.jpg"
                  alt="School fire safety drill and awareness demonstration by INPHA"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools, Colleges &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Real-Life Readiness",
                  desc: "Students practice practical safety action instead of reading emergency notes only for exams.",
                },
                {
                  title: "Peace of Mind for Parents",
                  desc: "Families know their child understands physical safety, first aid, and safe digital behaviour.",
                },
                {
                  title: "Safer School & College Campuses",
                  desc: "Live drills train students and staff to react calmly together if an urgent situation arises.",
                },
                {
                  title: "Schools, Colleges & Youth",
                  desc: "Schools anchor the core schedule, while colleges and parent communities can book focused batches.",
                },
              ].map((benefit) => (
                <div key={benefit.title} className="border-l-2 border-[#ffad13] pl-4">
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: One-Screen School Skill & Thinking Labs (Color 1: Subtle Warm Ivory) */}
      <section
        id="school-skill-labs"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
            <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:mt-[84px] lg:grid-cols-1">
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/skill-debate-speaking.jpg"
                  alt="Student speaking confidently during INPHA Public Speaking and Debate lab"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/skill-design-prototyping.jpg"
                  alt="Students prototyping ideas in INPHA Design Thinking workshop"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                School Skill &amp; Thinking Labs
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Six structured communication and problem-solving labs primarily designed
                for{" "}
                <strong className="font-semibold text-[#123c6d]">schools</strong>—and also
                available for{" "}
                <strong className="font-semibold text-[#123c6d]">
                  colleges, parents, and individual learners
                </strong>{" "}
                building stage confidence, independent thinking, and clear expression.
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included (All 6 Skill Labs)
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Public Speaking:
                      </strong>{" "}
                      Voice projection, body language, and overcoming stage hesitation.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Creative Writing:
                      </strong>{" "}
                      Original storytelling, idea structuring, and confident personal voice.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Critical Thinking:
                      </strong>{" "}
                      Asking strong questions, spotting assumptions, and logical reasoning.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Design Thinking:
                      </strong>{" "}
                      Empathy-led problem framing, brainstorming, and hands-on prototyping.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Design Intelligence:
                      </strong>{" "}
                      Visual clarity, creative decision making, and layout sensibility.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Debating Skills:
                      </strong>{" "}
                      Structuring clear arguments, active listening, and respectful
                      rebuttal.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 max-sm:flex-col max-sm:items-stretch">
                <Link
                  href="/contact?service=public-speaking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for School Skill Labs</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/student#public-speaking"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-xs font-bold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0]"
                >
                  <span>Full Details on Student Programs</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Benefits for Schools, Colleges &amp; Parents
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Visible Stage Confidence",
                  desc: "Parents immediately hear clearer speaking, eye contact, and calmer self-belief at home.",
                },
                {
                  title: "Independent Problem Solving",
                  desc: "Critical and Design Thinking help students tackle unfamiliar real-world tasks confidently.",
                },
                {
                  title: "School & College Integration",
                  desc: "Easy to integrate inside school periods, college skill clubs, or weekend personal batches.",
                },
                {
                  title: "Direct Parent Enrolment Too",
                  desc: "Families can book individual spots directly if they want focused coaching for their child.",
                },
              ].map((benefit) => (
                <div key={benefit.title} className="border-l-2 border-[#ffad13] pl-4">
                  <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                    {benefit.title}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School Partnership Guide (Why Beyond-Syllabus Visibility Matters commented out above for now) */}
      <section
        id="school-partnership"
        className="scroll-mt-20 border-t border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1360px] space-y-10">
          {/* Commented out per request — Why Beyond-Syllabus Visibility Matters
          <div className="rounded-[24px] border border-[#dce8f3] bg-gradient-to-br from-[#f7fbfe] via-[#ffffff] to-[#fffaf0] p-6 shadow-[0_10px_28px_rgba(32,82,125,0.05)] sm:p-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <span className="inline-flex rounded-full bg-[#fff6dc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#a66d04]">
                  Why Beyond-Syllabus Visibility Matters
                </span>
                <h2 className="mb-2.5 mt-3 font-serif text-[clamp(24px,2.8vw,34px)] font-bold leading-[1.12] text-[#123c6d]">
                  The syllabus finishes on time—parents also want to see real-life basics.
                </h2>
                <p className="m-0 text-[14.5px] leading-[1.68] text-[#4a6583]">
                  Parents know books and exams finish on schedule. INPHA helps schools
                  build what families look for beyond marks—safety habits, confident
                  speaking, clear policies, and curious classrooms parents clearly notice
                  at home.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
                {beyondSyllabusSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-2xl border border-[#dce8f3] bg-white p-4"
                  >
                    <p className="m-0 text-sm font-bold text-[#123c6d]">
                      <span className="mr-1.5 text-emerald-600">✓</span>
                      {spec.label}
                    </p>
                    <p className="mb-0 mt-1 text-xs leading-relaxed text-[#587391]">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          */}

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[780px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#f1f7fd] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                School Partnership Program · On-Site &amp; Online
              </span>
              <h2 className="mb-3 mt-3 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                How INPHA partners with your school
              </h2>
              <p className="m-0 text-[15.5px] leading-[1.72] text-[#4a6583] sm:text-[16.5px]">
                Whether you want a trusted{" "}
                <strong className="font-semibold text-[#123c6d]">
                  school policy, teacher training, classroom setup, student safety, or
                  skill-lab partner
                </strong>
                , becoming an INPHA partner school is transparent, timetable-friendly, and
                backed by dedicated follow-up until every goal is working smoothly.
              </p>
            </div>
            <Link
              href="/contact?service=school-policy-development"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
            >
              <span>Become an INPHA Partner School</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {[
              {
                step: "01",
                title: "Discovery & Honest School Audit",
                desc: "We meet your Principal, Directors, or Academic Coordinators first—reviewing existing handbooks, faculty priorities, classroom setups, or student needs with zero sales pressure.",
              },
              {
                step: "02",
                title: "Custom Plan Around Your Calendar",
                desc: "You receive a clear scope, transparent costing, and schedule designed around your school bell timings, Saturday faculty slots, or term breaks—with zero disruption to regular classes.",
              },
              {
                step: "03",
                title: "Guided Delivery & Ongoing Support",
                desc: "Our team executes smoothly on campus or live online, provides practical toolkits for faculty and parents, and stays available afterwards so new standards truly stick.",
              },
            ].map((item) => (
              <article
                key={item.step}
                className="rounded-[22px] border border-[#dce8f3] bg-[#fbfdff] p-6 shadow-[0_8px_22px_rgba(32,82,125,0.04)]"
              >
                <span className="inline-flex rounded-full bg-[#ffad13] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#143a66]">
                  STEP {item.step}
                </span>
                <h3 className="mb-2 mt-4 font-serif text-[21px] font-bold text-[#123c6d]">
                  {item.title}
                </h3>
                <p className="m-0 text-[14px] leading-[1.68] text-[#4a6583]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>

          {/* Complete Clarity & Partner Satisfaction Strip */}
          <div className="rounded-[24px] border border-[#dce8f3] bg-gradient-to-br from-[#f7fbfe] via-[#ffffff] to-[#fffaf0] p-6 sm:p-7">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Why Principals &amp; Trustees Stay Confident Partnering With INPHA
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Start With One Service or All",
                  desc: "Test INPHA with one workshop or policy handbook first—zero forced annual lock-ins.",
                },
                {
                  title: "Zero Timetable Disturbance",
                  desc: "Designed to support regular syllabus pace rather than interrupting classroom teaching.",
                },
                {
                  title: "One Partner Across Education & Tech",
                  desc: "Need a school website, admissions creatives, or parent handbooks too? One team handles it.",
                },
                {
                  title: "Clear Outcomes Parents Notice",
                  desc: "Visible improvements in teacher confidence, student safety habits, and parent communication.",
                },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-[#ffad13] pl-4">
                  <p className="m-0 font-serif text-[17px] font-bold text-[#123c6d]">
                    {item.title}
                  </p>
                  <p className="mb-0 mt-1.5 text-[13px] leading-[1.6] text-[#4a6583]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs (Warm Ivory) */}
      <section className="border-t border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="mb-6 mt-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
            Frequently asked questions
          </h2>
          <div className="border-t border-[#dbe7ef]">
            {allFaqs.map((faq) => (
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
        badgeLabel="SCHOOL CARE CONSULTATION"
        heading="Plan stronger school policies, classrooms & real-life student programs"
        subheading="Share your school goals and our team will reply with a tailored scope and next steps."
        defaultService="school-policy-development"
      />
    </>
  );
}
