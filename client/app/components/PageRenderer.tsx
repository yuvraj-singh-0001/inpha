import Link from "next/link";
import BlogPreviewSection from "./BlogPreviewSection";
import EnquiryForm from "./EnquiryForm";
import ExploreServicesSection from "./ExploreServicesSection";
import GetInTouchSection from "./GetInTouchSection";
import Hero from "./Hero";
import LeadConversionSection from "./LeadConversionSection";
import SchoolCareSpotlightSection from "./SchoolCareSpotlightSection";
import ServicesOverviewSection from "./ServicesOverviewSection";
import TestimonialsSection from "./TestimonialsSection";
import WhyChooseSection from "./WhyChooseSection";
import { pageLayouts, pages } from "../content";
import { servicesCatalogJsonLd, SITE_URL, websiteJsonLd } from "../seo";
import { getServiceHrefByTitle, servicesCatalog } from "../servicesData";

const sectionStyle = "mx-auto max-w-[1184px] px-[clamp(16px,4vw,28px)] py-[clamp(36px,6svh,76px)]";
const headingStyle = "mb-8 flex items-start gap-3 sm:gap-5";
const numberStyle = "pt-2 text-xs font-bold text-[#e9a323]";
const headingText = "m-0 font-serif text-[clamp(28px,4vw,48px)] font-bold leading-[1.08] text-[#123c6d]";
const copyStyle = "m-0 max-w-[650px] leading-[1.65] text-[#607995]";
const buttonBase = "inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-bold shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition";
const goldButton = `${buttonBase} bg-[#ffad13] text-[#143a66] hover:bg-[#ffc64f]`;

function getCardDescription(itemTitle) {
  const href = getServiceHrefByTitle(itemTitle);
  const slugPart = href.split("#")[1];
  const matched = servicesCatalog.find((s) => s.slug === slugPart);
  if (matched && href !== "/services") {
    return { href, description: matched.shortDescription };
  }
  return {
    href: "/contact",
    description: "Thoughtful support designed around your goals and the people you serve.",
  };
}

