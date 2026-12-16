import Link from "next/link";

const navItems = [
  ["/", "Home"], ["/services", "Services"], ["/school", "School Care"],
  ["/student", "Student Programs"], ["/tech", "Tech Solutions"],
  ["/portfolio", "Our Work"], ["/about", "About"], ["/blog", "Blog"],
];

export default function SiteHeader() {
  return (
    <header className="absolute left-[22px] right-[22px] top-[10px] z-40 mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-4 rounded-[22px] bg-white/95 px-5 py-3 shadow-[0_7px_25px_rgba(39,77,112,0.14)] md:flex-nowrap md:gap-8">
      <Link className="flex min-w-[210px] items-center gap-2.5" href="/" aria-label="INPHA home">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[50%_50%_45%_45%] bg-[linear-gradient(150deg,#ffb31e_20%,#2cbb82_55%,#176abc)] font-serif text-xl font-bold text-white">I</span>
        <span><strong className="block text-[21px] tracking-[.03em] text-[#17477c]">INPHA</strong><small className="mt-0.5 block text-[10px] tracking-[.13em] text-[#7185a0]">Education · Technology · Creative</small></span>
      </Link>
      <nav className="order-3 flex w-full gap-5 overflow-x-auto whitespace-nowrap py-1 md:order-none md:w-auto md:justify-center" aria-label="Primary navigation">
        {navItems.map(([href, label]) => <Link className="text-[15px] text-[#153c68] transition-colors hover:text-[#e9a323]" key={href} href={href}>{label}</Link>)}
      </nav>
      <div className="flex items-center">
        <Link
          className="inline-flex items-center gap-2 rounded-full bg-[#ffad13] px-4 py-2.5 text-xs font-bold text-[#143a66] shadow-[0_8px_18px_rgba(235,163,36,0.25)] transition hover:bg-[#ffc64f]"
          href="/contact"
        >
          <span>Free Consultation</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
