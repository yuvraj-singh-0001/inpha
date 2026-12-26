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
    "school support services",
    "school policy development",
    "teacher training workshops",
    "school campus setup",
    "summer camp for students",
    "winter camp for students",
    "public speaking classes for students",
    "design thinking workshops",
    "app development company",
    "website development company",
    "video editing services",
    "graphic design agency",
    "logo design services",
    "social media campaign management",
  ],
  services: [
    "INPHA services",
    "school policy development",
    "teacher training",
    "campus environment setup",
    "student summer camp",
    "student winter camp",
    "specialized school workshops",
    "student skill labs",
    "custom mobile app development",
    "responsive website development",
    "video editing",
    "graphic design",
    "logo design",
    "social media management",
  ],
  school: [
    "INPHA School Care",
    "school partnership program India",
    "how to partner with school consultant",
    "education partner for schools India",
    "school policy development",
    "school policy development India",
    "teacher training workshops for schools",
    "faculty development program",
    "school campus and classroom environment setup",
    "classroom setup consultants for schools",
    "school safety awareness workshops",
    "on-campus summer and winter camps for schools",
    "public speaking and skill labs for schools",
    "holistic student development beyond syllabus",
    "B2B school consulting partner India",
  ],
  student: [
    "public speaking for students",
    "specialized school safety workshops",
    "critical thinking workshop for students",
    "debating skills training for schools",
    "school annual function carnival and bootcamp",
    "activity with safety school event India",
    "student summer camp",
    "student winter camp",
    "on-campus school camps",
    "creative writing classes",
    "design thinking for kids",
    "design intelligence",
    "first aid CPR fire safety digital safety school workshop",
  ],
  tech: [
    "app development company",
    "website development company",
    "custom web applications",
    "school website development",
    "business app developers",
    "creative technology partner",
    "video editing and graphic design",
    "logo design and branding",
    "social media management",
  ],
  appweb: [
    "custom app development",
    "Android iOS app development",
    "responsive website development",
    "SEO website design company",
    "school portal development",
    "custom web application development",
    "business landing page design",
  ],
  creative: [
    "video editing services",
    "school event video editing",
    "reels and promo video production",
    "graphic design studio",
    "school brochure and poster design",
    "custom logo design company",
    "brand identity design",
  ],
  social: [
    "social media management",
    "social media template design",
    "school admissions social media campaign",
    "Instagram and Facebook marketing",
    "brand social media calendar",
    "lead generation social campaigns",
  ],
  why: [
    "why choose INPHA",
    "school support reviews",
    "trusted education and tech partner",
    "school parent and business testimonials",
  ],
  about: [
    "about INPHA",
    "education and technology partner India",
    "school care and digital agency",
  ],
  blog: [
    "INPHA blog",
    "school policy guide",
    "choosing summer camp for children",
    "school branding and website guide",
    "website and app planning guide",
  ],
  contact: [
    "contact INPHA",
    "free school consultation",
    "free app website consultation",
    "book teacher training workshop",
    "enquire summer camp for schools",
  ],
};

const pageOgImages: Record<string, string> = {
  school: "/images/teacher-training-session.jpg",
  student: "/images/camp-summer-cricket.jpg",
  tech: "/images/tech-creative-studio.jpg",
  appweb: "/images/tech-creative-studio.jpg",
  creative: "/images/tech-creative-studio.jpg",
  social: "/images/tech-creative-studio.jpg",
};

export function pageMetadata(slug: keyof typeof pages | string): Metadata {
  const page = pages[slug as keyof typeof pages];
  if (!page) {
    return { title: "Page not found", robots: { index: false, follow: true } };
  }

  const canonical = slug === "home" ? SITE_URL : `${SITE_URL}/${slug}`;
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
  "@type": ["Organization", "ProfessionalService"],
  name: "INPHA",
  alternateName: "INPHA Education & Technology",
  url: SITE_URL,
  logo: `${SITE_URL}/images/inpha-logo.png`,
  image: `${SITE_URL}/images/school-campus-planning.jpg`,
  description:
    "INPHA is an integrated education, student camp and digital technology partner offering school policy development, teacher training, campus setup, summer & winter camps, student skill labs, custom app development, responsive website development, video editing, graphic design, logo design and social media campaign management.",
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Place", name: "On-Site & Online" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: `${SITE_URL}/contact`,
    availableLanguage: ["English", "Hindi"],
  },
  knowsAbout: [
    "School Support Services",
    "School Policy Development",
    "Teacher Training Workshops",
    "School Campus & Environment Setup",
    "Student Summer Camp",
    "Student Winter Camp",
    "Specialized Workshops & Awareness Sessions",
    "Public Speaking Classes for Students",
    "Creative Writing Workshops",
    "Critical Thinking Skills",
    "Design Thinking for Students",
    "Design Intelligence",
    "Debating Skills Training",
    "App Development Company",
    "Custom Mobile App Development",
    "Website Development Company",
    "Responsive Website Design",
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
