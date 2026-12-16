import type { Metadata } from "next";
import { pages } from "./content";
import {
  getServiceHref,
  servicesCatalog,
  type ServiceFaq,
  type ServiceItem,
} from "./servicesData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://inpha.in"
).replace(/\/+$/, "");

export function pageMetadata(slug: keyof typeof pages | string): Metadata {
  const page = pages[slug as keyof typeof pages];
  if (!page) {
    return { title: "Page not found", robots: { index: false, follow: true } };
  }

  const canonical = slug === "home" ? SITE_URL : `${SITE_URL}/${slug}`;
  const noIndex = ["portfolio", "privacy", "terms"].includes(slug);

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: "INPHA",
      title: page.title,
      description: page.description,
      url: canonical,
      locale: "en_IN",
    },
    twitter: {
      card: "summary",
      title: page.title,
      description: page.description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "INPHA",
  url: SITE_URL,
  description:
    "INPHA provides school support services, teacher training, student camps and workshops, along with app development, web development, video editing, graphic design, logo design and social media campaign management.",
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "INPHA",
  url: SITE_URL,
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

export const servicesCatalogJsonLd = buildCatalogJsonLd(servicesCatalog);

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
