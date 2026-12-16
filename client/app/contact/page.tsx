import Link from "next/link";
import { Suspense } from "react";
import EnquiryForm from "../components/EnquiryForm";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, pageMetadata } from "../seo";
import ContactFormClient from "./ContactFormClient";

export const metadata = pageMetadata("contact");

const contactFaqs = [
  {
    question: "How quickly does the INPHA team respond to enquiries?",
    answer:
      "Every enquiry is reviewed personally by our team. Once you submit the form, we reach out via your preferred phone, WhatsApp or email to schedule a brief discussion.",
  },
  {
    question: "What if I am not sure which service or package fits best?",
    answer:
      "Select 'General Consultation' in the form and briefly describe your goal. We will recommend the right mix of school support, student programs, technology or creative services.",
  },
  {
    question: "Can schools and businesses combine multiple services in one project?",
    answer:
      "Yes. Many schools pair teacher training or campus setup with website design or social media campaigns, and businesses frequently combine web development, logo design and social media templates.",
  },
];

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "" },
    { name: "Contact", path: "/contact" },
  ]);
  const faqJsonLd = buildFaqJsonLd(contactFaqs);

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
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="border-b border-[#dbe7ef] bg-gradient-to-br from-[#f7fbfe] to-[#eaf5fb] px-[clamp(16px,4vw,28px)] pb-[clamp(36px,5svh,64px)] pt-[clamp(32px,5svh,64px)] text-center">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto mb-6 flex max-w-[900px] justify-center gap-2 text-sm text-[#607995]"
        >
          <Link className="underline-offset-4 hover:underline" href="/">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Contact</span>
        </nav>

        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
          INPHA / START A CONVERSATION
        </p>
        <h1 className="mx-auto max-w-[820px] font-serif text-[clamp(38px,5.2vw,66px)] font-bold leading-[1.03] tracking-[-.04em] text-[#123c6d]">
          Tell us what you want to build or strengthen.
        </h1>
        <p className="mx-auto mb-0 mt-5 max-w-[640px] text-[17px] leading-[1.7] text-[#587391]">
          Whether you are planning school support, a student camp, a website, an
          app or brand creatives, share a few quick details and our team will
          follow up with clear next steps.
        </p>
      </section>

      <section className="mx-auto grid max-w-[1240px] grid-cols-[0.95fr_1.15fr] items-start gap-12 px-7 py-16 max-lg:grid-cols-1 max-md:px-[22px] max-md:py-12">
        <div className="space-y-6">
          <div className="rounded-[24px] border border-[#dbe7ef] bg-white p-7 shadow-[0_8px_26px_rgba(32,82,125,0.06)]">
            <span className="inline-flex rounded-full bg-[#fef6dc] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#b87a08]">
              What happens next
            </span>
            <h2 className="mb-4 mt-3 font-serif text-2xl font-bold text-[#123c6d]">
              A straightforward, helpful process
            </h2>
            <ol className="m-0 list-none space-y-4 p-0 text-sm text-[#587391]">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf4fb] text-xs font-bold text-[#1d5a96]">
                  1
                </span>
                <span>
                  <strong className="block text-[#123c6d]">
                    We review your enquiry
                  </strong>
                  Matched to our education or tech &amp; creative leads.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf4fb] text-xs font-bold text-[#1d5a96]">
                  2
                </span>
                <span>
                  <strong className="block text-[#123c6d]">
                    15-minute discovery conversation
                  </strong>
                  Clarify your goals, timeline, and whether on-site or online fits best.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf4fb] text-xs font-bold text-[#1d5a96]">
                  3
                </span>
                <span>
                  <strong className="block text-[#123c6d]">
                    Tailored scope &amp; proposal
                  </strong>
                  Clear deliverables and next milestones before any commitment.
                </span>
              </li>
            </ol>
          </div>

          <div className="rounded-[24px] border border-[#dbe7ef] bg-[#123864] p-7 text-white">
            <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#8eb6d9]">
              Two connected lines
            </p>
            <h3 className="mb-3 mt-2 font-serif text-2xl font-bold text-white">
              Looking for a specific service first?
            </h3>
            <p className="m-0 text-sm leading-relaxed text-white/80">
              Browse detailed deliverables and FAQs across all 12 INPHA services
              before sending your brief.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/school"
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                School &amp; Student →
              </Link>
              <Link
                href="/tech"
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
              >
                Tech &amp; Creative →
              </Link>
              <Link
                href="/services"
                className="rounded-full bg-[#ffad13] px-4 py-2 text-xs font-bold text-[#143a66] transition hover:bg-[#ffc64f]"
              >
                All 12 Services →
              </Link>
            </div>
          </div>
        </div>

        <Suspense fallback={<EnquiryForm submitLabel="Send Enquiry & Request Callback" />}>
          <ContactFormClient />
        </Suspense>
      </section>

      <section className="mx-auto max-w-[1240px] border-t border-[#dbe7ef] px-7 py-14 max-md:px-[22px]">
        <h2 className="mb-6 font-serif text-[clamp(26px,3.2vw,38px)] font-bold text-[#123c6d]">
          Common questions before reaching out
        </h2>
        <div className="border-t border-[#dbe7ef]">
          {contactFaqs.map((faq) => (
            <details
              key={faq.question}
              className="border-b border-[#dbe7ef] px-1 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#183f6d]">
                <span>{faq.question}</span>
                <span className="text-xl text-[#e9a323]">+</span>
              </summary>
              <p className="mb-0 mt-3 max-w-[760px] leading-relaxed text-[#607995]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
