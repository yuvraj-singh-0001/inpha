import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, getBlogArticleBySlug } from "../../blogData";
import LeadConversionSection from "../../components/LeadConversionSection";
import { buildBreadcrumbJsonLd, SITE_URL } from "../../seo";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return { title: "Article not found", robots: { index: false, follow: true } };
  }
  const canonical = `${SITE_URL}/blog/${article.slug}`;
  const ogImageUrl = `${SITE_URL}${article.image}`;

  return {
    title: article.title,
    description: article.excerpt,
    keywords: [article.category, "INPHA", article.title],
    authors: [{ name: "INPHA", url: SITE_URL }],
    alternates: { canonical },
    openGraph: {
      type: "article",
      siteName: "INPHA",
      title: article.title,
      description: article.excerpt,
      url: canonical,
      locale: "en_IN",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = [
    ...blogArticles.filter(
      (item) => item.slug !== article.slug && item.category === article.category
    ),
    ...blogArticles.filter(
      (item) => item.slug !== article.slug && item.category !== article.category
    ),
  ].slice(0, 3);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
    { name: article.title, path: `/blog/${article.slug}` },
  ]);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    image: `${SITE_URL}${article.image}`,
    url: `${SITE_URL}/blog/${article.slug}`,
    publisher: {
      "@type": "Organization",
      name: "INPHA",
      url: SITE_URL,
    },
  };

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
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] via-[#eef6fc] to-[#fffaf0] px-[clamp(16px,4vw,32px)] pb-[clamp(28px,5svh,52px)] pt-[clamp(26px,4.5svh,48px)]">
        <div className="mx-auto grid w-full max-w-[1340px] grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-[#587391] sm:text-sm"
            >
              <Link className="underline-offset-4 hover:underline" href="/">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link className="underline-offset-4 hover:underline" href="/blog">
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-[#123c6d]">
                {article.category}
              </span>
            </nav>

            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3 py-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
                {article.category}
              </span>
              <span aria-hidden="true" className="text-[#9cb4cb]">
                ·
              </span>
              <span className="text-[11px] font-semibold text-[#587391]">
                {article.readTime}
              </span>
            </div>

            <h1 className="m-0 font-serif text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-.025em] text-[#123c6d]">
              {article.title}
            </h1>
            <p className="mb-0 mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#4a6583] sm:text-[17px]">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
              <Link
                href={article.relatedServiceHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffad13] px-5 py-2.5 text-sm font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.22)] transition hover:bg-[#ffc64f]"
              >
                <span>Explore {article.relatedServiceLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] transition hover:bg-[#fffbf0]"
              >
                <span>Free Consultation</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="relative h-[clamp(230px,34svh,360px)] overflow-hidden rounded-[24px] border border-[#dce8f3] bg-[#eaf3fb] shadow-[0_16px_40px_rgba(32,82,125,0.12)]">
            <img
              src={article.image}
              alt={article.imageAlt}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2649]/55 via-transparent to-transparent"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#123c6d] shadow-xs">
              {article.imageCaption}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1340px] grid-cols-1 items-start gap-8 px-[clamp(16px,4vw,32px)] py-10 sm:py-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.65fr)] lg:gap-12">
        <article className="space-y-6 sm:space-y-8">
          {article.sections.map((section, idx) => (
            <section
              key={section.heading}
              id={`section-${idx + 1}`}
              className="scroll-mt-24 rounded-[24px] border border-[#dce8f3] bg-white p-5 shadow-[0_10px_28px_rgba(32,82,125,0.05)] sm:p-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#fef6dc] text-xs font-bold tabular-nums text-[#b87a08]">
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#587391]">
                  Point {idx + 1} of {article.sections.length}
                </span>
              </div>

              <h2 className="mb-3 mt-0 font-serif text-[clamp(22px,2.8vw,30px)] font-bold leading-snug text-[#123c6d]">
                {section.heading}
              </h2>

              <div className="space-y-3.5 text-[15.5px] leading-[1.8] text-[#3f5d7c] sm:text-[16.5px]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mb-0 mt-5 grid list-none grid-cols-1 gap-3.5 border-t border-[#eaf1f7] p-0 pt-5">
                {section.points.map((point) => (
                  <li
                    key={point.title}
                    className="flex items-start gap-3 rounded-2xl bg-[#f7fbff] px-4 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6f6ef] text-xs font-bold text-[#158454]"
                    >
                      ✓
                    </span>
                    <div className="min-w-0">
                      <h3 className="m-0 text-[15px] font-bold leading-snug text-[#123c6d] sm:text-[15.5px]">
                        {point.title}
                      </h3>
                      <p className="mb-0 mt-1 text-[14px] leading-relaxed text-[#4a6583]">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-[88px]">
          <div className="rounded-[22px] border border-[#dce8f3] bg-white p-5 shadow-[0_10px_28px_rgba(32,82,125,0.05)] sm:p-6">
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              In This Guide
            </p>
            <ol className="mb-0 mt-3 list-none space-y-2.5 p-0 text-sm font-medium text-[#123c6d]">
              {article.sections.map((section, idx) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${idx + 1}`}
                    className="flex items-start gap-2.5 rounded-xl px-2 py-1.5 transition hover:bg-[#f4f9fe]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5effa] text-[11px] font-bold text-[#1d5a96]">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[22px] border border-[#e7d6b3] bg-[#fffaf0] p-5 sm:p-6">
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#b87a08]">
              Key Takeaways
            </p>
            <ul className="mb-5 mt-3 list-none space-y-2.5 p-0 text-[14px] leading-relaxed text-[#2a4a6b]">
              {article.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="font-bold text-emerald-600">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              href={article.relatedServiceHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#123864] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d4e89]"
            >
              Explore {article.relatedServiceLabel} →
            </Link>
          </div>
        </aside>
      </div>

      <section className="w-full border-t border-[#dbe7ef] bg-white px-[clamp(16px,4vw,32px)] py-12 sm:py-14">
        <div className="mx-auto max-w-[1340px]">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-serif text-[clamp(24px,3vw,34px)] font-bold text-[#123c6d]">
              More guides from INPHA
            </h2>
            <Link
              href="/blog"
              className="text-sm font-bold text-[#1d5a96] hover:underline"
            >
              Browse all {blogArticles.length} guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#dce8f3] bg-[#f9fcff] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_32px_rgba(32,82,125,0.09)]"
              >
                <div className="relative mb-4 h-40 overflow-hidden rounded-2xl bg-[#eaf3fb]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="inline-flex w-fit rounded-full bg-[#e8f1fb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  {item.category}
                </span>
                <h3 className="mb-2 mt-2.5 font-serif text-lg font-bold leading-snug text-[#123c6d] group-hover:text-[#1d5a96]">
                  {item.title}
                </h3>
                <p className="m-0 text-xs leading-relaxed text-[#4a6583]">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LeadConversionSection
        badgeNumber="02"
        badgeLabel="FREE CONSULTATION"
        heading="Need help with your school, camp, or digital project?"
        subheading="Share what you are planning and our team will reply with simple, practical next steps."
      />
    </>
  );
}
