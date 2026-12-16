import Link from "next/link";

export default function NotFound() {
  return <section className="mx-auto min-h-[clamp(320px,55svh,470px)] max-w-[1240px] border-t border-[#dfeaf1] px-[clamp(16px,4vw,28px)] pb-[clamp(48px,8svh,90px)] pt-[clamp(40px,7svh,84px)]">
    <p className="mb-6 text-[11px] tracking-[.2em] text-[#e9a323]">INPHA / 404</p>
    <h1 className="max-w-[820px] font-serif text-[clamp(42px,7vw,88px)] leading-[.98] tracking-[-.05em]">This page took a wrong turn.</h1>
    <p className="my-7 max-w-[540px] text-[17px] leading-[1.7] text-[#587391]">The page you are looking for does not exist.</p>
    <Link className="inline-flex items-center gap-3 rounded-full bg-[#ffad13] px-5 py-3.5 font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)]" href="/">Back to home <span>↗</span></Link>
  </section>;
}
