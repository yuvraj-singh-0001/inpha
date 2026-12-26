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

export const metadata: Metadata = pageMetadata("student");

interface PriorityProgramSection {
  id: string;
  title: string;
  lead: string;
  listTitle: string;
  points: Array<{ label: string; detail: string }>;
  enquireSlug: string;
  enquireLabel: string;
  images: Array<{ src: string; alt: string }>;
  imageOnLeft: boolean;
  bgClass: string;
  benefits: Array<{ title: string; desc: string }>;
}

const prioritySections: PriorityProgramSection[] = [
  {
    id: "public-speaking",
    title: "Public Speaking",
    lead: "Practical stage confidence and communication training for schools (B2B), colleges, and individual students (B2C)—turning quiet hesitation into clear voice projection, poised body language, and natural speaking.",
    listTitle: "What is included in Public Speaking",
    points: [
      {
        label: "Stage Presence & Body Language",
        detail: "Posture, eye contact, breathing control, and natural gesture habits.",
      },
      {
        label: "Clear Speech Structuring",
        detail: "Simple hooks, organized middle points, and confident conclusions.",
      },
      {
        label: "Impromptu Speaking Drills",
        detail: "Fun quick-thinking rounds that remove freeze moments on stage.",
      },
      {
        label: "Assembly & Competition Prep",
        detail: "Practice talks with encouraging facilitator feedback and showcases.",
      },
    ],
    enquireSlug: "public-speaking",
    enquireLabel: "Enquire for Public Speaking",
    images: [
      {
        src: "/images/skill-debate-speaking.jpg",
        alt: "Student speaking confidently at podium during INPHA Public Speaking session",
      },
    ],
    imageOnLeft: false,
    bgClass: "bg-white border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "No More Stage Fear",
        desc: "Students step up to microphones for assemblies, speeches, and interviews calmly.",
      },
      {
        title: "Clear Everyday Voice",
        desc: "Learners express thoughts politely and clearly in classrooms and at home.",
      },
      {
        title: "Supportive Safe Practice",
        desc: "Small encouraging drills help shy learners speak without feeling judged.",
      },
      {
        title: "Schools & Personal Batches",
        desc: "Delivered inside school periods, college workshops, or open parent cohorts.",
      },
    ],
  },
  {
    id: "specialized-workshops",
    title: "Specialized Workshops & Awareness Sessions",
    lead: "Action-oriented real-life safety and wellbeing workshops for students, parents, and educators—covering practical emergency skills and digital safety outside textbook chapters.",
    listTitle: "What is included in Safety & Awareness Workshops",
    points: [
      {
        label: "First Aid & Basic CPR Training",
        detail: "Hands-on demonstrations on staying calm and helping safely in basic emergencies.",
      },
      {
        label: "Fire Safety & Campus Drills",
        detail: "Recognizing fire hazards and practicing calm, organized evacuation.",
      },
      {
        label: "Digital Footprint & Cyber Safety",
        detail: "Healthy screen limits, online privacy awareness, and smart social conduct.",
      },
      {
        label: "Wellbeing, Focus & Peer Care",
        detail: "Age-appropriate sessions on empathy, study habits, and emotional balance.",
      },
    ],
    enquireSlug: "specialized-workshops",
    enquireLabel: "Enquire for Safety & Awareness Workshops",
    images: [
      {
        src: "/images/workshop-digital-safety.jpg",
        alt: "INPHA digital footprint and online safety workshop for school students",
      },
      {
        src: "/images/workshop-first-aid-cpr.jpg",
        alt: "Hands-on First Aid and CPR awareness workshop by INPHA",
      },
    ],
    imageOnLeft: true,
    bgClass: "bg-[#fbfdff] border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "Real Emergency Confidence",
        desc: "Students practice practical safety habits rather than memorizing theory.",
      },
      {
        title: "Smart Online Boundaries",
        desc: "Children learn responsible technology use and digital risks early.",
      },
      {
        title: "Campus & Family Alignment",
        desc: "Optional parent-teacher briefings keep home and school habits consistent.",
      },
      {
        title: "Tailored by Grade & College",
        desc: "Separate practical sessions for primary, middle, senior schools, and colleges.",
      },
    ],
  },
  {
    id: "critical-thinking",
    title: "Critical Thinking",
    lead: "Independent reasoning, logical inquiry, and real-world problem solving for classrooms and young learners—helping students ask sharper questions and look beyond memorized notes.",
    listTitle: "What is included in Critical Thinking",
    points: [
      {
        label: "Logic & Inquiry Frameworks",
        detail: "Asking stronger 'why' and 'how' questions to break complex issues into steps.",
      },
      {
        label: "Fact vs. Opinion Evaluation",
        detail: "Practical exercises helping learners verify claims and spot hidden bias.",
      },
      {
        label: "Real-World Dilemma Challenges",
        detail: "Age-fit group scenarios where students weigh trade-offs calmly.",
      },
      {
        label: "Everyday Decision Habits",
        detail: "Simple thinking checklists students apply across studies and daily choices.",
      },
    ],
    enquireSlug: "critical-thinking",
    enquireLabel: "Enquire for Critical Thinking",
    images: [
      {
        src: "/images/skill-thinking-collaboration.jpg",
        alt: "Students collaborating on analytical reasoning challenges in Critical Thinking lab",
      },
    ],
    imageOnLeft: false,
    bgClass: "bg-white border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "Beyond Rote Answers",
        desc: "Students understand cause and effect instead of blindly repeating textbook lines.",
      },
      {
        title: "Better Exam & Interview Reasoning",
        desc: "Logical framing improves comprehension, science reasoning, and olympiads.",
      },
      {
        title: "Calm Independent Judgment",
        desc: "Learners verify facts before reacting to peer pressure or online claims.",
      },
      {
        title: "School Labs & Youth Cohorts",
        desc: "Available as weekly school enrichment or focused weekend student batches.",
      },
    ],
  },
  {
    id: "debating-skills",
    title: "Debating Skills",
    lead: "Structured argumentation, active listening, and respectful rebuttal coaching for school debate clubs, inter-school competitions, colleges, and individual students.",
    listTitle: "What is included in Debating Skills",
    points: [
      {
        label: "Claim, Reasoning & Evidence",
        detail: "Clear frameworks turning scattered thoughts into persuasive arguments.",
      },
      {
        label: "Active Listening & Note-Taking",
        detail: "Tracking opponent points carefully to build crisp, relevant responses.",
      },
      {
        label: "Calm Rebuttals & Cross-Questions",
        detail: "Disagreeing respectfully and thinking sharply under timed rounds.",
      },
      {
        label: "Moderated Practice Debates",
        detail: "Live team debate rounds with clear scoring and facilitator coaching.",
      },
    ],
    enquireSlug: "debating-skills",
    enquireLabel: "Enquire for Debating Skills",
    images: [
      {
        src: "/images/skill-debate-speaking.jpg",
        alt: "Students participating in structured team debate round moderated by INPHA",
      },
    ],
    imageOnLeft: true,
    bgClass: "bg-[#fbfdff] border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "Respectful Disagreement",
        desc: "Teaches students how to defend an idea calmly without interrupting or shouting.",
      },
      {
        title: "MUN & Competition Ready",
        desc: "Prepares learners strongly for inter-school debates, MUNs, and group discussions.",
      },
      {
        title: "Two-Sided Perspective",
        desc: "Students practice researching both for and against a motion objectively.",
      },
      {
        title: "Sharper Comprehension Speed",
        desc: "Quick listening and structured notes carry straight into academic writing.",
      },
    ],
  },
];

