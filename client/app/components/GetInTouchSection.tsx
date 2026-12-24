"use client";

import Link from "next/link";
import { useState } from "react";
import EnquiryForm from "./EnquiryForm";

const tracks = [
  {
    id: "school",
    number: "01",
    title: "School enquiry",
    subtitle: "Policy, teacher training, campus setup",
    audience: "School / Institution",
    service: "school-policy-development",
  },
  {
    id: "parent",
    number: "02",
    title: "Parent enquiry",
    subtitle: "Summer & winter camps, student workshops",
    audience: "Parent / Student",
    service: "summer-camp",
  },
  {
    id: "project",
    number: "03",
    title: "Project enquiry",
    subtitle: "App development, web development, creative & social",
    audience: "Business / Startup",
    service: "app-development",
  },
] as const;

export default function GetInTouchSection({
  id = "get-in-touch",
}: {
  id?: string;
}) {
  const [selectedTrack, setSelectedTrack] = useState<(typeof tracks)[number]>(
    tracks[0]
  );

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(
    /\D/g,
    ""
  );
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : "/contact?channel=whatsapp";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full scroll-mt-20 border-t border-[#ebd38e] bg-[radial-gradient(circle_at_12%_20%,rgba(255,255,255,0.65),transparent_42%),linear-gradient(135deg,#fff8df_0%,#ffedb8_52%,#ffe18c_100%)] px-[clamp(18px,4.5vw,64px)] py-[clamp(36px,5.5svh,64px)] text-[#123c6d]"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-start gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e7c46a] bg-white/80 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-[#ffad13]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a5406]">
              GET IN TOUCH · FREE CONSULTATION
            </span>
          </div>

          <h2
            id={`${id}-heading`}
            className="mb-3 mt-4 font-serif text-[clamp(28px,3.4vw,46px)] font-bold leading-[1.08] tracking-[-0.025em] text-[#123c6d]"
          >
            Tell us what you need.
            <br />
            We&apos;ll take it from there.
          </h2>

          <p className="m-0 max-w-[500px] text-[15.5px] leading-[1.68] text-[#35506d] sm:text-[16px]">
            Select an enquiry type below to pre-fill the form, or reach our
            team directly for a{" "}
            <strong className="font-bold text-[#123c6d]">
              free consultation
            </strong>
            .
          </p>

          <ul className="mb-5 mt-6 list-none border-t border-[#e2c478] p-0">
            {tracks.map((track) => {
              const active = selectedTrack.id === track.id;
              return (
                <li key={track.id} className="border-b border-[#e2c478]">
                  <button
                    type="button"
                    onClick={() => setSelectedTrack(track)}
                    aria-pressed={active}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition ${
                      active ? "opacity-100" : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`inline-flex min-w-[28px] items-center justify-center rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums transition ${
                          active
                            ? "bg-[#123864] text-white"
                            : "bg-white/85 text-[#9a6504] group-hover:bg-[#ffad13] group-hover:text-[#143a66]"
                        }`}
                      >
                        {track.number}
                      </span>
                      <span>
                        <strong className="block font-serif text-base font-bold text-[#123c6d]">
                          {track.title}
                        </strong>
                        <small className="block text-xs text-[#4a637d]">
                          {track.subtitle}
                        </small>
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-bold text-[#123864]">
                      {active ? "Selected ✓" : "Select →"}
                    </span>
                  </button>
                </li>
              );
            })}

            <li className="border-b border-[#e2c478]">
              {whatsappNumber ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-3 transition hover:opacity-90"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex min-w-[28px] items-center justify-center rounded-full bg-[#2fbe81] px-2 py-0.5 text-[11px] font-bold text-white">
                      04
                    </span>
                    <span>
                      <strong className="block font-serif text-base font-bold text-[#123c6d]">
                        WhatsApp
                      </strong>
                      <small className="block text-xs text-[#4a637d]">
                        Chat directly with our team
                      </small>
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-bold text-[#166d4a]">
                    Start chat →
                  </span>
                </a>
              ) : (
                <Link
                  href="/contact?channel=whatsapp"
                  className="group flex items-center justify-between gap-3 py-3 transition hover:opacity-90"
                >
                  <span className="flex items-center gap-3">
                    <span className="inline-flex min-w-[28px] items-center justify-center rounded-full bg-[#2fbe81] px-2 py-0.5 text-[11px] font-bold text-white">
                      04
                    </span>
                    <span>
                      <strong className="block font-serif text-base font-bold text-[#123c6d]">
                        WhatsApp / Direct
                      </strong>
                      <small className="block text-xs text-[#4a637d]">
                        Connect directly with our team
                      </small>
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-bold text-[#166d4a]">
                    Start →
                  </span>
                </Link>
              )}
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <EnquiryForm
            defaultAudience={selectedTrack.audience}
            defaultService={selectedTrack.service}
            submitLabel="Request Free Consultation"
            compact={true}
            variant="plain"
          />
        </div>
      </div>
    </section>
  );
}
