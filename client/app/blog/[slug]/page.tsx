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
  const ogImageUrl = `${SITE_URL}/images/school-campus-planning.jpg`;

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

  const relatedArticles = blogArticles.filter(
    (item) => item.slug !== article.slug
  );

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
    image: `${SITE_URL}/images/school-campus-planning.jpg`,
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

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(32px,5svh,56px)] pt-[clamp(32px,5svh,64px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-6 flex max-w-[900px] flex-wrap justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="underline-offset-4 hover:underline" href="/blog">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{article.category}</span>
        </nav>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3 py-1">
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

        <h1 className="mx-auto max-w-[860px] font-serif text-[clamp(34px,4.8vw,58px)] font-bold leading-[1.06] tracking-[-.03em] text-[#123c6d]">
          {article.title}
        </h1>
        <p className="mx-auto mb-0 mt-5 max-w-[660px] text-[17px] leading-[1.7] text-[#587391]">
          {article.excerpt}
        </p>
      </section>

      <article className="mx-auto max-w-[860px] px-7 py-14 max-md:px-[22px] max-md:py-10">
        <div className="mb-10 flex min-h-[260px] items-center justify-center rounded-[24px] border border-[#dbe7ef] bg-gradient-to-br from-[#eef5fc] via-[#dfebf7] to-[#c7dbf0] p-6">
          <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
            {article.imageCaption}
          </span>
        </div>

        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 font-serif text-3xl font-bold text-[#123c6d]">
                {section.heading}
              </h2>
              <div className="space-y-4 text-[16px] leading-[1.8] text-[#456382]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-10 rounded-[24px] border border-[#e7d6b3] bg-[#fffaf0] p-7">
          <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#b87a08]">
            Key Takeaways
          </p>
          <ul className="mb-5 mt-3 list-none space-y-2.5 p-0 text-sm text-[#355679]">
            {article.takeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="font-bold text-emerald-600">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            href={article.relatedServiceHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#123864] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d4e89]"
          >
            Explore {article.relatedServiceLabel} →
          </Link>
        </aside>
      </article>

      <section className="w-full border-t border-[#dbe7ef] bg-white px-7 py-14 max-md:px-[22px]">
        <div className="mx-auto max-w-[1184px]">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-serif text-3xl font-bold text-[#123c6d]">
              More articles from INPHA
            </h2>
            <Link
              href="/blog"
              className="text-sm font-bold text-[#1d5a96] hover:underline"
            >
              Browse all articles →
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-2xl border border-[#dbe7ef] bg-[#f9fcff] p-5 transition hover:border-[#ffad13] hover:bg-white"
              >
                <span className="inline-flex rounded-full bg-[#e8f1fb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1d5a96]">
                  {item.category}
                </span>
                <h3 className="mb-2 mt-3 font-serif text-lg font-bold text-[#123c6d]">
                  {item.title}
                </h3>
                <p className="m-0 text-xs leading-relaxed text-[#587391]">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LeadConversionSection
        badgeNumber="02"
        badgeLabel="START A CONVERSATION"
        heading="Need help with your school or digital project?"
        subheading="Tell us what you are planning and the INPHA team will share practical next steps."
      />
    </>
  );
}
