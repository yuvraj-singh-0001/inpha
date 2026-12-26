import type { Metadata } from "next";
import type { ReactNode } from "react";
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
  lead: ReactNode;
  listTitle: string;
  points: Array<{ label: string; detail: string }>;
  enquireSlug: string;
  enquireLabel: string;
  images: Array<{ src: string; alt: string; objectPos?: string }>;
  imageOnLeft: boolean;
  bgClass: string;
  benefits: Array<{ title: string; points: string[] }>;
}

const prioritySections: PriorityProgramSection[] = [
  {
    id: "public-speaking",
    title: "Public Speaking",
    lead: "Having knowledge and good marks is not enough if a student cannot speak up. Too often, capable learners stay silent in school assemblies, before parents, in interviews, or in public spaces—losing confidence and opportunities simply because stage fear holds their voice back.",
    listTitle: "Our Solution — How INPHA builds confident speakers",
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
        title: "For Students (Real-Life Confidence)",
        points: [
          "Speaks up in class instead of staying silent even when knowing the answer",
          "Handles morning assemblies, competitions & mic moments calmly",
          "Overcomes shaky voice & hesitation with steady eye contact",
        ],
      },
      {
        title: "For Schools & Colleges",
        points: [
          "More students willingly anchor, present & participate in campus events",
          "Livelier two-way classroom discussions instead of one-way silence",
          "Noticeably stronger student confidence during inter-school shows",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Children share school ideas clearly at home instead of one-word replies",
          "Comfortable polite speaking in front of guests, relatives & elders",
          "Parents see visible personality growth alongside academic marks",
        ],
      },
      {
        title: "Future & Career Advantage",
        points: [
          "Early readiness for viva exams, college admissions & scholarship interviews",
          "Clear voice leadership habits that help across every profession later",
        ],
      },
    ],
  },
  {
    id: "specialized-workshops",
    title: "Specialized Workshops & Awareness Sessions",
    lead: "Today's students spend hours memorizing textbooks, leaving very little time for practical life skills. Without real-world exposure to digital safety, mental well-being, teamwork, and everyday emergencies, children risk falling behind in self-reliance. We don't just teach theory—our team demonstrates everything live and sets real-life problems so students solve challenges on time by themselves.",
    listTitle: "Our Solution — Live action, not just theory",
    points: [
      {
        label: "Live Practical Demonstrations (Not Just Theory)",
        detail: "Trained facilitators show every safety and communication habit live—no boring one-way lectures.",
      },
      {
        label: "On-Time Real-Life Problem Solving",
        detail: "Students face realistic everyday situations and work out calm, practical solutions themselves on the spot.",
      },
      {
        label: "First Aid, CPR & Fire Safety Drills",
        detail: "Hands-on practice recognizing hazards, helping safely, and keeping panic-free during emergencies.",
      },
      {
        label: "Digital Safety & Cyber Awareness",
        detail: "Real scenarios teaching online privacy, stranger/scam caution, and healthy screen balance.",
      },
      {
        label: "Mental Well-Being & Exam Confidence",
        detail: "Practical teamwork and emotional-care exercises helping students handle stress with self-reliance.",
      },
    ],
    enquireSlug: "specialized-workshops",
    enquireLabel: "Enquire for Safety & Awareness Workshops",
    images: [
      {
        src: "/images/workshop-digital-safety.jpg",
        alt: "INPHA digital footprint and online safety workshop for school students",
        objectPos: "object-[center_62%]",
      },
      {
        src: "/images/workshop-first-aid-cpr.jpg",
        alt: "Hands-on First Aid and CPR awareness workshop by INPHA",
        objectPos: "object-center",
      },
    ],
    imageOnLeft: true,
    bgClass: "bg-[#fbfdff] border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "For Students (Practical Safety)",
        points: [
          "Knows basic first-aid steps instead of panicking around small injuries",
          "Practices calm fire-safety exit habits rather than crowding corridors",
          "Recognizes online traps, stranger risks & unhealthy mobile habits early",
        ],
      },
      {
        title: "For Schools & Colleges",
        points: [
          "Builds a proactive safety-first campus culture teachers & staff trust",
          "Supports mandatory safety awareness standards with real drills",
          "Reduces cyberbullying and peer issues through guided open dialogue",
        ],
      },
      {
        title: "For Parents & Families",
        points: [
          "Real peace of mind knowing your child knows everyday safety basics",
          "Better digital & screen discipline at home without constant arguments",
          "Optional parent briefings keep home rules aligned with school lessons",
        ],
      },
      {
        title: "Lifelong Everyday Habits",
        points: [
          "Equips students to help a friend, family member or bystander calmly",
          "Turns textbook safety rules into muscle-memory awareness for life",
        ],
      },
    ],
  },
  {
    id: "critical-thinking",
    title: "Critical Thinking",
    lead: "Today's students spend hours memorizing textbook answers, leaving very little practice for real-world reasoning. Outside the exam hall, learners often follow peer pressure, believe surface claims, or freeze before unfamiliar problems. We don't just teach theory—our facilitators set live real-life dilemmas so students question facts and reach clear solutions on time by themselves.",
    listTitle: "Our Solution — Live reasoning, not rote memorizing",
    points: [
      {
        label: "Live Real-Life Dilemma Solving (Not Just Theory)",
        detail: "Students face realistic everyday situations and work out clear, logical solutions themselves on the spot.",
      },
      {
        label: "Asking Stronger 'Why' & 'How' Questions",
        detail: "Moving beyond copying textbook notes to breaking complex questions into simple, solvable steps.",
      },
      {
        label: "Fact vs. Opinion & Misinformation Checks",
        detail: "Hands-on drills spotting weak claims, online rumors, and hidden assumptions before reacting.",
      },
      {
        label: "Timed Trade-Off & Decision Challenges",
        detail: "Collaborative problem rounds weighing pros, cons, and consequences calmly under time limits.",
      },
      {
        label: "Everyday Academic & Life Frameworks",
        detail: "Practical reasoning habits students apply directly in unseen exam questions and daily life.",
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
        title: "For Students (True Clarity)",
        points: [
          "Understands why an answer works instead of blindly cramming notes",
          "Breaks unfamiliar math, science & life problems into clear logical steps",
          "Spots fake claims, peer pressure & rumors before blindly reacting",
        ],
      },
      {
        title: "For Schools & Classrooms",
        points: [
          "Higher performance in unseen comprehension, case-study & board questions",
          "Curious students ask thoughtful questions that energize every lesson",
          "Stronger school readiness for olympiads & competitive reasoning",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Children make calmer, more responsible daily choices on their own",
          "Less homework stress because concepts actually click instead of rote-copying",
        ],
      },
      {
        title: "Real-World Decision Edge",
        points: [
          "Prepares students for entrance aptitude tests & college coursework",
          "Builds independent judgment that stays useful well beyond school",
        ],
      },
    ],
  },
  {
    id: "debating-skills",
    title: "Debating Skills",
    lead: "In classrooms, college discussions, and life, having the right idea means little if a student freezes under counter-questions or loses calm when someone disagrees. Without real practice, thoughtful voices get talked over and miss leadership opportunities. We don't teach debate rules from books—we run live timed rounds where students build arguments and defend them on time by themselves.",
    listTitle: "Our Solution — Live debate action, not textbook notes",
    points: [
      {
        label: "Live Moderated Debate Rounds (Zero Boring Theory)",
        detail: "Students speak, listen, and test ideas in timed team rounds guided live by facilitators.",
      },
      {
        label: "On-Time Rebuttal & Counter-Questioning",
        detail: "Quick response drills teaching learners to answer tough questions calmly without freezing.",
      },
      {
        label: "Claim, Reasoning & Evidence Structure",
        detail: "Turning scattered points into structured, persuasive arguments instead of loud shouting.",
      },
      {
        label: "Active Listening & Point-Tracking Habits",
        detail: "Listening carefully to opposing views and responding thoughtfully with respect.",
      },
      {
        label: "MUN, Inter-School & Group Discussion Prep",
        detail: "Practical stage coaching for debate clubs, Model UNs, college interviews, and leadership roles.",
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
        title: "For Students (Composed Voice)",
        points: [
          "Defends an opinion with facts & logic instead of shouting or giving up",
          "Thinks clearly on the spot when questioned by teachers or judges",
          "Learns how to research both sides of a topic fairly before speaking",
        ],
      },
      {
        title: "For Schools & Colleges",
        points: [
          "Builds strong school debate clubs & confident inter-school / MUN teams",
          "Encourages respectful academic dialogue across diverse viewpoints",
        ],
      },
      {
        title: "For Parents & Family Life",
        points: [
          "Better listening habits—children respond thoughtfully instead of arguing",
          "Visible maturity in organizing thoughts during conversations",
        ],
      },
      {
        title: "Group Discussion & Career Ready",
        points: [
          "Direct advantage in college admissions, MUNs & placement GDs",
          "Develops persuasive, balanced leadership voice early in life",
        ],
      },
    ],
  },
];

