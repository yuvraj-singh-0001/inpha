"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import {
  getServiceBySlug,
  schoolStudentServices,
  studentSkillServices,
  techCreativeServices,
} from "../servicesData";

const AUDIENCE_OPTIONS = [
  "School / Institution",
  "Parent / Student",
  "Business / Startup",
  "Organization",
] as const;

const inputStyle =
  "w-full rounded-xl border border-[#cbdce8] bg-[#fcfdff] px-4 py-3 text-[15px] text-[#123c6d] placeholder:text-[#7f97af] transition focus:border-[#2e79bd] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#2e79bd]/15";

const labelStyle = "mb-1.5 block text-xs font-bold tracking-[0.04em] text-[#284b73]";

function resolveDefaultServiceTitle(defaultService?: string): string {
  if (!defaultService) return "";
  if (defaultService === "annual-function-carnival") {
    return "School Annual Function, Fun Fair & Bootcamp";
  }
  const bySlug = getServiceBySlug(defaultService);
  if (bySlug) return bySlug.title;
  return defaultService;
}

function resolveDefaultAudience(defaultService?: string): string {
  if (!defaultService) return "School / Institution";
  if (defaultService === "annual-function-carnival") return "School / Institution";
  const bySlug = getServiceBySlug(defaultService);
  if (!bySlug) return "Business / Startup";
  if (bySlug.parentHubHref === "/school") return "School / Institution";
  if (bySlug.parentHubHref === "/student") return "Parent / Student";
  return "Business / Startup";
}

