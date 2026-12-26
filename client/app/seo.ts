import type { Metadata } from "next";
import { pages } from "./content";
import {
  allServicesCatalog,
  getServiceHref,
  type ServiceFaq,
  type ServiceItem,
} from "./servicesData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://inpha.in"
).replace(/\/+$/, "");

const pageKeywords: Record<string, string[]> = {
  home: [
    "INPHA",
    "school support services India",
    "best education partner for schools India",
    "school policy development",
    "teacher training workshops",
    "school campus setup",
    "summer camp for kids India",
    "winter camp for school students",
    "public speaking classes for students",
    "critical thinking and debate classes for kids",
    "design thinking workshops for students",
    "school annual function fun fair organizer",
    "custom app development company India",
    "responsive SEO website development company",
    "video editing and graphic design studio",
    "logo design services",
    "social media campaign management for schools and businesses",
  ],
  services: [
    "INPHA services",
    "all school and tech services",
    "school policy development India",
    "teacher training workshops",
    "campus environment setup",
    "activity based summer camp with safety",
    "student winter camp",
    "specialized school safety workshops",
    "public speaking critical thinking debating workshops",
    "creative writing and design thinking labs",
    "custom mobile app development",
    "responsive SEO website development",
    "video editing graphic design logo design",
    "social media management",
  ],
  school: [
    "INPHA School Care",
    "school partnership program India",
    "school policy development India",
    "child safeguarding anti bullying school policy",
    "teacher training workshops for schools",
    "CBSE ICSE faculty development workshop",
    "school campus and classroom environment setup",
    "classroom setup consultants for schools",
    "school safety and awareness workshops",
    "on-campus summer and winter camps for schools",
    "public speaking and skill labs for schools",
    "holistic student development beyond syllabus",
    "B2B school consulting partner India",
  ],
  student: [
    "student skill development programs India",
    "public speaking classes for school students",
    "specialized safety and awareness workshops for schools",
    "first aid CPR fire safety digital safety school workshop",
    "critical thinking workshop for students",
    "debating skills training for schools",
    "creative writing workshop for kids",
    "design thinking prototyping for students",
    "design intelligence visual literacy workshop",
    "activity based summer camp for kids",
    "summer camp hoop obstacle agility ladder games",
    "team leadership and group collaboration camp for kids",
    "activity with safety camp programs",
    "student winter camp basketball chess leadership",
    "school annual function fun fair carnival bootcamp",
    "online and on-site student camps India",
  ],
  tech: [
    "app development company India",
    "website development company India",
    "custom web applications",
    "school website development company",
    "business app developers",
    "creative technology partner",
    "video editing and graphic design",
    "logo design and brand identity",
    "social media management agency",
  ],
  appweb: [
    "custom app development India",
    "Android and iOS app development",
    "responsive SEO website development",
    "school portal and ERP web app",
    "custom web application development",
    "high conversion business landing page design",
  ],
  creative: [
    "video editing services India",
    "school event and annual day video editing",
    "reels and promo video production",
    "graphic design studio for schools and brands",
    "school brochure and admission poster design",
    "custom logo design company",
    "complete brand identity design",
  ],
  social: [
    "social media management agency India",
    "social media template design",
    "school admissions social media marketing",
    "Instagram reels and Facebook ad campaigns",
    "brand content calendar management",
    "lead generation social media campaigns",
  ],
  why: [
    "why choose INPHA",
    "INPHA reviews schools and parents",
    "trusted school care and tech partner India",
    "school parent and business testimonials",
  ],
  about: [
    "about INPHA",
    "INPHA education and technology team India",
    "integrated school care and digital studio",
  ],
  blog: [
    "INPHA blog",
    "school policy development guide",
    "choosing screen free summer camp for children",
    "school branding and admissions website guide",
    "custom app and website planning guide",
  ],
  contact: [
    "contact INPHA",
    "book free school consultation India",
    "free app and website consultation",
    "book teacher training or safety workshop",
    "enquire summer or winter camp for school",
  ],
};

const pageOgImages: Record<string, string> = {
  school: "/images/teacher-training-session.jpg",
  student: "/images/camp-hoop-obstacle.jpg",
  tech: "/images/tech-creative-studio.jpg",
  appweb: "/images/app-web-workspace.jpg",
  creative: "/images/video-brand-studio.jpg",
  social: "/images/tech-creative-studio.jpg",
};

const routePaths: Record<string, string> = {
  home: "",
  why: "why-choose-us",
};

