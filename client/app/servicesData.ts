export type ServiceLineId = "school-student" | "tech-creative";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  line: ServiceLineId;
  lineLabel: string;
  parentHubHref: string;
  parentHubLabel: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroIntro: string;
  audienceTitle: string;
  audienceDescription: string;
  audiencePoints: string[];
  deliverables: ServiceDeliverable[];
  process: ServiceStep[];
  faqs: ServiceFaq[];
}

export interface ServiceLine {
  id: ServiceLineId;
  title: string;
  subtitle: string;
  hubHref: string;
}

export const serviceLines: Record<ServiceLineId, ServiceLine> = {
  "school-student": {
    id: "school-student",
    title: "School & Student",
    subtitle: "Comprehensive institutional & youth growth",
    hubHref: "/school",
  },
  "tech-creative": {
    id: "tech-creative",
    title: "Tech & Creative",
    subtitle: "Modern digital and brand infrastructure",
    hubHref: "/tech",
  },
};

export const servicesCatalog: ServiceItem[] = [
  // School & Student (01 - 06)
  {
    number: "01",
    slug: "school-policy-development",
    title: "School Policy Development",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/school",
    parentHubLabel: "School Care",
    shortDescription:
      "Clear, practical school policies covering academics, student wellbeing, safeguarding, operations and staff guidelines.",
    seoTitle: "School Policy Development Services for Schools",
    seoDescription:
      "INPHA helps schools draft, structure and update practical school policies for student wellbeing, classroom standards, safety and daily operations.",
    heroHeadline: "Practical school policy development built for real classrooms.",
    heroIntro:
      "We help school leadership teams create clear, workable policy frameworks that guide staff, reassure parents and support safe, consistent learning environments.",
    audienceTitle: "Clear governance for growing and established schools",
    audienceDescription:
      "Well-structured school policies remove ambiguity for teachers, administrators and families. We work with principals, trustees and academic coordinators to turn expectations into plain-language documents teams can actually follow.",
    audiencePoints: [
      "New schools setting up foundational handbooks and operating standards",
      "Established institutions updating academic, safety or behaviour guidelines",
      "Leadership teams aligning staff, student and parent communication",
    ],
    deliverables: [
      {
        title: "Academic & Classroom Policies",
        description:
          "Structured guidelines for assessment, homework, attendance, inclusion and classroom conduct.",
      },
      {
        title: "Student Wellbeing & Safeguarding",
        description:
          "Clear protocols for child safety, anti-bullying, pastoral care and escalation pathways.",
      },
      {
        title: "Staff & Operations Handbooks",
        description:
          "Practical role expectations, communication norms and day-to-day school workflow documentation.",
      },
      {
        title: "Parent & Student Code Guides",
        description:
          "Accessible summaries that help families understand school standards and shared responsibilities.",
      },
    ],
    process: [
      {
        title: "Audit & Discovery",
        description:
          "Review your current school documents, leadership priorities and daily operational gaps.",
      },
      {
        title: "Drafting & Alignment",
        description:
          "Write clear, structured policy sections tailored to your school culture and grade levels.",
      },
      {
        title: "Rollout Support",
        description:
          "Deliver ready-to-share handbooks and orient leadership or faculty on applying them consistently.",
      },
    ],
    faqs: [
      {
        question: "What types of school policies can INPHA help develop?",
        answer:
          "We assist with academic policies, student conduct and wellbeing guidelines, safeguarding frameworks, staff handbooks and parent communication policies tailored to your school.",
      },
      {
        question: "Can you review and update our existing school handbook?",
        answer:
          "Yes. We can audit existing policy documents, simplify unclear sections, fill missing operational areas and organize everything into an easy-to-reference format.",
      },
      {
        question: "Do you work with schools remotely or on-site?",
        answer:
          "School policy development can be delivered online through collaborative leadership reviews or paired with on-site school consultations depending on your needs.",
      },
    ],
  },
  {
    number: "02",
    slug: "teacher-training",
    title: "Teacher Training",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/school",
    parentHubLabel: "School Care",
    shortDescription:
      "Interactive teacher training workshops focused on pedagogy, classroom engagement, student-centred teaching and communication.",
    seoTitle: "Teacher Training Workshops & Faculty Development for Schools",
    seoDescription:
      "Practical teacher training programs and faculty workshops by INPHA to strengthen classroom engagement, lesson delivery and student support.",
    heroHeadline: "Teacher training that translates directly into classroom confidence.",
    heroIntro:
      "INPHA designs focused, participatory teacher training workshops that equip educators with practical classroom strategies, communication habits and activity-based teaching tools.",
    audienceTitle: "Supporting educators at every stage of their teaching journey",
    audienceDescription:
      "Instead of generic lectures, our faculty development sessions focus on real classroom situations—helping teachers manage diverse learners, encourage curiosity and build calmer, more engaging lessons.",
    audiencePoints: [
      "Pre-academic-year faculty orientation and refresher programs",
      "Topic-specific workshops on engagement, communication and active learning",
      "Ongoing mentoring modules available both on-site and online",
    ],
    deliverables: [
      {
        title: "Classroom Engagement Strategies",
        description:
          "Practical techniques to keep students attentive, participating and thinking critically.",
      },
      {
        title: "Activity-Based Lesson Planning",
        description:
          "Frameworks that help teachers turn textbook concepts into hands-on classroom experiences.",
      },
      {
        title: "Student Communication & Empathy",
        description:
          "Approaches for positive classroom management, constructive feedback and parent-teacher conversations.",
      },
      {
        title: "Session Toolkits & Guides",
        description:
          "Take-home checklists, reflection prompts and classroom templates teachers can apply immediately.",
      },
    ],
    process: [
      {
        title: "Understand Faculty Needs",
        description:
          "Discuss grade levels, school goals and specific classroom challenges with your leadership team.",
      },
      {
        title: "Design Interactive Modules",
        description:
          "Structure hands-on workshops using demonstrations, group exercises and real classroom scenarios.",
      },
      {
        title: "Deliver & Follow Up",
        description:
          "Facilitate on-campus or live online sessions and share practical reference material for teachers.",
      },
    ],
    faqs: [
      {
        question: "Are INPHA teacher training workshops customizable for our school?",
        answer:
          "Yes. Every training module is tailored to your teachers' grade levels, school priorities and preferred focus areas such as classroom management or interactive pedagogy.",
      },
      {
        question: "Can teacher training be conducted online as well as on-site?",
        answer:
          "Yes. We run interactive in-person workshops at school campuses as well as live online training sessions for individual schools or educator groups.",
      },
      {
        question: "How long does a typical teacher training program run?",
        answer:
          "Programs range from half-day focused workshops to multi-session orientation series before or during the academic term.",
      },
    ],
  },
  {
    number: "03",
    slug: "campus-environment-setup",
    title: "School Campus & Environment Setup",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/school",
    parentHubLabel: "School Care",
    shortDescription:
      "Thoughtful planning and setup of child-friendly classrooms, activity corners, visual learning spaces and campus environments.",
    seoTitle: "School Campus & Learning Environment Setup Services",
    seoDescription:
      "Design welcoming, organized and child-friendly learning spaces with INPHA's school campus and classroom environment setup support.",
    heroHeadline: "Learning spaces shaped around comfort, curiosity and clarity.",
    heroIntro:
      "A school's physical environment shapes how children feel and learn every day. We help schools plan and organize classrooms, activity zones and visual spaces that feel welcoming and purposeful.",
    audienceTitle: "Spaces designed for how children actually learn and move",
    audienceDescription:
      "From early-years classrooms to reading corners and shared corridors, we partner with schools to organize functional layouts, age-appropriate zones and purposeful visual displays.",
    audiencePoints: [
      "New campuses preparing classrooms and activity areas before launch",
      "Existing schools refreshing learning corners, libraries or common spaces",
      "Early-childhood and primary wings needing structured, inviting environments",
    ],
    deliverables: [
      {
        title: "Classroom & Zone Planning",
        description:
          "Practical spatial layouts for seating, movement, group work and quiet reading corners.",
      },
      {
        title: "Activity & Learning Corners",
        description:
          "Structured concepts for hands-on discovery zones, creative stations and display areas.",
      },
      {
        title: "Campus Visual & Signage Systems",
        description:
          "Cohesive wall graphics, wayfinding cues and educational displays that reinforce school culture.",
      },
      {
        title: "Environment Readiness Checklists",
        description:
          "Guidance on safety, accessibility, storage organization and age-appropriate furnishings.",
      },
    ],
    process: [
      {
        title: "Space Assessment",
        description:
          "Review campus rooms, floor plans, student age groups and daily movement flow.",
      },
      {
        title: "Environment Blueprint",
        description:
          "Propose zone layouts, display themes and practical setup recommendations.",
      },
      {
        title: "Guided Setup",
        description:
          "Support implementation with your campus team so every room is ready for students.",
      },
    ],
    faqs: [
      {
        question: "What does School Campus & Environment Setup include?",
        answer:
          "It covers classroom layout guidance, activity and reading corner planning, educational wall visuals and signage, and practical organization aligned with student age groups.",
      },
      {
        question: "Can we upgrade a few classrooms without redoing the whole campus?",
        answer:
          "Yes. Schools often start with early-years classrooms, a library corner or a single wing before scaling across the campus.",
      },
      {
        question: "Does INPHA coordinate visual design for campus walls and boards?",
        answer:
          "Yes. Because INPHA combines education and creative design teams, we can also design cohesive campus posters, signage and visual learning boards.",
      },
    ],
  },
  {
    number: "04",
    slug: "summer-camp",
    title: "Summer Camp",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Screen-free summer camps combining hoop obstacle courses, agility ladder drills, team leadership, chess, DIY creative labs and activity safety.",
    seoTitle: "Summer Camp Programs With Activity Safety & Leadership for Kids & Schools",
    seoDescription:
      "Explore INPHA Summer Camp for children and schools—hoop obstacle courses, agility ladder drills, team leadership, group collaboration, chess and activity safety.",
    heroHeadline: "Summer camps where curiosity, creativity and confidence grow.",
    heroIntro:
      "INPHA Summer Camps give students a joyful, structured break from screens and rote routines through hands-on activities, collaborative projects and creative expression.",
    audienceTitle: "Meaningful holiday learning for children and host schools",
    audienceDescription:
      "Designed for varied age groups, our summer camps balance playful energy with purposeful skill-building—helping students make friends, try new ideas and speak with confidence.",
    audiencePoints: [
      "Parents looking for safe, engaging holiday programs for children",
      "Schools hosting structured on-campus summer camps for their community",
      "Young learners exploring art, storytelling, teamwork and problem-solving",
    ],
    deliverables: [
      {
        title: "Creative & Maker Activities",
        description:
          "Hands-on craft, design thinking and build-it-yourself projects adapted to each age band.",
      },
      {
        title: "Communication & Expression",
        description:
          "Storytelling, group discussions and stage-confidence activities in a supportive setting.",
      },
      {
        title: "Team Challenges & Games",
        description:
          "Collaborative indoor and outdoor tasks that build cooperation, empathy and leadership.",
      },
      {
        title: "Showcase & Parent Wrap-Up",
        description:
          "End-of-camp presentations or project showcases where children share what they created.",
      },
    ],
    process: [
      {
        title: "Age-Group & Theme Setup",
        description:
          "Tailor camp tracks, daily schedules and activity difficulty for participating age groups.",
      },
      {
        title: "Facilitated Daily Sessions",
        description:
          "Run energetic, well-paced sessions led by trained facilitators with clear safety routines.",
      },
      {
        title: "Reflection & Showcase",
        description:
          "Celebrate student participation and share highlights with parents and host schools.",
      },
    ],
    faqs: [
      {
        question: "Who can join INPHA Summer Camp programs?",
        answer:
          "Our summer camps are structured by age group for school-aged children and can be hosted directly with partner schools or opened to local student batches.",
      },
      {
        question: "Can a school invite INPHA to run a summer camp on its campus?",
        answer:
          "Yes. We partner with schools to plan, structure and facilitate complete on-campus summer camp programs tailored to their student community.",
      },
      {
        question: "What kind of activities are included in the summer camp?",
        answer:
          "Activities combine supervised Hoop Tunnel obstacle courses, Agility Ladder footwork drills, team leadership & group collaboration challenges, indoor chess, DIY maker crafts, storytelling skits, and practical safety habits rather than passive screen time.",
      },
    ],
  },
  {
    number: "05",
    slug: "winter-camp",
    title: "Winter Camp",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Focused 3-to-7 day winter camps blending basketball court relays, indoor chess tournaments, team leadership, stage skits and winter warm-up safety.",
    seoTitle: "Winter Camp Programs, Sports & Chess Workshops for Students",
    seoDescription:
      "INPHA Winter Camp offers 3-to-7 day school & holiday batches with outdoor basketball drills, indoor chess halls, team leadership, confidence skits and winter safety.",
    heroHeadline: "Winter camps built for hands-on discovery and active learning.",
    heroIntro:
      "Our Winter Camp programs turn winter breaks into inspiring multi-day learning experiences where students explore creative thinking, teamwork and practical skills together.",
    audienceTitle: "Short, energizing holiday programs with lasting takeaways",
    audienceDescription:
      "Winter breaks are ideal for focused experiential modules. INPHA designs cozy, high-engagement indoor and campus activities that keep students curious, active and connected.",
    audiencePoints: [
      "Students seeking productive, creative activities during winter holidays",
      "Schools wanting short multi-day camp modules for their students",
      "Young learners building confidence in communication and group problem-solving",
    ],
    deliverables: [
      {
        title: "Thematic Learning Labs",
        description:
          "Focused mini-projects across creativity, critical thinking, media literacy and expression.",
      },
      {
        title: "Confidence & Collaboration Games",
        description:
          "Structured group activities that encourage every student to participate and lead.",
      },
      {
        title: "Guided Reflection Exercises",
        description:
          "Thoughtful prompts that help children articulate ideas and learn from peers.",
      },
      {
        title: "School-Ready Camp Scheduling",
        description:
          "Flexible 3-day, 5-day or week-long formats designed around winter break calendars.",
      },
    ],
    process: [
      {
        title: "Format & Calendar Planning",
        description:
          "Match camp duration, batch sizes and activity themes to your winter schedule.",
      },
      {
        title: "Interactive Delivery",
        description:
          "Facilitate engaging sessions where students learn by making, asking and collaborating.",
      },
      {
        title: "Wrap-Up & Takeaways",
        description:
          "Conclude with student showcases and practical feedback for families or schools.",
      },
    ],
    faqs: [
      {
        question: "How is INPHA Winter Camp different from Summer Camp?",
        answer:
          "Winter Camp is designed for shorter winter break schedules with compact thematic labs, indoor collaborative challenges and focused skill-building modules.",
      },
      {
        question: "Can schools book INPHA Winter Camp for specific grades?",
        answer:
          "Yes. Schools can customize Winter Camp tracks for primary, middle or senior student groups.",
      },
      {
        question: "Are materials and session plans handled by INPHA?",
        answer:
          "Yes. We provide the structured session plan, facilitator guidance and activity list so hosting the camp is simple for schools and smooth for parents.",
      },
    ],
  },
  {
    number: "06",
    slug: "specialized-workshops",
    title: "Specialized Workshops & Awareness Sessions",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Targeted workshops and awareness sessions for students, parents and educators on life skills, digital safety, wellbeing and career readiness.",
    seoTitle: "Specialized School Workshops & Student Awareness Sessions",
    seoDescription:
      "Book specialized workshops and awareness sessions with INPHA for students, teachers and parents on life skills, digital safety and student wellbeing.",
    heroHeadline: "Focused workshops that spark awareness and practical habits.",
    heroIntro:
      "INPHA conducts specialized workshops and awareness sessions for students, parents and school staff—addressing essential topics in clear, relatable and age-appropriate ways.",
    audienceTitle: "Timely conversations for students, educators and parents",
    audienceDescription:
      "Some topics need dedicated space outside regular textbooks. Our facilitators lead thoughtful, interactive sessions that encourage questions, reflection and healthier everyday habits.",
    audiencePoints: [
      "Student workshops on digital wellbeing, communication, study habits and teamwork",
      "Awareness sessions on safety, emotional literacy and responsible technology use",
      "Parent and educator orientations building shared understanding at home and school",
    ],
    deliverables: [
      {
        title: "Age-Appropriate Student Sessions",
        description:
          "Interactive modules tailored separately for primary, middle and senior school learners.",
      },
      {
        title: "Digital Responsibility & Safety",
        description:
          "Practical awareness around screen habits, online conduct and thoughtful technology use.",
      },
      {
        title: "Life Skills & Wellbeing Workshops",
        description:
          "Sessions covering communication, empathy, time management and peer collaboration.",
      },
      {
        title: "Parent & Teacher Briefings",
        description:
          "Optional companion sessions so adults can reinforce key habits after the workshop.",
      },
    ],
    process: [
      {
        title: "Topic & Audience Alignment",
        description:
          "Select priority themes and tailor examples to your school's age groups and context.",
      },
      {
        title: "Interactive Workshop Delivery",
        description:
          "Engage participants through stories, scenarios, Q&A and small-group activities.",
      },
      {
        title: "Key Takeaways Summary",
        description:
          "Provide concise follow-up points for teachers or parents to continue the conversation.",
      },
    ],
    faqs: [
      {
        question: "What topics do INPHA specialized workshops cover?",
        answer:
          "Workshops cover student life skills, communication, digital safety and responsible tech habits, emotional wellbeing, study focus and parent-school alignment.",
      },
      {
        question: "Can we schedule a single awareness session or a term-long series?",
        answer:
          "Both options are available. Schools frequently start with a single focused session and expand into a term calendar across grades.",
      },
      {
        question: "Are workshops available online as well as in person?",
        answer:
          "Yes. INPHA conducts interactive workshops both on-campus and live online for schools and student groups.",
      },
    ],
  },

  // Tech & Creative (01 - 06)
  {
    number: "01",
    slug: "app-development",
    title: "App Development",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/appweb",
    parentHubLabel: "App & Web",
    shortDescription:
      "Custom mobile and web application development built around usability, clean architecture and measurable business or school needs.",
    seoTitle: "Custom App Development Services for Businesses & Schools",
    seoDescription:
      "Build reliable mobile apps, student portals and custom web applications with INPHA's end-to-end app development team.",
    heroHeadline: "App development built around real users and daily workflows.",
    heroIntro:
      "INPHA plans, designs and develops custom mobile and web applications for growing businesses, schools and organizations—focused on clarity, reliability and smooth user experiences.",
    audienceTitle: "Purposeful applications from MVP to full rollout",
    audienceDescription:
      "Whether you are launching a new digital product, building a school communication portal or streamlining internal operations, we keep engineering practical and aligned with your goals.",
    audiencePoints: [
      "Businesses building customer-facing mobile apps or operational tools",
      "Schools and education brands launching learning portals or parent apps",
      "Founders turning validated product ideas into dependable digital apps",
    ],
    deliverables: [
      {
        title: "Product Scope & UX Flows",
        description:
          "Clear user journeys, feature prioritization and wireframes before code begins.",
      },
      {
        title: "Mobile & Web Applications",
        description:
          "Responsive, maintainable applications built for smooth everyday performance.",
      },
      {
        title: "Dashboards & Admin Portals",
        description:
          "Clean management interfaces so your team can update data, users and content easily.",
      },
      {
        title: "Testing & Launch Support",
        description:
          "Thorough QA, deployment assistance and post-launch iteration planning.",
      },
    ],
    process: [
      {
        title: "Define & Architect",
        description:
          "Clarify core users, required features, integrations and milestone timelines.",
      },
      {
        title: "Design & Develop",
        description:
          "Craft intuitive interfaces and build clean, scalable application code in iterative sprints.",
      },
      {
        title: "Test & Launch",
        description:
          "Verify reliability across devices and support your team through launch and updates.",
      },
    ],
    faqs: [
      {
        question: "What kind of apps does INPHA develop?",
        answer:
          "We build custom web applications, mobile apps, business workflow tools, customer portals and educational or school platforms tailored to your requirements.",
      },
      {
        question: "Do you help with UI/UX design as well as app coding?",
        answer:
          "Yes. Our team handles user flow planning, interface design, front-end and back-end development, and launch preparation under one roof.",
      },
      {
        question: "How do I start an app development project with INPHA?",
        answer:
          "Send us an enquiry with your goal or rough idea. We will schedule a discovery call to clarify scope, features and next steps.",
      },
    ],
  },
  {
    number: "02",
    slug: "web-development",
    title: "Web Development",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/appweb",
    parentHubLabel: "App & Web",
    shortDescription:
      "Fast, responsive, SEO-ready websites designed and engineered to turn visitors into enquiries for businesses and schools.",
    seoTitle: "Web Development & Responsive Website Design Services",
    seoDescription:
      "INPHA builds fast, mobile-friendly, SEO-structured websites for businesses, schools and organizations that want a clear, trustworthy online presence.",
    heroHeadline: "Web development engineered for clarity, speed and search visibility.",
    heroIntro:
      "Your website is often the first place customers or parents meet your organization. We build modern, responsive websites that load quickly, communicate clearly and support search visibility.",
    audienceTitle: "Websites that look sharp and work effortlessly on every screen",
    audienceDescription:
      "From high-converting service websites and school portals to custom landing pages, we combine clean design with solid technical SEO foundations.",
    audiencePoints: [
      "Businesses needing a credible, mobile-responsive service website",
      "Schools showcasing admissions, programs, campus life and enquiries",
      "Organizations upgrading outdated sites for speed and search performance",
    ],
    deliverables: [
      {
        title: "Responsive Custom Websites",
        description:
          "Layouts tailored for desktop, tablet and mobile screens without bloated templates.",
      },
      {
        title: "SEO-Ready Architecture",
        description:
          "Clean semantic headings, structured metadata, sitemaps and fast page rendering.",
      },
      {
        title: "Enquiry & Lead Flows",
        description:
          "Clear calls-to-action and contact forms designed to make reaching you effortless.",
      },
      {
        title: "CMS & Maintainable Code",
        description:
          "Clean codebases and content structures that stay easy to update as you grow.",
      },
    ],
    process: [
      {
        title: "Structure & Content Mapping",
        description:
          "Organize pages, navigation and search-friendly messaging around what visitors need.",
      },
      {
        title: "Visual Design & Build",
        description:
          "Develop fast, accessible pages with consistent typography, branding and responsiveness.",
      },
      {
        title: "QA & Search Readiness",
        description:
          "Check mobile layout, metadata, canonicals, sitemaps and launch checklist items.",
      },
    ],
    faqs: [
      {
        question: "Are websites built by INPHA mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every website is built responsive by default with clean HTML semantics, proper page titles and descriptions, sitemaps and structured data.",
      },
      {
        question: "Can INPHA redesign an existing slow or outdated website?",
        answer:
          "Yes. We can rebuild existing sites with modern layout, clearer messaging and improved navigation while preserving important URLs.",
      },
      {
        question: "Do you build websites for schools as well as businesses?",
        answer:
          "Yes. We build websites for both commercial businesses and educational institutions such as schools and training academies.",
      },
    ],
  },
  {
    number: "03",
    slug: "video-editing",
    title: "Video Editing",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/creative",
    parentHubLabel: "Creative Studio",
    shortDescription:
      "Crisp promotional videos, event highlights, social reels and educational video editing that keep viewers watching.",
    seoTitle: "Professional Video Editing Services for Brands & Schools",
    seoDescription:
      "INPHA offers promotional video editing, event highlight reels, Instagram reels and educational video production support for brands and schools.",
    heroHeadline: "Video editing that gives every story pace, polish and purpose.",
    heroIntro:
      "From short-form social reels to school event highlights and brand explainers, INPHA edits raw footage into engaging, clean visual stories ready for every platform.",
    audienceTitle: "Clear visual storytelling for campaigns, events and social channels",
    audienceDescription:
      "Good editing shapes attention. We handle pacing, color balance, motion titles, captions and sound polish so your videos feel cohesive and professional.",
    audiencePoints: [
      "Businesses creating product promos, founder stories and social reels",
      "Schools documenting annual days, camps, admissions tours and parent messages",
      "Creators and teams needing consistent short-form and long-form edits",
    ],
    deliverables: [
      {
        title: "Reels & Short-Form Edits",
        description:
          "Vertical videos formatted for Instagram Reels, YouTube Shorts and social campaigns with clean captions.",
      },
      {
        title: "Promotional & Brand Videos",
        description:
          "Structured storytelling with motion graphics, brand titles and crisp audio mixing.",
      },
      {
        title: "Event & Campus Highlights",
        description:
          "Memorable recap edits for school events, workshops, summer camps and launches.",
      },
      {
        title: "Multi-Format Exports",
        description:
          "Aspect ratios prepared cleanly for widescreen YouTube, square feeds and vertical mobile viewing.",
      },
    ],
    process: [
      {
        title: "Brief & Footage Review",
        description:
          "Understand your goal, platform format, preferred tone and raw clips.",
      },
      {
        title: "Story Cut & Motion Polish",
        description:
          "Assemble the narrative, add brand titles, subtitles, sound and color adjustments.",
      },
      {
        title: "Review & Final Delivery",
        description:
          "Refine based on your feedback and export ready-to-publish video files.",
      },
    ],
    faqs: [
      {
        question: "What types of videos does INPHA edit?",
        answer:
          "We edit promotional brand videos, Instagram Reels and YouTube Shorts, school event highlights, testimonial clips and educational or workshop videos.",
      },
      {
        question: "Do you add subtitles, titles and brand graphics to videos?",
        answer:
          "Yes. Clean on-screen typography, subtitles, lower thirds and brand-matched color styling are part of our editing workflow.",
      },
      {
        question: "Can we send raw mobile or camera footage remotely?",
        answer:
          "Yes. You can share footage via cloud storage links, and we deliver final edited files ready for upload.",
      },
    ],
  },
  {
    number: "04",
    slug: "graphic-design",
    title: "Graphic Design",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/creative",
    parentHubLabel: "Creative Studio",
    shortDescription:
      "Cohesive graphic design for posters, brochures, admissions kits, pitch decks, print collateral and digital creatives.",
    seoTitle: "Graphic Design Services for Businesses & Educational Brands",
    seoDescription:
      "Custom graphic design by INPHA—brochures, posters, event creatives, presentations and marketing collateral tailored to your brand.",
    heroHeadline: "Graphic design that makes every message clear at first glance.",
    heroIntro:
      "INPHA creates clean, purposeful graphic design across print and digital formats—helping schools and businesses present information with visual consistency and trust.",
    audienceTitle: "Design collateral that looks unified everywhere you share it",
    audienceDescription:
      "Whether you are launching a campaign, printing a school prospectus or preparing event banners, thoughtful layout and typography help your audience understand and remember you.",
    audiencePoints: [
      "Businesses needing brochures, flyers, banners, pitch decks and ad creatives",
      "Schools preparing admissions booklets, event posters, certificates and signage",
      "Teams wanting consistent visual quality across print and online materials",
    ],
    deliverables: [
      {
        title: "Print & Event Collateral",
        description:
          "Brochures, admissions prospectuses, standees, posters, flyers and invitation cards.",
      },
      {
        title: "Digital & Campaign Graphics",
        description:
          "Web banners, announcement graphics, ad creatives and newsletter visuals.",
      },
      {
        title: "Presentations & Reports",
        description:
          "Clean slide decks, school profiles and company capability documents.",
      },
      {
        title: "Print-Ready & Digital Files",
        description:
          "Properly sized exports prepared for commercial printing and sharp screen sharing.",
      },
    ],
    process: [
      {
        title: "Content & Audience Brief",
        description:
          "Gather copy, dimensions, print or digital specs and brand references.",
      },
      {
        title: "Layout & Visual Direction",
        description:
          "Design balanced typography, hierarchy and imagery around your message.",
      },
      {
        title: "Refinement & Export",
        description:
          "Polish details and deliver print-ready PDFs alongside web-optimized formats.",
      },
    ],
    faqs: [
      {
        question: "What graphic design materials does INPHA create?",
        answer:
          "We design brochures, flyers, posters, school admissions kits, event standees, presentation decks, certificates and digital marketing graphics.",
      },
      {
        question: "Can you match designs to our existing logo and brand colours?",
        answer:
          "Yes. We work strictly within your brand guidelines or help establish a clean colour and typography system if you are starting fresh.",
      },
      {
        question: "Do you provide print-ready files?",
        answer:
          "Yes. Every print project includes high-resolution, print-ready exports with proper margins and bleed, plus digital sharing versions.",
      },
    ],
  },
  {
    number: "05",
    slug: "logo-design",
    title: "Logo Design",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/creative",
    parentHubLabel: "Creative Studio",
    shortDescription:
      "Distinctive, memorable logo design and foundational brand identity systems built to scale from mobile icons to campus signage.",
    seoTitle: "Logo Design & Brand Identity Services",
    seoDescription:
      "Get a timeless, versatile logo and visual identity system designed by INPHA for new ventures, growing businesses and schools.",
    heroHeadline: "Logo design crafted for recognition, simplicity and longevity.",
    heroIntro:
      "A strong logo does more than look good—it works cleanly on a tiny app icon, a letterhead and a large signboard. INPHA designs considered logos and practical brand foundations.",
    audienceTitle: "Visual identities built to grow with your organization",
    audienceDescription:
      "We focus on clarity, balance and versatility rather than short-lived trends, giving new ventures and established organizations a mark they can use proudly everywhere.",
    audiencePoints: [
      "Startups and businesses launching a fresh brand identity",
      "Schools, academies and initiatives refreshing an outdated emblem",
      "Organizations needing a complete logo kit with colour and font guidance",
    ],
    deliverables: [
      {
        title: "Custom Logo Concepts",
        description:
          "Original emblem, wordmark or monogram directions rooted in your brand character.",
      },
      {
        title: "Responsive Logo Variations",
        description:
          "Primary horizontal, stacked and icon-only marks for social profiles, favicons and print.",
      },
      {
        title: "Colour & Typography System",
        description:
          "Coordinated palette codes and font pairings so every touchpoint stays consistent.",
      },
      {
        title: "Complete Vector Source Files",
        description:
          "Scalable SVG, EPS/PDF and transparent PNG files for web, merchandise and large-format printing.",
      },
    ],
    process: [
      {
        title: "Brand Discovery",
        description:
          "Understand your audience, values, industry context and where the logo will live.",
      },
      {
        title: "Concept Exploration",
        description:
          "Present distinct logo directions with real-world usage previews.",
      },
      {
        title: "Finalization & Brand Kit",
        description:
          "Refine the selected mark and package all vector, web and print-ready logo assets.",
      },
    ],
    faqs: [
      {
        question: "What file formats do I receive with INPHA Logo Design?",
        answer:
          "You receive scalable vector formats (SVG, PDF/EPS) along with high-resolution PNG files in full colour, dark, light and icon-only variations.",
      },
      {
        question: "Do you also help with brand colours and typography?",
        answer:
          "Yes. Every logo project can include a practical mini brand guide covering colour codes, font pairings and logo spacing rules.",
      },
      {
        question: "Can INPHA refresh an existing logo without losing recognition?",
        answer:
          "Yes. We regularly modernize existing school crests and business logos to improve legibility and digital usability while keeping familiar character.",
      },
    ],
  },
  {
    number: "06",
    slug: "social-media-management",
    title: "Social Media Template Design & Campaign Management",
    line: "tech-creative",
    lineLabel: "Tech & Creative",
    parentHubHref: "/social",
    parentHubLabel: "Social Media",
    shortDescription:
      "Reusable social media template systems, content calendars, campaign creatives and ongoing social page management for brands and schools.",
    seoTitle: "Social Media Template Design & Campaign Management Services",
    seoDescription:
      "Grow consistently online with INPHA's social media template design, content planning, page management and campaign management for schools and businesses.",
    heroHeadline: "Consistent social media templates and purposeful campaign management.",
    heroIntro:
      "Staying visible online takes both cohesive visual templates and steady execution. INPHA builds reusable social media template systems and manages campaigns for businesses and schools.",
    audienceTitle: "Organized social presence without daily design guesswork",
    audienceDescription:
      "Whether your internal team needs polished templates to post faster or you want INPHA to plan, design and run campaigns end to end, we build a system around your audience.",
    audiencePoints: [
      "Businesses building steady brand awareness and enquiry-driven campaigns",
      "Schools promoting admissions, student achievements, events and workshops",
      "Teams wanting editable, on-brand templates for Instagram, LinkedIn and Facebook",
    ],
    deliverables: [
      {
        title: "Custom Social Media Templates",
        description:
          "Branded carousel, announcement, quote, event and reel-cover templates built for quick reuse.",
      },
      {
        title: "Content Calendar & Planning",
        description:
          "Structured monthly themes, captions and posting rhythms aligned with launches or academic terms.",
      },
      {
        title: "Campaign Design & Execution",
        description:
          "Coordinated creatives and messaging for admissions drives, product launches and seasonal offers.",
      },
      {
        title: "Multi-Platform Formatting",
        description:
          "Content tailored for Instagram, Facebook, LinkedIn and YouTube community channels.",
      },
    ],
    process: [
      {
        title: "Channel & Goal Audit",
        description:
          "Review your current social presence, audience goals and visual identity.",
      },
      {
        title: "Template System & Calendar",
        description:
          "Design your core template kit and map out campaign posts, reels and captions.",
      },
      {
        title: "Publish, Monitor & Refine",
        description:
          "Launch campaigns consistently and adjust creative formats based on audience response.",
      },
    ],
    faqs: [
      {
        question: "Can we get only social media templates for our own team to use?",
        answer:
          "Yes. We can design a custom, reusable template pack tailored to your brand colours and post types, or combine it with ongoing campaign management.",
      },
      {
        question: "Do you run social media campaigns specifically for schools?",
        answer:
          "Yes. We help schools highlight classroom culture, workshops, camps, events and admissions campaigns thoughtfully and consistently.",
      },
      {
        question: "Which platforms does INPHA support?",
        answer:
          "We create templates and manage campaigns for Instagram, Facebook, LinkedIn and YouTube based on where your audience is active.",
      },
    ],
  },
];

