"use client";

import Link from "next/link";
import { useState } from "react";
import EnquiryForm from "./EnquiryForm";

function GraduationCapIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function CampIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <path d="M3 20h18L12 4 3 20z" />
      <path d="M12 13v7" />
      <path d="M9.5 20 12 14l2.5 6" />
    </svg>
  );
}

function MonitorIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <rect height="14" rx="2" width="20" x="2" y="3" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function ChatBubbleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const tracks = [
  {
    id: "school",
    title: "School enquiry",
    subtitle: "Policy, training, campus setup",
    audience: "School / Institution",
    service: "school-policy-development",
    icon: <GraduationCapIcon />,
    iconStyle: "bg-[#ffad13] text-[#143a66]",
  },
  {
    id: "parent",
    title: "Parent enquiry",
    subtitle: "Summer & winter camps, workshops",
    audience: "Parent / Student",
    service: "summer-camp",
    icon: <CampIcon />,
    iconStyle: "bg-[#ffad13] text-[#143a66]",
  },
  {
    id: "project",
    title: "Project enquiry",
    subtitle: "Apps, websites, creative & social",
    audience: "Business / Startup",
    service: "app-development",
    icon: <MonitorIcon />,
    iconStyle: "bg-[#ffad13] text-[#143a66]",
  },
] as const;

export default function GetInTouchSection({
  id = "get-in-touch",
  fullScreen = false,
}: {
  id?: string;
  fullScreen?: boolean;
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
      className={`w-full scroll-mt-20 bg-[#f4f8fc] px-[clamp(16px,4vw,32px)] pb-[clamp(28px,4.5svh,48px)] pt-[clamp(24px,4svh,44px)] ${
        fullScreen ? "flex min-h-[calc(100svh-76px)] flex-col justify-center" : ""
      }`}
    >
      <div className="relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_10%_95%,rgba(39,179,134,0.22),transparent_40%),linear-gradient(145deg,#123969_0%,#0f2f58_55%,#0b2343_100%)] px-[clamp(18px,3.5vw,44px)] py-[clamp(24px,4svh,42px)] text-white shadow-[0_20px_48px_rgba(11,35,67,0.22)] sm:rounded-[28px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffad13]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/90">
                GET IN TOUCH · FREE CONSULTATION
              </span>
            </div>

            <h2
              id={`${id}-heading`}
              className="mb-2 mt-4 font-serif text-[clamp(28px,3.2vw,42px)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
            >
              Tell us what you need.
              <br />
              We&apos;ll take it from there.
            </h2>

            <p className="m-0 max-w-[460px] text-sm leading-relaxed text-white/75">
              Choose your enquiry type below to pre-fill the quick form—or chat
              with our team directly.
            </p>

            <svg
              aria-hidden="true"
              className="my-4 h-4 w-full max-w-[460px]"
              preserveAspectRatio="none"
              viewBox="0 0 600 18"
            >
              <path
                d="M2 9 C 110 2, 220 16, 330 9 C 440 2, 520 15, 598 8"
                fill="none"
                stroke="#ffad13"
                strokeDasharray="2 9"
                strokeLinecap="round"
                strokeOpacity="0.65"
                strokeWidth="2.2"
              />
            </svg>

            <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
              {tracks.map((track) => {
                const active = selectedTrack.id === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track)}
                    aria-pressed={active}
                    className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-xs transition ${
                      active
                        ? "border-[#ffad13] bg-white/15 shadow-[0_8px_20px_rgba(255,173,19,0.16)]"
                        : "border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.11]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-xs ${track.iconStyle}`}
                      >
                        {track.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="m-0 font-serif text-base font-bold leading-snug text-white">
                          {track.title}
                        </h3>
                        <p className="m-0 mt-0.5 text-[11px] leading-snug text-white/70">
                          {track.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#ffbe3b]">
                      <span>{active ? "Selected in form" : "Select"}</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </button>
                );
              })}

              {whatsappNumber ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left backdrop-blur-xs transition hover:border-[#2fbe81]/70 hover:bg-white/[0.11]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2fbe81] text-white shadow-xs">
                      <ChatBubbleIcon />
                    </div>
                    <div className="min-w-0">
                      <h3 className="m-0 font-serif text-base font-bold leading-snug text-white">
                        WhatsApp
                      </h3>
                      <p className="m-0 mt-0.5 text-[11px] leading-snug text-white/70">
                        Chat directly with our team
                      </p>
                    </div>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6ee7b7]">
                    <span>Start chat</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </a>
              ) : (
                <Link
                  href="/contact?channel=whatsapp"
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left backdrop-blur-xs transition hover:border-[#2fbe81]/70 hover:bg-white/[0.11]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2fbe81] text-white shadow-xs">
                      <ChatBubbleIcon />
                    </div>
                    <div className="min-w-0">
                      <h3 className="m-0 font-serif text-base font-bold leading-snug text-white">
                        WhatsApp / Direct
                      </h3>
                      <p className="m-0 mt-0.5 text-[11px] leading-snug text-white/70">
                        Connect directly with our team
                      </p>
                    </div>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6ee7b7]">
                    <span>Start</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <EnquiryForm
              defaultAudience={selectedTrack.audience}
              defaultService={selectedTrack.service}
              submitLabel="Request Free Consultation"
              compact={true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