const creativeDesignSections: PriorityProgramSection[] = [
  {
    id: "creative-writing",
    title: "Creative Writing",
    lead: "Many students write school essays only by memorizing fixed textbook paragraphs, leaving them blank before an original story, speech, or personal statement. Without real expressive practice, imagination gets trapped behind fear of grammar rules. We don't teach writing rules passively—our facilitators use live prompts so students draft, revise, and read original stories aloud on the spot.",
    listTitle: "Our Solution — Live expressive writing, not copied essays",
    points: [
      {
        label: "Live Prompt-to-Draft Workshops (Zero Rote Essays)",
        detail: "Turning real-life visual and story prompts into original writing pieces inside every session.",
      },
      {
        label: "Story, Character & Dialogue Building",
        detail: "Hands-on techniques helping students invent relatable characters, scenes, and natural dialogue.",
      },
      {
        label: "Expressive Everyday Vocabulary",
        detail: "Replacing dull, repeated phrases with clear, vivid words that make every idea shine.",
      },
      {
        label: "Clarity, Flow & Self-Editing Habits",
        detail: "Practical editing steps students use to polish essays, journals, and school reports themselves.",
      },
      {
        label: "Young Author Read-Aloud Showcase",
        detail: "Encouraging feedback sessions where learners present finished pieces confidently aloud.",
      },
    ],
    enquireSlug: "creative-writing",
    enquireLabel: "Enquire for Creative Writing",
    images: [
      {
        src: "/images/skill-thinking-collaboration.jpg",
        alt: "Students collaborating on stories and creative drafts during INPHA Creative Writing lab",
      },
    ],
    imageOnLeft: false,
    bgClass: "bg-[#faf8f2] border-b border-[#e7e2d4]",
    benefits: [
      {
        title: "For Students (Original Voice)",
        points: [
          "Writes original stories & essays comfortably without freezing on a blank page",
          "Expresses personal thoughts clearly in journals, letters & speeches",
          "Replaces fear of red-ink grammar marks with joyful curiosity",
        ],
      },
      {
        title: "For Schools & Languages",
        points: [
          "Noticeably richer vocabulary & essay structure in English exams",
          "Higher student entries for school magazines, competitions & story clubs",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Children read, write & imagine more instead of scrolling short videos",
          "Clearer written expression across homework & school assignments",
        ],
      },
      {
        title: "Statement & Career Edge",
        points: [
          "Early foundation for scholarship essays, SOPs & thoughtful writing",
          "Develops clear storytelling useful across media, business & tech",
        ],
      },
    ],
  },
  {
    id: "design-thinking",
    title: "Design Thinking",
    lead: "Today's learners often jump to copying a textbook answer before understanding who actually faces a problem or why it happens. Without hands-on design exposure, students struggle with open-ended innovation projects. We don't lecture innovation theory—our team runs live empathy sprints where students observe, brainstorm, build real prototypes, and test fixes on time by themselves.",
    listTitle: "Our Solution — Live empathy sprints & prototyping",
    points: [
      {
        label: "Live User Empathy & Observation (Not Just Theory)",
        detail: "Students talk to peers, observe real daily campus gaps, and frame the right problem first.",
      },
      {
        label: "Focused Ideation & Sketching Sprints",
        detail: "Structured brainstorming rules helping quiet and outspoken learners generate bold ideas freely.",
      },
      {
        label: "Hands-On Rapid Prototyping",
        detail: "Building tangible paper, craft, or digital mockups live in teams to test ideas fast.",
      },
      {
        label: "Real Peer Testing & Iteration",
        detail: "Testing prototypes with classmates, spotting weak spots calmly, and improving on the spot.",
      },
      {
        label: "Project Pitch & Team Ownership",
        detail: "Presenting solved problems cleanly—explaining both user needs and why the solution works.",
      },
    ],
    enquireSlug: "design-thinking",
    enquireLabel: "Enquire for Design Thinking",
    images: [
      {
        src: "/images/skill-design-thinking.jpg",
        alt: "Indian school students collaborating on a cardboard prototype, ideation sketches, and sticky notes during INPHA Design Thinking sprint",
        objectPos: "object-center",
      },
    ],
    imageOnLeft: true,
    bgClass: "bg-white border-b border-[#dbe7ef]",
    benefits: [
      {
        title: "For Students (Builder Mindset)",
        points: [
          "Stops waiting to be told what to do—starts solving problems hands-on",
          "Learns that mistakes during prototyping are fast clues, not failures",
          "Builds real confidence turning rough ideas into testable models",
        ],
      },
      {
        title: "For Schools & Innovation Labs",
        points: [
          "Stronger original science-fair, ATL & inter-school innovation projects",
          "High-energy collaborative teamwork across primary to senior grades",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Children approach everyday tasks constructively instead of complaining",
          "Healthy creative hands-on making time away from passive screens",
        ],
      },
      {
        title: "Founder & Career Readiness",
        points: [
          "Introduces the exact innovation workflow used by modern engineering & product teams",
          "Develops empathy-led leadership early in student life",
        ],
      },
    ],
  },
  {
    id: "design-intelligence",
    title: "Design Intelligence",
    lead: "Students use books, classrooms, posters, and mobile apps every day without noticing why clean designs work effortlessly while cluttered ones confuse people. Without visual and systems literacy, school projects lose impact. We don't teach abstract art notes—we run live design audits where learners spot flaws and redesign smarter layouts hands-on.",
    listTitle: "Our Solution — Live visual & systems intelligence",
    points: [
      {
        label: "Live Everyday Design Audits (Not Abstract Art Theory)",
        detail: "Analyzing real apps, classroom boards, signs, and objects to see what makes design easy to use.",
      },
      {
        label: "Visual Hierarchy, Spacing & Clarity",
        detail: "Practical layout habits teaching students how clean structure makes work immediately readable.",
      },
      {
        label: "Systems & Experience Mapping",
        detail: "Understanding how signage, rules, and steps connect inside real schools and digital tools.",
      },
      {
        label: "Applied Redesign Challenges",
        detail: "Timed sprints transforming confusing posters or slides into sharp, user-friendly layouts.",
      },
      {
        label: "STEAM, Tech & Aesthetic Judgment",
        detail: "Connecting creative observation with practical engineering, product design, and media.",
      },
    ],
    enquireSlug: "design-intelligence",
    enquireLabel: "Enquire for Design Intelligence",
    images: [
      {
        src: "/images/skill-design-intelligence.jpg",
        alt: "Indian school students reviewing visual hierarchy grids, wireframes, and color swatches with a mentor in INPHA Design Intelligence studio",
        objectPos: "object-center",
      },
    ],
    imageOnLeft: false,
    bgClass: "bg-[#faf8f2] border-b border-[#e7e2d4]",
    benefits: [
      {
        title: "For Students (Sharp Visual Sense)",
        points: [
          "Notices immediately why clean presentations, notebooks & apps feel easier to understand",
          "Organizes charts, science boards & digital slides cleanly without clutter",
          "Develops sharp observation of how human spaces and products work",
        ],
      },
      {
        title: "For Schools & STEAM Programs",
        points: [
          "Bridges science, technology & visual aesthetics into practical student output",
          "Higher quality classroom boards, event posters & project displays",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Children organize study desks, notes & digital files with greater care",
          "Guides artistic curiosity toward useful real-world creative careers",
        ],
      },
      {
        title: "Product, UI & Architecture Edge",
        points: [
          "Early spark for UI/UX, architecture, product design & creative tech fields",
          "Sharpens visual thinking alongside technical and academic subjects",
        ],
      },
    ],
  },
];