export const studentSkillServices: ServiceItem[] = [
  {
    number: "07",
    slug: "public-speaking",
    title: "Public Speaking",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Confidence-building public speaking, voice modulation, stage presence and structured presentation programs for students and schools.",
    seoTitle: "Public Speaking Classes & Workshops for Students",
    seoDescription:
      "INPHA Public Speaking programs help students overcome stage fear, organize ideas clearly and speak with confidence—available B2B for schools and B2C for individual learners.",
    heroHeadline: "Helping young learners speak clearly and stand with confidence.",
    heroIntro:
      "Our Public Speaking modules give students practical stage practice, storytelling structure and voice clarity in an encouraging environment.",
    audienceTitle: "Confident communication for classrooms, stages and everyday life",
    audienceDescription:
      "Delivered both as school-wide skill labs (B2B) and direct small-batch student programs (B2C), our sessions turn shy hesitation into poised expression.",
    audiencePoints: [
      "Students building confidence for assemblies, competitions and interviews",
      "Schools integrating structured communication labs into weekly timetables",
      "Parents seeking practical, interactive speaking practice for children",
    ],
    deliverables: [
      {
        title: "Stage Presence & Body Language",
        description:
          "Posture, eye contact, breathing and natural gesture exercises.",
      },
      {
        title: "Speech Structuring",
        description:
          "Simple openings, clear middle points and memorable closings.",
      },
      {
        title: "Impromptu Speaking Drills",
        description:
          "Quick thinking games that reduce hesitation on the spot.",
      },
      {
        title: "Showcase Presentations",
        description:
          "Supportive mini-talks with constructive facilitator feedback.",
      },
    ],
    process: [
      {
        title: "Comfort & Baseline",
        description:
          "Create a low-pressure group space where every learner feels heard.",
      },
      {
        title: "Guided Practice",
        description:
          "Build fluency through short speeches, storytelling and peer activities.",
      },
      {
        title: "Stage Showcase",
        description:
          "Deliver a polished talk with personal feedback for continued growth.",
      },
    ],
    faqs: [
      {
        question: "Are Public Speaking sessions available for both schools (B2B) and individual students (B2C)?",
        answer:
          "Yes. Schools can host INPHA Public Speaking modules for entire grades, and parents can enrol children directly in our student cohorts.",
      },
    ],
  },
  {
    number: "08",
    slug: "creative-writing",
    title: "Creative Writing",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Imaginative storytelling, expressive vocabulary, journal craft and structured narrative workshops for young writers.",
    seoTitle: "Creative Writing Workshops & Programs for Students",
    seoDescription:
      "Build imagination, clarity and joyful writing habits with INPHA Creative Writing programs for schools (B2B) and students (B2C).",
    heroHeadline: "Turning raw imagination into expressive, structured stories.",
    heroIntro:
      "Our Creative Writing programs help students move past blank-page anxiety through prompts, character building, dialogue and vivid description.",
    audienceTitle: "Writing that feels expressive rather than mechanical",
    audienceDescription:
      "Designed for both school enrichment programs and direct student batches, we nurture original voice alongside clear sentence craft.",
    audiencePoints: [
      "Students exploring short stories, essays, poetry and reflective writing",
      "Schools strengthening language fluency beyond rote textbook answers",
      "Learners building clearer thought organization through writing",
    ],
    deliverables: [
      {
        title: "Story & Character Building",
        description:
          "Techniques for inventing settings, characters and engaging plots.",
      },
      {
        title: "Expressive Vocabulary Labs",
        description:
          "Word choice exercises that make descriptions vivid and natural.",
      },
      {
        title: "Editing & Clarity Habits",
        description:
          "Learning how to revise drafts for flow, rhythm and clear meaning.",
      },
      {
        title: "Student Anthology & Reading",
        description:
          "Finished pieces compiled or read aloud to celebrate young authors.",
      },
    ],
    process: [
      {
        title: "Spark Curiosity",
        description:
          "Use visual, sensory and situational prompts to start writing effortlessly.",
      },
      {
        title: "Craft & Structure",
        description:
          "Explore pacing, perspective and descriptive detail in guided workshops.",
      },
      {
        title: "Polish & Share",
        description:
          "Refine a finished story or piece with encouraging facilitator notes.",
      },
    ],
    faqs: [
      {
        question: "Does Creative Writing help with school academics as well?",
        answer:
          "Yes. Stronger story structure, vocabulary and clarity directly improve essay writing, comprehension and expressive answers across subjects.",
      },
    ],
  },
  {
    number: "09",
    slug: "critical-thinking",
    title: "Critical Thinking",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Analytical reasoning, questioning assumptions, evidence evaluation and real-world problem solving for school learners.",
    seoTitle: "Critical Thinking Programs & Workshops for Students & Schools",
    seoDescription:
      "Develop independent reasoning, logical analysis and decision-making skills with INPHA Critical Thinking workshops for schools and students.",
    heroHeadline: "Teaching students how to think, question and reason clearly.",
    heroIntro:
      "Critical Thinking goes beyond memorizing answers. INPHA uses puzzles, real-world scenarios and structured inquiry to help students analyze information thoughtfully.",
    audienceTitle: "Independent reasoning for modern classrooms and daily decisions",
    audienceDescription:
      "Available for school partnerships (B2B) and direct student enrollments (B2C), our sessions strengthen logic, curiosity and thoughtful judgment.",
    audiencePoints: [
      "Students learning to spot assumptions, bias and weak arguments",
      "Schools cultivating inquiry-based habits across middle and senior grades",
      "Young thinkers solving open-ended challenges collaboratively",
    ],
    deliverables: [
      {
        title: "Logic & Inquiry Frameworks",
        description:
          "Tools for asking better questions and breaking complex problems into steps.",
      },
      {
        title: "Evidence vs. Opinion Labs",
        description:
          "Activities that help learners verify claims and evaluate sources.",
      },
      {
        title: "Case & Scenario Challenges",
        description:
          "Age-appropriate dilemmas where students weigh trade-offs and outcomes.",
      },
      {
        title: "Reflective Reasoning Guides",
        description:
          "Practical checklists students can apply in studies and everyday choices.",
      },
    ],
    process: [
      {
        title: "Question & Explore",
        description:
          "Present intriguing real-world scenarios that challenge snap judgments.",
      },
      {
        title: "Analyze & Compare",
        description:
          "Test ideas using evidence, cause-and-effect mapping and group dialogue.",
      },
      {
        title: "Decide & Explain",
        description:
          "Present reasoned conclusions clearly and listen to alternate viewpoints.",
      },
    ],
    faqs: [
      {
        question: "What age groups are Critical Thinking workshops designed for?",
        answer:
          "Modules are adapted separately for primary, middle and senior school students using age-appropriate scenarios and reasoning games.",
      },
    ],
  },
  {
    number: "10",
    slug: "design-thinking",
    title: "Design Thinking",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Human-centred creative problem solving—empathy, ideation, rapid prototyping and iteration workshops for students and teams.",
    seoTitle: "Design Thinking Workshops for Schools & Students",
    seoDescription:
      "Hands-on Design Thinking workshops by INPHA teaching empathy, brainstorming, prototyping and creative problem solving for students and schools.",
    heroHeadline: "Learning to solve real problems with empathy and prototyping.",
    heroIntro:
      "INPHA's Design Thinking workshops walk learners through understanding people's real needs, generating bold ideas, building quick prototypes and testing improvements.",
    audienceTitle: "Hands-on innovation mindset for young makers and classrooms",
    audienceDescription:
      "Ideal as school innovation labs (B2B) or weekend/camp student cohorts (B2C), Design Thinking turns passive learners into curious builders.",
    audiencePoints: [
      "Students tackling school, community and everyday design challenges",
      "Schools launching practical innovation and maker initiatives",
      "Young creators learning how ideas move from sketch to testable model",
    ],
    deliverables: [
      {
        title: "Empathy & User Observation",
        description:
          "Learning how to listen, interview and spot real user pain points.",
      },
      {
        title: "Ideation & Sketching Sprints",
        description:
          "Structured brainstorming methods that unlock original solutions.",
      },
      {
        title: "Hands-On Prototyping",
        description:
          "Building quick paper, craft or digital mockups to test ideas fast.",
      },
      {
        title: "Feedback & Iteration Showcase",
        description:
          "Presenting prototypes, gathering constructive feedback and improving.",
      },
    ],
    process: [
      {
        title: "Understand & Define",
        description:
          "Observe a real challenge and frame the core problem clearly.",
      },
      {
        title: "Ideate & Prototype",
        description:
          "Brainstorm possibilities and build a tangible first model.",
      },
      {
        title: "Test & Refine",
        description:
          "Try the prototype with peers and refine based on real reactions.",
      },
    ],
    faqs: [
      {
        question: "Do students need prior technical skills for Design Thinking?",
        answer:
          "No. Design Thinking focuses on observation, creativity and low-barrier prototyping that any student can jump into right away.",
      },
    ],
  },
  {
    number: "11",
    slug: "design-intelligence",
    title: "Design Intelligence",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Visual literacy, systems awareness, aesthetic judgment and thoughtful creative decision-making across physical and digital experiences.",
    seoTitle: "Design Intelligence Programs & Visual Literacy Workshops",
    seoDescription:
      "Explore INPHA Design Intelligence programs—building visual awareness, systems thinking and creative problem-solving skills for schools and students.",
    heroHeadline: "Seeing patterns, systems and smart design choices everywhere.",
    heroIntro:
      "Design Intelligence trains learners to notice why everyday spaces, tools and digital interfaces work—or fail—and how intentional design improves human experiences.",
    audienceTitle: "Blending creative observation with smart systems thinking",
    audienceDescription:
      "Offered to schools (B2B) and direct student learners (B2C), Design Intelligence connects observation, usability, visual balance and purposeful innovation.",
    audiencePoints: [
      "Students curious about product design, architecture, media and tech",
      "Schools enriching STEM/STEAM learning with real-world design literacy",
      "Learners developing sharp visual judgment and structured creativity",
    ],
    deliverables: [
      {
        title: "Visual & Spatial Awareness",
        description:
          "Understanding hierarchy, clarity, proportion and user-friendly form.",
      },
      {
        title: "Systems & Experience Mapping",
        description:
          "Seeing how components connect inside schools, products and digital apps.",
      },
      {
        title: "Everyday Design Audits",
        description:
          "Analyzing objects, signs and interfaces to spot thoughtful improvements.",
      },
      {
        title: "Applied Concept Projects",
        description:
          "Guided mini-challenges combining aesthetics with practical function.",
      },
    ],
    process: [
      {
        title: "Observe Intentionally",
        description:
          "Examine everyday tools, spaces and digital screens with fresh curiosity.",
      },
      {
        title: "Decode Systems",
        description:
          "Identify why certain layouts, flows or structures feel effortless.",
      },
      {
        title: "Reimagine & Present",
        description:
          "Propose smarter, cleaner solutions and explain the reasoning behind them.",
      },
    ],
    faqs: [
      {
        question: "How does Design Intelligence complement Design Thinking?",
        answer:
          "While Design Thinking teaches the step-by-step problem-solving process, Design Intelligence sharpens visual judgment, systems awareness and critical evaluation of design quality.",
      },
    ],
  },
  {
    number: "12",
    slug: "debating-skills",
    title: "Debating Skills",
    line: "school-student",
    lineLabel: "School & Student",
    parentHubHref: "/student",
    parentHubLabel: "Student Programs",
    shortDescription:
      "Structured argumentation, active listening, rebuttal techniques and respectful persuasive speaking for school clubs and students.",
    seoTitle: "Debating Skills Training & Workshops for Students & Schools",
    seoDescription:
      "Build persuasive reasoning, rebuttal agility and respectful confidence with INPHA Debating Skills workshops for schools (B2B) and students (B2C).",
    heroHeadline: "Building sharp arguments, active listening and poised rebuttals.",
    heroIntro:
      "INPHA Debating Skills programs help learners research both sides of an issue, construct logical points, respond calmly under time limits and disagree respectfully.",
    audienceTitle: "Persuasion grounded in logic, preparation and respect",
    audienceDescription:
      "Ideal for school debate clubs and inter-school prep (B2B) as well as direct student cohorts (B2C), turning nervous speakers into thoughtful debaters.",
    audiencePoints: [
      "Students preparing for inter-school debates, MUNs and group discussions",
      "Schools building structured debating societies and speaking culture",
      "Learners strengthening quick comprehension and calm counter-arguments",
    ],
    deliverables: [
      {
        title: "Argument & Evidence Structure",
        description:
          "Claim-reasoning-evidence frameworks for crisp, persuasive points.",
      },
      {
        title: "Active Listening & Note-Taking",
        description:
          "Tracking opponent points quickly to craft relevant rebuttals.",
      },
      {
        title: "Rebuttal & Cross-Questioning",
        description:
          "Responding politely and incisively without losing composure.",
      },
      {
        title: "Moderated Practice Debates",
        description:
          "Live team rounds with structured scoring and actionable coaching.",
      },
    ],
    process: [
      {
        title: "Frame the Motion",
        description:
          "Break down debate topics and map strong arguments for both sides.",
      },
      {
        title: "Build & Rebut",
        description:
          "Practice timed speeches, counter-arguments and point-of-information drills.",
      },
      {
        title: "Live Round & Review",
        description:
          "Compete in friendly moderated rounds with clear facilitator feedback.",
      },
    ],
    faqs: [
      {
        question: "Can schools book Debating Skills workshops for inter-school competition prep?",
        answer:
          "Yes. We run both foundational debating programs for entire classrooms and focused coaching series for school debate clubs.",
      },
    ],
  },
];

