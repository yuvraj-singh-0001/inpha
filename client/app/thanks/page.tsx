import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ThanksSummary from "./ThanksSummary";

export const metadata: Metadata = {
  title: "Thank you for your enquiry",
  description: "Your INPHA enquiry has been received.",
  robots: { index: false, follow: true },
};

export default function ThanksPage() {
  return (
    <section className="mx-auto max-w-[920px] px-[clamp(16px,4vw,28px)] pb-[clamp(48px,8svh,96px)] pt-[clamp(40px,7svh,80px)] text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-700">
        ✓
      </div>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#e9a323]">
        INPHA / ENQUIRY RECEIVED
      </p>
      <h1 className="mx-auto max-w-[740px] font-serif text-[clamp(36px,5vw,60px)] font-bold leading-[1.05] text-[#123c6d]">
        Thank you. We have your enquiry.
      </h1>
      <p className="mx-auto mt-4 max-w-[580px] text-[17px] leading-[1.7] text-[#587391]">
        Our team will review your requirement and reach out with clear next
        steps for your school, student program, or digital project.
      </p>

      <Suspense fallback={null}>
        <ThanksSummary />
      </Suspense>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-6 py-3.5 text-sm font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
        >
          Explore all 12 services →
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#cbdce8] bg-white px-6 py-3.5 text-sm font-semibold text-[#123c6d] transition hover:border-[#ffad13]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