const creativeLabs = [
  {
    id: "creative-writing",
    title: "Creative Writing",
    tag: "Expression & Craft",
    image: "/images/skill-thinking-collaboration.jpg",
    alt: "Students collaborating in INPHA Creative Writing workshop",
    summary:
      "Imaginative storytelling, character building, expressive vocabulary, and draft clarity moving students past blank-page hesitation.",
    highlights: ["Story & Character Building", "Expressive Vocabulary", "Student Reading & Polish"],
  },
  {
    id: "design-thinking",
    title: "Design Thinking",
    tag: "Innovation & Making",
    image: "/images/skill-design-prototyping.jpg",
    alt: "Students creating hands-on prototypes in INPHA Design Thinking workshop",
    summary:
      "Human-centred creative problem solving—observing real user needs, brainstorming bold ideas, and building rapid paper/craft prototypes.",
    highlights: ["Empathy & Observation", "Ideation Sprints", "Hands-On Prototyping"],
  },
  {
    id: "design-intelligence",
    title: "Design Intelligence",
    tag: "Visual & Systems Thinking",
    image: "/images/skill-design-prototyping.jpg",
    alt: "Students exploring visual hierarchy and systems thinking in Design Intelligence lab",
    summary:
      "Building visual literacy, layout balance, and smart systems awareness across everyday spaces, books, products, and digital tools.",
    highlights: ["Visual & Spatial Clarity", "Systems Mapping", "Everyday Design Audits"],
  },
];

