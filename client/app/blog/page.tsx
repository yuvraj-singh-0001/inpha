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

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] via-[#eef6fc] to-[#fffaf0] px-[clamp(16px,4vw,32px)] pb-[clamp(32px,5svh,56px)] pt-[clamp(28px,5svh,56px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-5 flex max-w-[900px] flex-wrap justify-center gap-2 text-xs font-medium text-[#587391] sm:text-sm"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#123c6d]">
            Blog
          </span>
        </nav>

        <h1 className="mx-auto max-w-[820px] font-serif text-[clamp(32px,4.8vw,58px)] font-bold leading-[1.06] tracking-[-.03em] text-[#123c6d]">
          Practical ideas for schools, parents, and growing brands.
        </h1>
        <p className="mx-auto mb-0 mt-4 max-w-[660px] text-[15.5px] leading-[1.7] text-[#4a6583] sm:text-[17px]">
          Simple, easy-to-read guides from the INPHA team on{" "}
          <strong className="font-semibold text-[#123c6d]">
            school care, student camps, branding, websites, and apps
          </strong>
          .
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