function Section({ section, index }) {
  const [type, heading, copy, items] = section;
  const list = items || [];
  const titleBlock = <div className={headingStyle}><span className={numberStyle}>0{index + 1}</span><div><h2 className={`${headingText} mb-2.5`}>{heading}</h2><p className={copyStyle}>{copy}</p></div></div>;

  if (type === "form") return <section className={sectionStyle} id="enquiry">{titleBlock}<div className="max-w-[760px]"><EnquiryForm /></div></section>;
  if (type === "cta") return <section className="mx-auto my-10 max-w-[1184px] rounded-3xl bg-[#123864] px-7 py-14 text-center text-white max-md:mx-[22px]"><p className="m-0 text-sm font-semibold text-[#8eb6d9]">{heading}</p><h2 className="mx-auto mb-6 mt-2 max-w-[620px] font-serif text-[clamp(28px,3.4vw,40px)] font-bold leading-tight text-white">{copy}</h2><Link className={goldButton} href="/contact">Get Free Consultation <span aria-hidden="true">↗</span></Link></section>;
  if (type === "text") return <section className={sectionStyle}>{titleBlock}<div className="max-w-[800px] rounded-r-2xl border-l-[3px] border-[#e9a323] bg-white px-[30px] py-[25px] leading-[1.8] text-[#607995] shadow-[0_6px_20px_rgba(32,82,125,0.04)]">{list.map((item) => <p key={item}>{item}</p>)}</div></section>;
  if (type === "filters" || type === "strip") return <section className={`${sectionStyle} pb-10`}>{titleBlock}<div className="flex flex-wrap gap-2.5">{list.map((item, i) => <button className={`rounded-full border px-[17px] py-[11px] text-sm font-semibold ${i === 0 ? "border-[#e9a323] bg-[#e9a323] text-[#143a66]" : "border-[#cadbe8] bg-white text-[#244b75]"}`} key={item} type="button">{item}</button>)}</div></section>;
  if (type === "stats") return <section className="mx-auto my-5 max-w-[1184px] rounded-3xl border border-[#e7d6b3] bg-gradient-to-br from-white to-[#fff9e9] px-7 py-12 max-md:mx-[22px]">{titleBlock}<div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">{list.map((item, i) => <div className="flex flex-col gap-2 border-l border-[#e6d9bd] pl-[22px] max-md:border-l-0 max-md:border-t max-md:pl-0 max-md:pt-4" key={item}><strong className="font-serif text-[32px] text-[#eaa116]">0{i + 1}</strong><span className="font-medium text-[#355679]">{item}</span></div>)}</div></section>;
  if (type === "featured" || type === "split") return <section className={`${sectionStyle} grid grid-cols-2 items-center gap-12 max-md:grid-cols-1 max-md:gap-8`}><div><span className={numberStyle}>0{index + 1}</span><h2 className="my-3 font-serif text-[clamp(30px,3.8vw,48px)] font-bold leading-tight text-[#123c6d]">{heading}</h2><p className={copyStyle}>{copy}</p><ul className="mt-5 list-none space-y-2.5 p-0 text-[#355679]">{list.map((item) => <li key={item} className="flex items-start gap-2"><span className="font-bold text-emerald-500">✓</span><span>{item}</span></li>)}</ul></div><div className="flex min-h-[300px] flex-col justify-between rounded-3xl border border-[#d6e4f2] bg-gradient-to-br from-[#eef6fc] to-[#d9e9f7] p-8 text-[#123c6d]"><span className="inline-flex w-fit rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">INPHA Approach</span><div><p className="m-0 font-serif text-2xl font-bold text-[#123c6d]">Tailored around your exact needs</p><p className="mb-0 mt-2 text-sm text-[#4a6a8a]">On-site &amp; online support designed for clarity and measurable progress.</p><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#1d5a96] hover:underline">Book a discovery conversation →</Link></div></div></section>;
  if (type === "three") return <section className={sectionStyle}>{titleBlock}<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((item, i) => <article className="min-h-40 rounded-2xl border border-[#e3edf5] bg-white p-6 shadow-[0_6px_18px_rgba(32,82,125,0.04)]" key={item}><span className="inline-flex rounded-full bg-[#fef6dc] px-2.5 py-0.5 text-[11px] font-bold text-[#b87a08]">0{i + 1}</span><h3 className="mb-2 mt-5 font-serif text-[22px] font-bold text-[#183f6d]">{item}</h3><p className="m-0 text-sm leading-relaxed text-[#607995]">Clear steps, thoughtful detail and reliable communication at every stage.</p></article>)}</div></section>;
  if (type === "faq") return <section className={sectionStyle}>{titleBlock}<div className="border-t border-[#dbe7ef]">{list.map((item) => <details className="border-b border-[#dbe7ef] px-1 py-[22px]" key={item}><summary className="flex cursor-pointer list-none justify-between font-bold text-[#183f6d]">{item}<span className="text-xl text-[#e9a323]">+</span></summary><p className="mb-0 mt-3 max-w-[680px] leading-relaxed text-[#607995]">Contact our team with your school or project requirements and we will share a tailored scope, timeline and delivery plan.</p></details>)}</div></section>;
  if (["gallery", "logos", "people"].includes(type)) return <section className={sectionStyle}>{titleBlock}<div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">{list.map((item) => <article className="overflow-hidden rounded-[14px] border border-[#dbe7ef] bg-white" key={item}><div className="flex h-[150px] items-center justify-center bg-gradient-to-br from-[#e9f3fb] to-[#d2e3f2] text-4xl text-[#87a7c4]">▧</div><h3 className="mx-4 mt-3.5 text-base font-bold text-[#123c6d]">{item}</h3><small className="mx-4 my-3.5 block text-[#8196aa]">Asset update pending</small></article>)}</div></section>;
  return <section className={sectionStyle}>{titleBlock}<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((item, i) => {
    const { href, description } = getCardDescription(item);
    return <article className="relative flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#dbe7ef] bg-white p-6 shadow-[0_7px_22px_rgba(32,82,125,0.06)] transition hover:border-[#b7d0e6]" key={item}><div><span className="inline-flex rounded-full bg-[#fef6dc] px-2.5 py-0.5 text-[11px] font-bold text-[#b87a08]">0{i + 1}</span><h3 className="mb-2.5 mt-5 font-serif text-2xl font-bold text-[#183f6d]">{item}</h3><p className="m-0 text-sm leading-relaxed text-[#607995]">{description}</p></div><Link className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5a96] hover:underline" href={href}>Explore service <span>→</span></Link></article>;
  })}</div></section>;
}