export default function EnquiryForm({
  defaultService,
  defaultAudience,
  submitLabel = "Request Free Consultation",
  redirectOnSuccess = true,
  compact = false,
  variant = "card",
}: {
  defaultService?: string;
  defaultAudience?: string;
  submitLabel?: string;
  redirectOnSuccess?: boolean;
  compact?: boolean;
  variant?: "card" | "plain";
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [audience, setAudience] = useState<string>(() =>
    defaultAudience && AUDIENCE_OPTIONS.includes(defaultAudience as (typeof AUDIENCE_OPTIONS)[number])
      ? defaultAudience
      : resolveDefaultAudience(defaultService)
  );
  const [service, setService] = useState<string>(() =>
    resolveDefaultServiceTitle(defaultService)
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    if (defaultService) {
      setService(resolveDefaultServiceTitle(defaultService));
      if (!defaultAudience) {
        setAudience(resolveDefaultAudience(defaultService));
      }
    }
    if (
      defaultAudience &&
      AUDIENCE_OPTIONS.includes(defaultAudience as (typeof AUDIENCE_OPTIONS)[number])
    ) {
      setAudience(defaultAudience);
    }
  }, [defaultService, defaultAudience]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setErrorMessage("Please enter your full name so we know who to address.");
      return;
    }

    if (!trimmedPhone && !trimmedEmail) {
      setStatus("error");
      setErrorMessage("Please share either a phone/WhatsApp number or an email address.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          audience,
          service: service || "General Consultation",
          message: message.trim(),
          sourcePage: pathname || "/",
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.message || "Something went wrong. Please try again.");
        return;
      }

      const ref = data.referenceId || "";
      setReferenceId(ref);
      setStatus("success");

      if (redirectOnSuccess) {
        const params = new URLSearchParams();
        if (service) params.set("service", service);
        if (ref) params.set("ref", ref);
        router.push(`/thanks?${params.toString()}`);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unable to send right now. Please check your connection and try again.");
    }
  }

  if (status === "success" && !redirectOnSuccess) {
    return (
      <div className="rounded-[24px] border border-emerald-200 bg-white p-8 text-center shadow-[0_12px_32px_rgba(32,82,125,0.08)]">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-700">
          ✓
        </div>
        <h3 className="m-0 font-serif text-2xl font-bold text-[#123c6d]">
          Thank you, {name.trim()}!
        </h3>
        <p className="mx-auto mt-2 max-w-[440px] text-sm leading-relaxed text-[#587391]">
          We have received your enquiry for{" "}
          <strong className="text-[#123c6d]">
            {service || "INPHA services"}
          </strong>
          . Our team will review it and reach out with clear next steps.
        </p>
        {referenceId && (
          <p className="mt-3 text-xs font-semibold text-[#4a6a8a]">
            Reference ID: <span className="text-[#123c6d]">{referenceId}</span>
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#cbdce8] px-5 py-2.5 text-xs font-bold text-[#123c6d] transition hover:border-[#ffad13]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const isPlain = variant === "plain";
  const fieldClass = isPlain
    ? "w-full rounded-xl border border-[#dfca8b] bg-white px-4 py-3 text-[15px] text-[#123c6d] placeholder:text-[#7a8fa5] transition focus:border-[#123c6d] focus:outline-none focus:ring-3 focus:ring-[#123c6d]/15"
    : inputStyle;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        isPlain
          ? "w-full bg-transparent p-0"
          : `rounded-[24px] border border-[#dbe7ef] bg-white shadow-[0_14px_36px_rgba(32,82,125,0.08)] ${
              compact ? "p-7 max-sm:p-5" : "p-8 max-sm:p-5"
            }`
      }
    >
      <div className="mb-5">
        <span className={labelStyle}>I am enquiring as *</span>
        <div className="flex flex-wrap gap-2">
          {AUDIENCE_OPTIONS.map((option) => {
            const active = audience === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setAudience(option)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-[#123c6d] bg-[#123c6d] text-white shadow-sm"
                    : "border-[#cbdce8] bg-[#f7fbfe] text-[#355679] hover:border-[#2e79bd]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <div className="col-span-2 max-sm:col-span-1">
          <label className={labelStyle} htmlFor={`service-${compact ? "c" : "f"}`}>
            Which service are you looking for?
          </label>
          <select
            id={`service-${compact ? "c" : "f"}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={fieldClass}
          >
            <option value="">General Consultation / Not sure yet</option>
            <optgroup label="School & Student">
              {schoolStudentServices.map((item) => (
                <option key={item.slug} value={item.title}>
                  {item.number}. {item.title}
                </option>
              ))}
              <option value="School Annual Function, Fun Fair & Bootcamp">
                Annual Function, Safe Fun Fair &amp; Bootcamp
              </option>
            </optgroup>
            <optgroup label="Student Skill Labs (B2B & B2C)">
              {studentSkillServices.map((item) => (
                <option key={item.slug} value={item.title}>
                  {item.number}. {item.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Tech & Creative">
              {techCreativeServices.map((item) => (
                <option key={item.slug} value={item.title}>
                  {item.number}. {item.title}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="col-span-2 max-sm:col-span-1">
          <label className={labelStyle} htmlFor={`name-${compact ? "c" : "f"}`}>
            Your name *
          </label>
          <input
            id={`name-${compact ? "c" : "f"}`}
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Ananya Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelStyle} htmlFor={`phone-${compact ? "c" : "f"}`}>
            Phone / WhatsApp *
          </label>
          <input
            id={`phone-${compact ? "c" : "f"}`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelStyle} htmlFor={`email-${compact ? "c" : "f"}`}>
            Email address
          </label>
          <input
            id={`email-${compact ? "c" : "f"}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@organization.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="col-span-2 max-sm:col-span-1">
          <label className={labelStyle} htmlFor={`msg-${compact ? "c" : "f"}`}>
            Tell us briefly what you need (optional)
          </label>
          <textarea
            id={`msg-${compact ? "c" : "f"}`}
            rows={compact ? 3 : 4}
            placeholder="Share your school name, business goal, timeline, or any questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      {status === "error" && errorMessage && (
        <div
          role="alert"
          aria-live="polite"
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-65 ${
            isPlain
              ? "bg-[#123864] text-white shadow-[0_10px_22px_rgba(18,56,100,0.22)] hover:bg-[#194a85]"
              : "bg-[#ffad13] text-[#143a66] shadow-[0_10px_22px_rgba(235,163,36,0.28)] hover:bg-[#ffc64f]"
          }`}
        >
          <span>
            {status === "submitting" ? "Sending your enquiry..." : submitLabel}
          </span>
          <span aria-hidden="true">↗</span>
        </button>
        <p className={`m-0 text-center text-xs ${isPlain ? "text-[#3f5873]" : "text-[#607995]"}`}>
          No spam. Reviewed directly by the INPHA team with clear scope &amp; next steps.
        </p>
      </div>
    </form>
  );
}