export function pageMetadata(slug: keyof typeof pages | string): Metadata {
  const page = pages[slug as keyof typeof pages];
  if (!page) {
    return { title: "Page not found", robots: { index: false, follow: true } };
  }

  const mappedPath = slug in routePaths ? routePaths[slug] : slug;
  const canonical = mappedPath ? `${SITE_URL}/${mappedPath}` : SITE_URL;
  const noIndex = ["portfolio", "privacy", "terms", "thanks"].includes(slug);
  const ogImagePath = pageOgImages[slug] || "/images/school-campus-planning.jpg";
  const ogImageUrl = `${SITE_URL}${ogImagePath}`;

  return {
    title: page.title,
    description: page.description,
    keywords: pageKeywords[slug] || pageKeywords.home,
    authors: [{ name: "INPHA", url: SITE_URL }],
    creator: "INPHA",
    publisher: "INPHA",
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "INPHA",
      title: page.title,
      description: page.description,
      url: canonical,
      locale: "en_IN",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: page.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [ogImageUrl],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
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

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "EducationalOrganization", "ProfessionalService"],
  name: "INPHA",
  alternateName: "INPHA Education, Student Camps & Technology",
  slogan: "Empower · Innovate · Elevate",
  url: SITE_URL,
  logo: `${SITE_URL}/images/inpha-logo.png`,
  image: `${SITE_URL}/images/school-campus-planning.jpg`,
  description:
    "INPHA is India's integrated school support, student camp & digital agency offering school policy development, teacher training, campus setup, activity-with-safety summer & winter camps, public speaking & skill labs, custom mobile apps, responsive SEO websites, video editing, graphic design, logo design and social media campaign management.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "On-Site Across India & Live Online" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: `${SITE_URL}/contact`,
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "INPHA Services — School Care, Student Programs, Tech & Creative",
    url: `${SITE_URL}/services`,
    itemListElement: allServicesCatalog.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.seoDescription,
        url: `${SITE_URL}${getServiceHref(service)}`,
      },
    })),
  },
  knowsAbout: [
    "School Support Services",
    "School Policy Development",
    "Teacher Training Workshops",
    "School Campus & Environment Setup",
    "Student Summer Camp With Safety & Team Leadership",
    "Student Winter Camp Games & Warm-Up Safety",
    "Specialized Safety & Awareness Workshops (First Aid, CPR, Fire Safety, Digital Safety)",
    "School Annual Function, Safe Fun Fair & Activity Bootcamp",
    "Public Speaking Classes for Students",
    "Creative Writing Workshops",
    "Critical Thinking Skills",
    "Design Thinking Prototyping",
    "Design Intelligence & Visual Literacy",
    "Debating Skills Training",
    "App Development Company",
    "Custom Mobile App Development",
    "Website Development Company",
    "Responsive SEO Website Design",
    "Video Editing Services",
    "Graphic Design Agency",
    "Logo Design Services",
    "Social Media Template Design & Campaign Management",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "INPHA",
  url: SITE_URL,
  inLanguage: "en-IN",
  description:
    "School support services, student camps & skill labs, plus custom app, website and creative design solutions.",
  publisher: {
    "@type": "Organization",
    name: "INPHA",
    url: SITE_URL,
  },
};

export function buildCatalogJsonLd(
  items: ServiceItem[],
  catalogName = "INPHA Services — School & Student, Tech & Creative",
  catalogPath = "/services"
) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: catalogName,
    url: `${SITE_URL}${catalogPath}`,
    itemListElement: items.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        category: service.lineLabel,
        description: service.seoDescription,
        url: `${SITE_URL}${getServiceHref(service)}`,
        provider: {
          "@type": "Organization",
          name: "INPHA",
          url: SITE_URL,
        },
      },
    })),
  };
}

export const servicesCatalogJsonLd = buildCatalogJsonLd(allServicesCatalog);

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}${item.path}` : SITE_URL,
    })),
  };
}

export function buildFaqJsonLd(faqs: ServiceFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export const homepageFaqJsonLd = buildFaqJsonLd([
  {
    question: "What services does INPHA provide for schools and students?",
    answer:
      "INPHA delivers school policy development, interactive teacher training, classroom and campus environment setup, on-campus summer and winter camps, safety and digital awareness workshops, and student skill labs covering public speaking, creative writing, critical thinking, design thinking, design intelligence and debating skills.",
  },
  {
    question: "Does INPHA build mobile apps, websites and brand creatives?",
    answer:
      "Yes. INPHA has an in-house Tech & Creative team providing custom Android, iOS and web app development, fast SEO-ready responsive website development, video editing, graphic design, logo design and social media template & campaign management.",
  },
  {
    question: "Are INPHA programs available both on-site and online?",
    answer:
      "Yes. Teacher training, campus setup, student camps and workshops can be delivered on-site at schools or in structured online batches, while app development, website design, video editing, branding and social media campaigns run seamlessly nationwide.",
  },
  {
    question: "How can we book a free consultation with INPHA?",
    answer:
      "Use the Free Consultation enquiry form on the homepage or Contact page to share your school, camp, app, website or branding goal. Our team responds directly via phone, WhatsApp or email with a tailored scope and timeline.",
  },
]);