export const allServicesCatalog: ServiceItem[] = [
  ...servicesCatalog,
  ...studentSkillServices,
];

export const schoolStudentServices = servicesCatalog.filter(
  (s) => s.line === "school-student"
);

export const techCreativeServices = servicesCatalog.filter(
  (s) => s.line === "tech-creative"
);

export function getServiceHref(service: ServiceItem): string {
  if (service.line === "tech-creative") {
    return `/tech/${service.slug}`;
  }
  return `${service.parentHubHref}#${service.slug}`;
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return allServicesCatalog.find((service) => service.slug === slug);
}

export function getServicesForHubSlug(hubSlug: string): ServiceItem[] {
  const path = `/${hubSlug}`;
  if (hubSlug === "tech") {
    return techCreativeServices;
  }
  return allServicesCatalog.filter((service) => service.parentHubHref === path);
}

export function getServiceHrefByTitle(title: string): string {
  const normalized = title.trim().toLowerCase();
  const exact = allServicesCatalog.find(
    (s) => s.title.toLowerCase() === normalized
  );
  if (exact) return getServiceHref(exact);

  if (normalized.includes("policy")) return "/school#school-policy-development";
  if (normalized.includes("teacher")) return "/school#teacher-training";
  if (normalized.includes("campus") || normalized.includes("environment")) {
    return "/school#campus-environment-setup";
  }
  if (normalized.includes("summer")) return "/student#summer-camp";
  if (normalized.includes("winter")) return "/student#winter-camp";
  if (normalized.includes("workshop") || normalized.includes("awareness")) {
    return "/student#specialized-workshops";
  }
  if (normalized.includes("public speaking")) return "/student#public-speaking";
  if (normalized.includes("creative writing")) return "/student#creative-writing";
  if (normalized.includes("critical thinking")) return "/student#critical-thinking";
  if (normalized.includes("design thinking")) return "/student#design-thinking";
  if (normalized.includes("design intelligence") || normalized.includes("design inteligence")) {
    return "/student#design-intelligence";
  }
  if (normalized.includes("debating")) return "/student#debating-skills";
  if (normalized.includes("app")) return "/tech/app-development";
  if (normalized.includes("web")) return "/tech/web-development";
  if (normalized.includes("video")) return "/tech/video-editing";
  if (normalized.includes("graphic") || normalized.includes("poster") || normalized.includes("brochure")) {
    return "/tech/graphic-design";
  }
  if (normalized.includes("logo")) return "/tech/logo-design";
  if (normalized.includes("social") || normalized.includes("campaign") || normalized.includes("template")) {
    return "/tech/social-media-management";
  }
  return "/services";
}