const seasonalCamps = [
  {
    id: "summer-camp",
    title: "Summer Camp",
    tag: "Screen-Free Holiday Growth",
    image: "/images/camp-summer-cricket.jpg",
    alt: "Students enjoying outdoor cricket and team sports at INPHA Summer Camp",
    summary:
      "Energetic multi-day summer break camps combining outdoor team sports, indoor chess, storytelling, creative projects, and parent showcases.",
    highlights: [
      "Outdoor sports & collaborative team games",
      "Creative maker builds & storytelling circles",
      "On-campus school camps & parent holiday batches",
    ],
  },
  {
    id: "winter-camp",
    title: "Winter Camp",
    tag: "Active Winter Break Labs",
    image: "/images/camp-winter-basketball.jpg",
    alt: "Students playing outdoor basketball during INPHA Winter Camp",
    summary:
      "Focused 3-day to week-long winter camps blending brisk outdoor play, indoor mind-sports, communication games, and teamwork.",
    highlights: [
      "Thematic mini-projects & indoor chess challenges",
      "Flexible winter break schedules for primary to senior grades",
      "Confidence games ending with student presentations",
    ],
  },
];

const studentExtraFaqs = [
  {
    question:
      "What happens during INPHA's School Annual Function, Fun Fair & Activity Bootcamp?",
    answer:
      "We turn your school's Annual Day or campus celebration into a well-organized, safe student fair featuring interactive safety-with-learning stalls, mini bootcamp games, family-friendly DJ music & stage activities, and clean refreshment counters offering fresh juices, cold coffee, healthy snacks, and kid-friendly treats.",
  },
  {
    question:
      "Are safety and hygiene handled properly during the Annual Function Fair & food stalls?",
    answer:
      "Yes. All activity booths follow guided 'activity-with-safety' supervision with clear queues and first-aid readiness, while juice, cold coffee, healthy bites, and quick snack counters are planned with strict school hygiene standards.",
  },
  {
    question:
      "Can parents enrol children individually as well as schools booking for whole classes?",
    answer:
      "Yes. Public Speaking, Safety Workshops, Critical Thinking, Debating Skills, Creative & Design Labs, and Summer/Winter Camps run both inside partner schools/colleges (B2B) and as direct open batches for individual students (B2C).",
  },
];