export default function PageRenderer({ slug }) {
  const page = pages[slug] || pages.e404;
  const isContact = slug === "contact";
  const layout = pageLayouts[slug] || [["grid", "A closer look at INPHA", page.description, page.sections.map(([heading]) => heading)]];
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.title, item: canonicalUrl },
    ],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }} />
    <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(40px,6svh,76px)] pt-[clamp(32px,5svh,64px)] text-center">
      <nav aria-label="Breadcrumb" className="mx-auto mb-6 flex max-w-[900px] flex-wrap justify-center gap-2 text-sm text-[#607995]"><Link className="underline-offset-4 hover:underline" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <p className="mb-4 text-[11px] font-bold tracking-[.2em] text-[#e9a323]">INPHA / {slug.toUpperCase()}</p>
      <h1 className="mx-auto max-w-[900px] font-serif text-[clamp(34px,5.5vw,68px)] font-bold leading-[1.03] tracking-[-.04em]">{page.title}</h1>
      <p className="mx-auto my-5 max-w-[650px] text-[clamp(15px,1.4vw,17px)] leading-[1.7] text-[#587391]">{page.description}</p>
      <div className="flex flex-wrap items-center justify-center gap-4 max-sm:flex-col max-sm:items-stretch"><Link className={`${goldButton} justify-center`} href="/contact">{isContact ? "Send an enquiry" : "Start a conversation"} <span>↗</span></Link><Link className="text-[13px] font-semibold text-[#1d5a96]" href="/services">Explore services <span>→</span></Link></div>
    </section>
    {layout.map((section, index) => <Section key={`${section[0]}-${index}`} section={section} index={index} />)}
    <section className="mx-auto flex max-w-[1240px] items-center justify-between gap-5 border-t border-[#dbe7ef] px-7 py-12 max-md:flex-col max-md:items-start"><p className="text-[17px] font-semibold text-[#587391]">Have a question or an idea?</p><Link className="font-serif text-[28px] text-[#e9a323]" href="/contact">Let&apos;s talk <span>↗</span></Link></section>
  </>;
}

export function LandingPage() {
  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
      }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(servicesCatalogJsonLd).replace(/</g, "\\u003c"),
      }}
    />
    <Hero />
    <ExploreServicesSection
      badgeNumber="02"
      badgeLabel="SERVICE LINES"
      heading="Explore our services"
      subheading="Practical support for schools and students, plus technology and creative services for growing businesses."
      showBadge={true}
      fullScreen={true}
    />
    <ServicesOverviewSection
      badgeNumber="03"
      badgeLabel="SERVICES"
      heading="Everything INPHA does"
      subheading="Twelve services, two connected lines."
      showAllServicesButton={true}
      fullScreen={true}
    />
    <SchoolCareSpotlightSection badgeNumber="04" />
    <WhyChooseSection badgeNumber="05" fullScreen={true} />
    <LeadConversionSection
      badgeNumber="06"
      badgeLabel="FREE CONSULTATION"
      heading="Ready to turn your goal into a clear plan?"
      subheading="Tell us what you need—whether for a school, student program, or business digital presence—and get a direct response from the INPHA team."
      fullScreen={true}
    />
    <TestimonialsSection badgeNumber="07" showFilter={true} fullScreen={true} />
    <BlogPreviewSection badgeNumber="08" fullScreen={true} />
    <GetInTouchSection fullScreen={true} />
  </>;
}
