import Link from "next/link";
import LeadConversionSection from "../components/LeadConversionSection";
import { buildBreadcrumbJsonLd, pageMetadata } from "../seo";
import BlogListClient from "./BlogListClient";

export const metadata = pageMetadata("blog");

export default function BlogPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-7 pb-16 pt-40 text-center max-md:px-[22px] max-md:pb-12 max-md:pt-[110px]">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-6 flex max-w-[900px] justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Blog</span>
        </nav>

        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
          INPHA / BLOG
        </p>
        <h1 className="mx-auto max-w-[820px] font-serif text-[clamp(38px,5.2vw,66px)] font-bold leading-[1.03] tracking-[-.04em] text-[#123c6d]">
          Ideas for parenting, education, branding and tech.
        </h1>
        <p className="mx-auto mb-0 mt-5 max-w-[640px] text-[17px] leading-[1.7] text-[#587391]">
          Practical guides from the INPHA team—covering school policies,
          student camps, brand systems, and web &amp; app planning.
        </p>
      </section>

      <BlogListClient />

      <LeadConversionSection
        badgeNumber="02"
        badgeLabel="FREE CONSULTATION"
        heading="Want help applying these ideas to your school or brand?"
        subheading="Reach out to our team for practical support across education, student programs, technology and creative."
      />
    </>
  );
}