export default function StudentProgramsPage() {
  const services = getServicesForHubSlug("student");
  const serviceFaqs = services.flatMap((service) => service.faqs);
  const allFaqs = [...studentExtraFaqs, ...serviceFaqs];

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
    { name: "Student Programs", path: "/student" },
  ]);
  const catalogJsonLd = buildCatalogJsonLd(
    services,
    "INPHA Student Programs — Speaking, Workshops, Thinking, Debate & Camps",
    "/student"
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

      {/* SEO-First Hero: Priority Programs Highlighted */}
      <section className="flex min-h-[clamp(430px,64svh,610px)] flex-col justify-center border-b border-[#dbe7ef] bg-[radial-gradient(circle_at_12%_16%,rgba(255,173,19,0.08),transparent_36%),linear-gradient(180deg,#f7fbfe_0%,#ecf5fb_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(36px,5.5svh,64px)]">
        <div className="mx-auto w-full max-w-[1360px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#1d5a96] shadow-[0_4px_12px_rgba(32,82,125,0.05)]">
            <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
            Student Programs · Schools, Colleges &amp; Individual Batches
          </span>

          <h1 className="mx-auto mt-5 max-w-[1000px] font-serif text-[clamp(28px,4vw,52px)] font-bold leading-[1.1] tracking-[-0.03em] text-[#123c6d]">
            Public Speaking, Safety Workshops, Critical Thinking, Debate &amp; Student Camps
          </h1>

          <p className="mx-auto mb-0 mt-5 max-w-[780px] text-[clamp(14.5px,1.25vw,17px)] leading-[1.72] text-[#4a6583]">
            Interactive life-skill programs building stage confidence, real-life safety
            awareness, independent reasoning, debating poise, seasonal holiday camps, and
            energetic school annual function bootcamps.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 max-sm:flex-col">
            <Link
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#ffad13] px-7 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_10px_22px_rgba(235,163,36,0.26)] transition hover:bg-[#ffc64f] max-sm:w-full"
              href="#consultation"
            >
              Book Free Student / School Consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-6 py-3.5 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13] max-sm:w-full"
              href="/school"
            >
              View School Care Services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mx-auto mt-8 flex max-w-[1280px] flex-wrap justify-center gap-2.5 sm:gap-3">
            {[
              { href: "#public-speaking", label: "Public Speaking" },
              { href: "#specialized-workshops", label: "Safety & Awareness Workshops" },
              { href: "#critical-thinking", label: "Critical Thinking" },
              { href: "#debating-skills", label: "Debating Skills" },
              { href: "#creative-labs", label: "Creative & Design Labs" },
              { href: "#summer-camp", label: "Summer & Winter Camps" },
              { href: "#annual-function-carnival", label: "Annual Function & Bootcamp" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center rounded-full border border-[#d6e4f2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#123c6d] transition hover:border-[#ffad13] hover:bg-[#fffaf0] sm:px-4 sm:py-2"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top 4 Priority Alternating Full-Width Sections */}
      {prioritySections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)] ${sec.bgClass}`}
        >
          <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
            <div
              className={`grid grid-cols-1 items-start gap-8 lg:gap-10 ${
                sec.imageOnLeft
                  ? "lg:grid-cols-[0.88fr_1.12fr]"
                  : "lg:grid-cols-[1.12fr_0.88fr]"
              }`}
            >
              <div className={sec.imageOnLeft ? "order-1 lg:order-2" : ""}>
                <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                  {sec.title}
                </h2>

                <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                  {sec.lead}
                </p>

                <div className="mt-6">
                  <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                    {sec.listTitle}
                  </p>
                  <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                    {sec.points.map((pt) => (
                      <li
                        key={pt.label}
                        className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]"
                      >
                        <span className="font-bold text-emerald-500">✓</span>
                        <span>
                          <strong className="font-semibold text-[#123c6d]">
                            {pt.label}:
                          </strong>{" "}
                          {pt.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/contact?service=${sec.enquireSlug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                  >
                    <span>{sec.enquireLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <span className="text-xs font-semibold text-[#587391]">
                    Available On-Site &amp; Live Online
                  </span>
                </div>
              </div>

              <div
                className={`${
                  sec.imageOnLeft ? "order-2 lg:order-1" : ""
                } grid grid-cols-1 gap-4 lg:mt-[84px] ${
                  sec.images.length >= 2 ? "sm:grid-cols-2 lg:grid-cols-1" : ""
                }`}
              >
                {sec.images.map((img) => (
                  <div
                    key={img.src}
                    className={`relative overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] ${
                      sec.images.length >= 2
                        ? "h-[200px] sm:h-[215px]"
                        : "h-[280px] sm:h-[360px] lg:h-[430px]"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-[#dbe7ef] pt-8">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                Key Benefits for Students, Schools &amp; Parents
              </p>
              <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
                {sec.benefits.map((b) => (
                  <div key={b.title} className="border-l-2 border-[#ffad13] pl-4">
                    <h3 className="m-0 font-serif text-[18px] font-bold text-[#123c6d]">
                      {b.title}
                    </h3>
                    <p className="mb-0 mt-1.5 text-[13.5px] leading-[1.6] text-[#4a6583]">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Chapter Banner: Camps, Creative Labs & School Annual Function Carnival */}
      <section className="scroll-mt-20 border-b border-[#0f3460] bg-[radial-gradient(circle_at_88%_45%,rgba(255,173,19,0.22),transparent_48%),linear-gradient(135deg,#123c6d_0%,#154680_55%,#0e325c_100%)] px-[clamp(16px,3.5vw,40px)] py-[clamp(38px,5.5svh,64px)] text-white">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-[800px]">
            <h2 className="mb-3 mt-0 font-serif text-[clamp(28px,3.8vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Camps, Creative Labs &amp; School Annual Function Fair
            </h2>
            <p className="m-0 text-[15.5px] leading-[1.72] text-white/90 sm:text-[17px]">
              Beyond core speaking, safety, and thinking sessions—explore{" "}
              <strong className="font-semibold text-[#ffd275]">
                Summer &amp; Winter Camps
              </strong>
              , Creative &amp; Design Labs, and our joyful{" "}
              <strong className="font-semibold text-white">
                School Annual Function Safe Fun Fair &amp; Bootcamp
              </strong>{" "}
              built for memorable campus celebrations.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="#creative-labs"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Creative &amp; Design Labs
              </Link>
              <Link
                href="#summer-camp"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Summer &amp; Winter Camps
              </Link>
              <Link
                href="#annual-function-carnival"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Annual Function, Food Stalls, DJ &amp; Bootcamp
              </Link>
            </div>
          </div>

          <Link
            href="#consultation"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(0,0,0,0.2)] transition hover:bg-[#ffc64f]"
          >
            <span>Plan a Camp or Annual Event</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* Part 2 - Section A: Creative Writing, Design Thinking & Design Intelligence (Warm Ivory) */}
      <section
        id="creative-labs"
        className="scroll-mt-20 border-b border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 max-w-[760px]">
            <h2 className="mb-2 mt-0 font-serif text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.08] text-[#123c6d]">
              Creative Writing, Design Thinking &amp; Design Intelligence
            </h2>
            <p className="m-0 text-[15.5px] leading-[1.7] text-[#4a6583]">
              Practical creative expression and hands-on maker labs turning raw ideas
              into clear writing, prototypes, and smart design observation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {creativeLabs.map((lab) => (
              <article
                id={lab.id}
                key={lab.id}
                className="group flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,82,125,0.12)]"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#eaf3fb]">
                    <img
                      src={lab.image}
                      alt={lab.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/65 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 rounded-full bg-white/95 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#123c6d]">
                      {lab.tag}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="m-0 font-serif text-[22px] font-bold text-[#123c6d]">
                      {lab.title}
                    </h3>
                    <p className="mb-0 mt-2 text-[14px] leading-[1.65] text-[#4a6583]">
                      {lab.summary}
                    </p>
                    <ul className="mb-0 mt-4 list-none space-y-1.5 rounded-2xl border border-[#eaf1f7] bg-[#f7fbff] p-3.5 text-[13px] text-[#2a4a6b]">
                      {lab.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="font-bold text-emerald-500">✓</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-end border-t border-[#eaf1f7] bg-[#fbfdff] px-5 py-3.5">
                  <Link
                    href={`/contact?service=${lab.id}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#ffad13] px-4 py-1.5 text-xs font-bold text-[#143a66] transition hover:bg-[#ffc64f]"
                  >
                    <span>Enquire</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2 - Section B: Summer & Winter Camps (Crisp White) */}
      <section className="border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-14 sm:py-16">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 max-w-[760px]">
            <h2 className="mb-2 mt-0 font-serif text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.08] text-[#123c6d]">
              Summer &amp; Winter Camps
            </h2>
            <p className="m-0 text-[15.5px] leading-[1.7] text-[#4a6583]">
              Screen-free seasonal holiday programs blending outdoor team sports, indoor
              chess, storytelling, and hands-on group builds for schools and families.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            {seasonalCamps.map((camp) => (
              <article
                id={camp.id}
                key={camp.id}
                className="group flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-[22px] border border-[#dce8f3] bg-white shadow-[0_10px_28px_rgba(32,82,125,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(32,82,125,0.12)]"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-[#eaf3fb]">
                    <img
                      src={camp.image}
                      alt={camp.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/65 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-4 rounded-full bg-white/95 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#123c6d]">
                      {camp.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="m-0 font-serif text-[24px] font-bold text-[#123c6d]">
                      {camp.title}
                    </h3>
                    <p className="mb-0 mt-2.5 text-[14.5px] leading-[1.68] text-[#4a6583]">
                      {camp.summary}
                    </p>
                    <ul className="mb-0 mt-4 list-none space-y-2 rounded-2xl border border-[#eaf1f7] bg-[#f7fbff] p-4 text-[13.5px] text-[#2a4a6b]">
                      {camp.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="font-bold text-emerald-500">✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#eaf1f7] bg-[#fbfdff] px-6 py-4 text-xs font-bold">
                  <span className="text-[#587391]">Schools (B2B) &amp; Families (B2C)</span>
                  <Link
                    href={`/contact?service=${camp.id}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#ffad13] px-4 py-2 text-[#143a66] transition hover:bg-[#ffc64f]"
                  >
                    <span>Enquire for {camp.title}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2 - Section C: NEW School Annual Function, Safe Fun Fair & Activity Bootcamp (Warm Ivory) */}
      <section
        id="annual-function-carnival"
        className="flex min-h-[calc(100svh-76px)] scroll-mt-20 flex-col justify-between border-b border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] pb-[clamp(40px,6svh,72px)] pt-[clamp(38px,6svh,68px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            <div>
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
                School Annual Function, Safe Fun Fair &amp; Bootcamp
              </h2>

              <p className="m-0 max-w-[680px] text-[clamp(14.5px,1.2vw,17px)] leading-[1.7] text-[#4a6583]">
                Turn your{" "}
                <strong className="font-semibold text-[#123c6d]">
                  school Annual Day, festival fest, or campus celebration
                </strong>{" "}
                into a safe, joyful experience combining{" "}
                <strong className="font-semibold text-[#123c6d]">
                  fun activities, safety-with-learning zones, music/DJ activities, youth
                  bootcamp challenges, and hygienic snacks, fresh juices, cold coffee &amp;
                  healthy refreshment stalls
                </strong>
                .
              </p>

              <div className="mt-6">
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  What is included (Activity + Safety + Refreshments)
                </p>
                <ul className="mb-0 mt-3 list-none space-y-1 p-0 text-[15px] text-[#2a4a6b]">
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Fun &amp; Activity-with-Safety Stalls:
                      </strong>{" "}
                      Learning-based game booths, safety-awareness challenges, and
                      guided activity zones where fun meets safe habits.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Mini Camp &amp; Youth Bootcamp Zone:
                      </strong>{" "}
                      Energetic team obstacles, quick-thinking games, and interactive
                      camp challenges for primary to senior students.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Music, Stage &amp; DJ Activities:
                      </strong>{" "}
                      Clean, family-friendly DJ music sessions, lively anchoring, and
                      inclusive stage entertainment kids love.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Hygienic Food, Juice &amp; Cold Coffee Stalls:
                      </strong>{" "}
                      Curated refreshment counters—fresh fruit juices, cold coffee,
                      healthy food choices, and kid-safe quick snacks served cleanly.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Full Campus Safety &amp; Crowd Flow:
                      </strong>{" "}
                      Orderly stall zoning, supervised activity corners, first-aid desk
                      support, and stress-free school coordination.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact?service=annual-function-carnival"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
                >
                  <span>Enquire for Annual Function &amp; Bootcamp</span>
                  <span aria-hidden="true">↗</span>
                </Link>
                <span className="text-xs font-semibold text-[#587391]">
                  Custom setups for Schools &amp; Colleges
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[84px] lg:grid-cols-1">
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/camp-chess-indoor.jpg"
                  alt="Students enjoying organized indoor camp games and group activities at INPHA event"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] sm:h-[215px]">
                <img
                  src="/images/campus-playground-setup.jpg"
                  alt="Open school campus grounds set up for safe student activities and annual celebration"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#dbe7ef] pt-8">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Why Schools &amp; Parents Love This Celebration Format
            </p>
            <div className="mt-4 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {[
                {
                  title: "Safety With Every Activity",
                  desc: "Fun games paired seamlessly with supervised safety practices so parents feel relaxed.",
                },
                {
                  title: "Hygienic Food & Drinks",
                  desc: "Fresh juices, cold coffee, healthy bites, and tidy quick snacks matching school standards.",
                },
                {
                  title: "DJ & Bootcamp Energy",
                  desc: "High-spirit music activities and team challenges keeping children joyfully involved.",
                },
                {
                  title: "Easy Turnkey Management",
                  desc: "INPHA coordinates stalls, activity flow, and themes cleanly with your staff.",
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

      {/* FAQs (Crisp White) */}
      <section className="border-t border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="mb-6 mt-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
            Frequently asked questions about Student Programs &amp; Campus Fests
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
        badgeLabel="STUDENT & CAMPUS PROGRAMS"
        heading="Plan Student Skill Labs, Workshops, Camps or School Fest With INPHA"
        subheading="Tell us whether you are enquiring for a school, college, or individual child—and which program or annual function setup fits best."
        defaultService="public-speaking"
      />
    </>
  );
}