function renderProgramSection(sec: PriorityProgramSection) {
  return (
    <section
      key={sec.id}
      id={sec.id}
      className={`flex scroll-mt-20 flex-col justify-between px-[clamp(16px,3.5vw,40px)] pb-[clamp(32px,5svh,64px)] pt-[clamp(30px,5svh,60px)] lg:min-h-[calc(100svh-76px)] ${sec.bgClass}`}
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
        <div
          className={`grid grid-cols-1 items-start gap-8 lg:gap-10 ${
            sec.imageOnLeft
              ? "lg:grid-cols-[0.84fr_1.16fr]"
              : "lg:grid-cols-[1.16fr_0.84fr]"
          }`}
        >
          <div className={sec.imageOnLeft ? "order-1 lg:order-2" : ""}>
            <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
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
            } flex flex-col gap-4 lg:mt-[clamp(64px,7svh,88px)]`}
          >
            <div
              className={`grid grid-cols-1 gap-3.5 ${
                sec.images.length >= 2 ? "sm:grid-cols-2 lg:grid-cols-1" : ""
              }`}
            >
              {sec.images.map((img) => (
                <div
                  key={img.src}
                  className={`relative w-full overflow-hidden rounded-[20px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)] ${
                    sec.images.length >= 2
                      ? "aspect-[16/9]"
                      : "aspect-[3/2] max-h-[360px]"
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${img.objectPos || "object-center"}`}
                  />
                </div>
              ))}
            </div>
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
                <ul className="mb-0 mt-2.5 list-none space-y-1.5 p-0 text-[13px] leading-[1.55] text-[#4a6583]">
                  {b.points.map((point) => (
                    <li key={point} className="flex items-start gap-1.5">
                      <span className="font-bold text-emerald-600">✓</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const campSections: PriorityProgramSection[] = [
  {
    id: "summer-camp",
    title: "Summer Camp",
    lead: (
      <>
        During long summer breaks, days quickly slip into{" "}
        <strong className="font-semibold text-[#123c6d]">
          mobile screens, low physical movement, and indoor isolation
        </strong>
        —leaving children shy in groups and unsure how to lead or collaborate safely.
        INPHA runs{" "}
        <strong className="font-semibold text-[#123c6d]">
          screen-free, mentor-supervised Summer Camps
        </strong>{" "}
        where kids build{" "}
        <strong className="font-semibold text-[#123c6d]">
          Team Leadership, Team Collaboration, the Power of Group Effort &amp; Real
          Confidence
        </strong>{" "}
        through{" "}
        <strong className="font-semibold text-[#123c6d]">
          Hoop Tunnel Obstacle Courses, Agility Ladder Drills, Chess &amp; Creative Labs
        </strong>
        —while understanding{" "}
        <strong className="font-semibold text-[#123c6d]">
          why safety matters in every activity
        </strong>
        .
      </>
    ),
    listTitle: "What Students Learn — Games, Group Power & Activity Safety",
    points: [
      {
        label: "Hoop Tunnel & Obstacle Course Challenges",
        detail:
          "Guided crawling, hoop-tunnel transitions, and balanced lawn courses building physical agility, focus, and turn-taking.",
      },
      {
        label: "Agility Ladder Drills & Footwork Hopping",
        detail:
          "Speed-ladder hopping and lane relays under trained coaches to sharpen rhythm, reflex speed, and body coordination.",
      },
      {
        label: "Team Leadership & Team Collaboration",
        detail:
          "Rotating team leaders coordinate strategy, cheer teammates across obstacles, and learn how shared collaboration beats solo effort.",
      },
      {
        label: "The Power of Group Unity & Self-Confidence",
        detail:
          "Discovering how a supportive group lifts everyone up—helping even quiet learners step forward boldly in relays, chess, DIY builds, and skits.",
      },
      {
        label: "Understanding Activity Safety & Buddy Care",
        detail:
          "Children learn why warm-ups, lane spacing, hydration, and looking out for teammates prevent injuries during energetic group play.",
      },
    ],
    enquireSlug: "summer-camp",
    enquireLabel: "Enquire for Summer Camp",
    images: [
      {
        src: "/images/camp-hoop-obstacle.jpg",
        alt: "Students crawling through yellow hoop tunnel obstacle course during supervised INPHA Summer Camp",
        objectPos: "object-center",
      },
      {
        src: "/images/camp-agility-ladder.jpg",
        alt: "Students practicing agility ladder footwork drills with camp coaches supervising",
        objectPos: "object-center",
      },
    ],
    imageOnLeft: true,
    bgClass: "border-b border-[#dbe7ef] bg-white",
    benefits: [
      {
        title: "For Students (Leadership & Grit)",
        points: [
          "Practices taking initiative as a fair, encouraging team leader",
          "Experiences the real power of group collaboration and shared wins",
          "Gains visible physical and social confidence without stage or peer fear",
        ],
      },
      {
        title: "For Schools",
        points: [
          "Structured holiday camp turning school grounds into supervised teamwork zones",
          "Trainer-led flow covering obstacle courses, agility ladders, chess & safety drills",
          "Builds stronger student bonding across grades before the new academic term",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Replaces endless vacation screen time with healthy outdoor & group movement",
          "Children collaborate better with siblings, classmates, and neighbors at home",
          "Proudly showcases teamwork, confidence, and safety pledges at camp finale",
        ],
      },
      {
        title: "Group Power + Safety Outcome",
        points: [
          "Understands why warm-ups, safe spacing & hydration protect the whole team",
          "Combines physical agility with calm group decision-making and patience",
          "Learns to celebrate team effort and support friends who fall behind",
        ],
      },
    ],
  },
  {
    id: "winter-camp",
    title: "Winter Camp",
    lead: (
      <>
        Short winter breaks often slip into{" "}
        <strong className="font-semibold text-[#123c6d]">
          late blankets, indoor screen marathons, and pre-exam fatigue
        </strong>
        —leaving students stiff, unmotivated, and hesitant in peer groups when school
        resumes. INPHA&apos;s{" "}
        <strong className="font-semibold text-[#123c6d]">
          3-day to week-long Winter Camps
        </strong>{" "}
        energize cold-weather breaks with brisk outdoor team sports and warm indoor skill
        halls—helping kids learn{" "}
        <strong className="font-semibold text-[#123c6d]">
          Team Leadership, Group Collaboration, Power of Collective Effort &amp; Stage
          Confidence
        </strong>{" "}
        while practicing{" "}
        <strong className="font-semibold text-[#123c6d]">
          proper winter warm-ups and activity safety habits
        </strong>
        .
      </>
    ),
    listTitle: "Main Winter Camp Games, Group Power & Activity Safety",
    points: [
      {
        label: "Group Basketball Passes, Court Relays & Agility Games",
        detail:
          "Synchronized ball pass-and-catch team challenges, cone sprints, and brisk court relays in winter tracksuits that warm muscles and sync group timing.",
      },
      {
        label: "Indoor Chess Hall & Mind-Strategy Battles",
        detail:
          "Calm, structured chess pairings, team puzzle quests, and memory challenges inside warm school halls that build two-step strategic thinking.",
      },
      {
        label: "Team Leadership & Power of Group Collaboration",
        detail:
          "Rotating team leaders organize tug-of-war anchors, relay batons, and mini innovation sprints—showing children how collective teamwork beats solo rushing.",
      },
      {
        label: "Winter Stage Confidence, Extempore & Group Skits",
        detail:
          "Cheerful indoor storytelling circles, rapid 2-minute team talks, and group roleplays lifting pre-exam stress and vocal hesitation.",
      },
      {
        label: "Cold-Weather Warm-Ups & Winter Activity Safety",
        detail:
          "Teaching why winter joint warm-ups, non-slip court shoes, safe spacing, and regular water breaks—even without heavy sweat—protect young bodies during play.",
      },
    ],
    enquireSlug: "winter-camp",
    enquireLabel: "Enquire for Winter Camp",
    images: [
      {
        src: "/images/camp-winter-basketball.jpg",
        alt: "School students in matching red winter tracksuits playing coordinated outdoor basketball throw-and-catch team drills",
        objectPos: "object-[center_30%]",
      },
      {
        src: "/images/camp-chess-indoor.jpg",
        alt: "Students focused on indoor winter hall chess strategy tournament under coach supervision",
        objectPos: "object-[center_25%]",
      },
    ],
    imageOnLeft: false,
    bgClass: "border-b border-[#e7e2d4] bg-[#faf8f2]",
    benefits: [
      {
        title: "For Students (Active & Confident)",
        points: [
          "Beats winter sluggishness through upbeat court games and shared laughs",
          "Steps up as a fair team leader while respecting and lifting teammates",
          "Builds sharp chess concentration alongside expressive speaking confidence",
        ],
      },
      {
        title: "For Schools",
        points: [
          "Compact 3-to-7 day schedule fitting neatly inside winter holiday calendars",
          "Balanced mix of sunny outdoor drills and warm indoor hall skill rounds",
          "Boosts school spirit across primary, middle, and senior grades safely",
        ],
      },
      {
        title: "For Parents at Home",
        points: [
          "Replaces holiday screen bingeing with structured outdoor + indoor growth",
          "Children keep healthy winter routines, posture, and pre-exam positivity",
          "Noticeable team spirit and willingness to share at home with family",
        ],
      },
      {
        title: "Winter Safety + Team Outcome",
        points: [
          "Understands why proper warm-ups prevent muscle stiffness in cool weather",
          "Practices court spacing, footwear checks, and hydration habits naturally",
          "Experiences how group trust turns individual hesitation into bold action",
        ],
      },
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
              { href: "#creative-writing", label: "Creative & Design Labs" },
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
      {prioritySections.map(renderProgramSection)}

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
                href="#creative-writing"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Creative Writing
              </Link>
              <Link
                href="#design-thinking"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Design Thinking
              </Link>
              <Link
                href="#design-intelligence"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Design Intelligence
              </Link>
              <Link
                href="#summer-camp"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Summer Camp
              </Link>
              <Link
                href="#winter-camp"
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Winter Camp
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

      {/* Part 2 - Detailed Full-Width Sections: Creative Writing, Design Thinking & Design Intelligence */}
      {creativeDesignSections.map(renderProgramSection)}

      {/* Part 2 - Detailed Full-Width Sections: Summer Camp & Winter Camp */}
      {campSections.map(renderProgramSection)}

      {/* Part 2 - Section C: NEW School Annual Function, Safe Fun Fair & Activity Bootcamp (Crisp White) */}
      <section
        id="annual-function-carnival"
        className="flex scroll-mt-20 flex-col justify-between border-b border-[#dbe7ef] bg-white px-[clamp(16px,3.5vw,40px)] pb-[clamp(32px,5svh,64px)] pt-[clamp(30px,5svh,60px)] lg:min-h-[calc(100svh-76px)]"
      >
        <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.16fr_0.84fr] lg:gap-10">
            <div>
              <h2 className="mb-4 mt-0 font-serif text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]">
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
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Fun &amp; Activity-with-Safety Stalls:
                      </strong>{" "}
                      Learning-based game booths, safety-awareness challenges, and
                      guided activity zones where fun meets safe habits.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Mini Camp &amp; Youth Bootcamp Zone:
                      </strong>{" "}
                      Energetic team obstacles, quick-thinking games, and interactive
                      camp challenges for primary to senior students.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Music, Stage &amp; DJ Activities:
                      </strong>{" "}
                      Clean, family-friendly DJ music sessions, lively anchoring, and
                      inclusive stage entertainment kids love.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
                    <span className="font-bold text-emerald-500">✓</span>
                    <span>
                      <strong className="font-semibold text-[#123c6d]">
                        Hygienic Food, Juice &amp; Cold Coffee Stalls:
                      </strong>{" "}
                      Curated refreshment counters—fresh fruit juices, cold coffee,
                      healthy food choices, and kid-safe quick snacks served cleanly.
                    </span>
                  </li>
                  <li className="-mx-2.5 flex items-start gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#f7fbff]">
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[clamp(64px,7svh,88px)] lg:grid-cols-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)]">
                <img
                  src="/images/camp-chess-indoor.jpg"
                  alt="Students enjoying organized indoor camp games and group activities at INPHA event"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_12px_28px_rgba(18,60,109,0.08)]">
                <img
                  src="/images/campus-playground-setup.jpg"
                  alt="Open school campus grounds set up for safe student activities and annual celebration"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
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

      {/* FAQs (Warm Ivory) */}
      <section className="border-t border-[#e7e2d4] bg-[#faf8f2] px-[clamp(16px,3.5vw,40px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="mb-6 mt-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
            Frequently asked questions about Student Programs &amp; Campus Fests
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
        badgeLabel="STUDENT & CAMPUS PROGRAMS"
        heading="Plan Student Skill Labs, Workshops, Camps or School Fest With INPHA"
        subheading="Tell us whether you are enquiring for a school, college, or individual child—and which program or annual function setup fits best."
        defaultService="public-speaking"
      />
    </>
  );
}
