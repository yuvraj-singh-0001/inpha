"use client";

import { useSearchParams } from "next/navigation";

export default function ThanksSummary() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service");
  const ref = searchParams.get("ref");

  return (
    <div className="mx-auto mt-6 max-w-[560px] rounded-2xl border border-[#dbe7ef] bg-white p-6 text-left shadow-[0_8px_24px_rgba(32,82,125,0.06)]">
      <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
        Enquiry summary
      </p>
      <dl className="mb-0 mt-3 space-y-2 text-sm text-[#587391]">
        <div className="flex justify-between gap-4 border-b border-[#edf3f8] pb-2">
          <dt className="font-semibold text-[#123c6d]">Selected service</dt>
          <dd className="m-0 text-right">{service || "General Consultation"}</dd>
        </div>
        {ref && (
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-[#123c6d]">Reference ID</dt>
            <dd className="m-0 font-mono text-xs text-[#1d5a96]">{ref}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
