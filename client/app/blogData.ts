export type TestimonialCategory = "Schools" | "Parents" | "Business Clients";

export interface TestimonialSlot {
  id: string;
  category: TestimonialCategory;
  quoteLabel: string;
  authorLabel: string;
  context: string;
}

export const testimonialSlots: TestimonialSlot[] = [
  {
    id: "school-principal",
    category: "Schools",
    quoteLabel: "Verified school principal testimonial",
    authorLabel: "Photo, name & school — awaiting confirmed approval",
    context: "School Policy Development, Teacher Training & Campus Setup",
  },
  {
    id: "parent-feedback",
    category: "Parents",
    quoteLabel: "Verified parent testimonial",
    authorLabel: "Photo & parent name — awaiting confirmed approval",
    context: "Summer Camp, Winter Camp & Student Workshops",
  },
  {
    id: "business-client",
    category: "Business Clients",
    quoteLabel: "Verified business client testimonial",
    authorLabel: "Photo, name & company — awaiting confirmed approval",
    context: "App & Web Development, Creative Studio & Social Media",
  },
];

export type BlogCategory = "Parenting" | "Education" | "Branding" | "Tech";

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  readTime: string;
  imageCaption: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  takeaways: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "how-schools-build-clear-policies-and-supportive-classrooms",
    category: "Education",
    title: "How schools turn policy documents into everyday classroom habits",
    excerpt:
      "Practical ways school leaders align written policies, teacher training, and campus spaces so staff and parents share clear expectations.",
    readTime: "4 min read",
    imageCaption: "School Leadership & Faculty Alignment",
    relatedServiceHref: "/school#school-policy-development",
    relatedServiceLabel: "School Policy Development",
    sections: [
      {
        heading: "Why many school handbooks sit unread",
        paragraphs: [
          "Most schools already have rules on paper, yet teachers still face uncertainty during busy school days. When policy language is overly legalistic or scattered across old circulars, staff rely on guesswork rather than shared standards.",
          "Clear school policy development translates institutional values into plain-language guidelines for classroom conduct, student wellbeing, attendance, and parent communication.",
        ],
      },
      {
        heading: "Connecting policy with teacher training and campus design",
        paragraphs: [
          "Written guidelines work best when teachers practice them through real classroom scenarios. Short, interactive faculty workshops help educators turn expectations into consistent daily routines.",
          "Physical spaces reinforce those habits too—well-organized learning corners, clear signage, and calm reading areas support student focus without constant reminders.",
        ],
      },
    ],
    takeaways: [
      "Keep academic, wellbeing, and parent guidelines in clear, plain language.",
      "Pair policy rollouts with short, practical teacher orientation sessions.",
      "Review classroom routines and campus layout together before each term.",
    ],
  },
  {
    slug: "choosing-screen-free-holiday-camps-for-curious-children",
    category: "Parenting",
    title: "What to look for in a summer or winter camp for your child",
    excerpt:
      "A practical guide for parents and schools evaluating holiday programs that build communication, teamwork, and hands-on curiosity.",
    readTime: "4 min read",
    imageCaption: "Student Camps & Creative Learning",
    relatedServiceHref: "/student#summer-camp",
    relatedServiceLabel: "Summer & Winter Camps",
    sections: [
      {
        heading: "Moving beyond passive entertainment",
        paragraphs: [
          "School breaks give children rare breathing room outside exam schedules. The strongest holiday programs use that time for making, asking questions, collaborating in small groups, and speaking up without grade pressure.",
          "Look for camps structured around age bands so younger learners feel safe and older students feel genuinely challenged.",
        ],
      },
      {
        heading: "Balancing structure with creative freedom",
        paragraphs: [
          "Well-paced summer camps, winter camps, and specialized workshops combine clear daily routines with open-ended activities like storytelling, design challenges, and group showcases.",
          "When children present something they built themselves at the end of a camp, confidence carries straight back into the classroom.",
        ],
      },
    ],
    takeaways: [
      "Prefer hands-on group projects and communication games over passive screen time.",
      "Check that activities are adapted separately for primary and middle school ages.",
      "Ask whether parents receive a wrap-up showcase or reflection highlights.",
    ],
  },
  {
    slug: "building-a-consistent-brand-website-and-social-system",
    category: "Branding",
    title: "Why logo design, websites, and social templates work better as one system",
    excerpt:
      "How schools and growing businesses avoid fragmented branding by connecting visual identity, responsive web design, and reusable social campaigns.",
    readTime: "5 min read",
    imageCaption: "Brand Identity & Digital Experience",
    relatedServiceHref: "/creative#logo-design",
    relatedServiceLabel: "Logo & Graphic Design",
    sections: [
      {
        heading: "The hidden cost of disconnected vendors",
        paragraphs: [
          "Many organizations hire one freelancer for a logo, another for a website, and someone else for social media posts. The result often feels inconsistent—different fonts, clashing colours, and mixed messages that weaken trust.",
          "When your logo system, colour palette, graphic templates, and website are designed together, every touchpoint reinforces recognition from the first impression.",
        ],
      },
      {
        heading: "Making day-to-day publishing effortless",
        paragraphs: [
          "Reusable social media templates, clean video editing styles, and a structured website make it easy for schools and businesses to announce admissions, launches, and events quickly without sacrificing visual quality.",
        ],
      },
    ],
    takeaways: [
      "Start with a versatile logo and clear colour/typography rules.",
      "Align website messaging and enquiry flows with what social campaigns promise.",
      "Use reusable social media templates so ongoing posts stay fast and on-brand.",
    ],
  },
  {
    slug: "planning-a-practical-website-or-app-for-your-organization",
    category: "Tech",
    title: "Planning a responsive website or app around real user enquiries",
    excerpt:
      "Before writing code, clear user journeys, fast mobile layouts, and simple enquiry forms turn casual visitors into meaningful conversations.",
    readTime: "4 min read",
    imageCaption: "App & Web Product Strategy",
    relatedServiceHref: "/appweb#web-development",
    relatedServiceLabel: "App & Web Development",
    sections: [
      {
        heading: "Start with what visitors need in the first five seconds",
        paragraphs: [
          "Whether a parent is checking a school portal or a business owner is evaluating a service provider, visitors decide quickly whether they are in the right place. Clear headings, mobile-friendly navigation, and plain descriptions matter far more than heavy animations.",
        ],
      },
      {
        heading: "Keep enquiry paths simple on mobile",
        paragraphs: [
          "Most service searches happen on phones. Short enquiry forms with service pre-selection, clean validation, and clear next steps remove friction so interested visitors actually reach out.",
        ],
      },
    ],
    takeaways: [
      "Organize pages around one clear service intent per section or route.",
      "Prioritize fast mobile loading, clean semantic headings, and readable typography.",
      "Make contacting your team effortless from every service page.",
    ],
  },
];

export const blogCategories: Array<"All" | BlogCategory> = [
  "All",
  "Parenting",
  "Education",
  "Branding",
  "Tech",
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
