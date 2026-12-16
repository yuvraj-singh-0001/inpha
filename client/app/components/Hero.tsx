import Link from "next/link";

const baseButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-bold shadow-[0_8px_18px_rgba(235,163,36,0.22)] transition";

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-[min(700px,100svh)] max-w-[1400px] grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] items-center gap-[clamp(28px,4vw,64px)] bg-[#f6f9fc] px-[clamp(28px,5vw,76px)] pb-[58px] pt-[clamp(112px,9vw,140px)] max-md:grid-cols-1 max-md:gap-6 max-md:px-6 max-md:pb-12 max-md:pt-28 max-sm:px-5">
      <div className="min-w-0">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a] shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>12 Specialized Services · Education &amp; Digital</span>
        </div>

        <h1 className="mb-[22px] mt-0 max-w-[820px] font-serif text-[clamp(42px,5vw,72px)] font-bold leading-[.98] tracking-[-.04em] text-[#123c6d] max-md:text-[clamp(40px,8vw,60px)] max-sm:text-[clamp(36px,10.5vw,48px)]">
          Empowering education.
          <br />
          <em className="relative not-italic after:absolute after:bottom-px after:left-0 after:-z-10 after:h-3 after:w-full after:bg-[#8ce2b3]">
            Enabling innovation.
          </em>
        </h1>

        <p className="max-w-[640px] text-[clamp(16px,1.35vw,19px)] leading-relaxed text-[#587391]">
          INPHA supports schools and students with policy, teacher training,
          campus setup and camps—and helps businesses grow through apps,
          websites, video, design and social media campaigns.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 max-md:flex-col max-md:items-stretch">
          <Link
            className={`${baseButton} bg-[#ffad13] text-[#143a66] hover:bg-[#ffc64f]`}
            href="#consultation"
          >
            Get Free Consultation <span aria-hidden="true">↗</span>
          </Link>
          <Link
            className={`${baseButton} bg-[#2e79bd] text-white shadow-[0_8px_18px_rgba(46,121,189,0.22)] hover:bg-[#2365a3]`}
            href="/school"
          >
            For schools <span aria-hidden="true">→</span>
          </Link>
          <Link
            className={`${baseButton} border-2 border-[#c9d8e6] bg-white text-[#143a66] shadow-none hover:border-[#2e79bd]`}
            href="/tech"
          >
            For businesses <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[#587391]">
          <span>
            <b className="text-emerald-500">✓</b> &nbsp; On-site &amp; online
            delivery
          </span>
          <span>
            <b className="text-emerald-500">✓</b> &nbsp; School &amp; student
            programs
          </span>
          <span>
            <b className="text-emerald-500">✓</b> &nbsp; App, web &amp; creative
            studio
          </span>
        </div>
      </div>

      <div className="relative min-h-[540px] max-md:mt-3 max-md:min-h-[380px]">
        <div className="relative ml-[clamp(28px,4vw,80px)] mt-5 flex h-[490px] flex-col justify-between overflow-hidden rounded-[24px_24px_0_24px] bg-gradient-to-br from-[#e9f2fb] via-[#dcebf8] to-[#cbdff2] p-8 after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-[42%] after:w-full after:bg-[#cfe1f2]/70 max-md:ml-[24px] max-md:h-[360px]">
          <div className="relative z-10 flex items-center justify-between">
            <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1d5a96]">
              Two Connected Lines
            </span>
            <span className="font-serif text-lg font-bold text-[#123c6d]">
              INPHA
            </span>
          </div>
          <div className="relative z-10 flex flex-col gap-2 text-right">
            <span className="font-serif text-[clamp(30px,3vw,42px)] font-bold leading-none text-[#123c6d]">
              12 Services
            </span>
            <span className="text-xs font-semibold text-[#4a6a8a]">
              School Care · Student Camps · Tech &amp; Creative
            </span>
          </div>
        </div>

        <div className="absolute left-3 top-[78px] z-20 flex items-center gap-2.5 rounded-[18px] bg-white p-[13px] shadow-[0_12px_30px_rgba(40,78,112,0.16)] max-md:left-0 max-md:top-[64px]">
          <b className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#2fbe81] text-xl text-white">
            ✦
          </b>
          <span>
            <strong className="block text-[13px] text-[#234b75]">
              One connected team
            </strong>
            <small className="block text-[11px] text-[#6b86a0]">
              Education · Technology · Creative
            </small>
          </span>
        </div>

        <div className="absolute bottom-[95px] left-[28px] z-20 flex items-center gap-2.5 rounded-[18px] bg-white p-[13px] shadow-[0_12px_30px_rgba(40,78,112,0.16)] max-md:bottom-[42px] max-md:left-2">
          <b className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#ffb31a] text-xl text-white">
            ↗
          </b>
          <span>
            <strong className="block text-[13px] text-[#234b75]">
              Tailored proposals
            </strong>
            <small className="block text-[11px] text-[#6b86a0]">
              Built for schools &amp; growing brands
            </small>
          </span>
        </div>
      </div>
    </section>
  );
}
