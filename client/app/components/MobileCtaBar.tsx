"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileCtaBar() {
  const pathname = usePathname();

  if (pathname === "/contact" || pathname === "/thanks") {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#dbe7ef] bg-white/95 px-4 py-2.5 shadow-[0_-6px_20px_rgba(18,56,100,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-[540px] items-center gap-2.5">
        <Link
          href="/services"
          className="inline-flex flex-1 items-center justify-center rounded-full border border-[#cbdce8] bg-[#f7fbfe] px-3 py-2.5 text-xs font-bold text-[#123c6d]"
        >
          12 Services
        </Link>
        <Link
          href="/contact"
          className="inline-flex flex-[1.5] items-center justify-center gap-1.5 rounded-full bg-[#ffad13] px-4 py-2.5 text-xs font-bold text-[#143a66] shadow-[0_4px_12px_rgba(235,163,36,0.25)]"
        >
          <span>Get Free Consultation</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
