import Link from "next/link";

const baseButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold shadow-[0_8px_18px_rgba(235,163,36,0.22)] transition sm:py-3.5";

export default function Hero() {
  return (
    <section className="w-full bg-[#f6f9fc]">
      <div className="mx-auto grid min-h-[calc(100svh-76px)] max-w-[1440px] grid-cols-1 items-center gap-[clamp(20px,3.5vw,56px)] px-[clamp(16px,4vw,64px)] py-[clamp(20px,4svh,48px)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      <div className="min-w-0">
        <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#d6e4f2] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#4a6a8a] shadow-xs sm:mb-5 sm:text-[11px] sm:tracking-[0.14em]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate">
            12 Specialized Services · Education &amp; Digital
          </span>
        </div>

        <h1 className="mb-4 mt-0 max-w-[820px] font-serif text-[clamp(34px,5.2vw,70px)] font-bold leading-[1.02] tracking-[-.035em] text-[#123c6d] sm:mb-[22px]">
          Empowering education.
          <br />
          <em className="relative not-italic after:absolute after:bottom-px after:left-0 after:-z-10 after:h-2.5 after:w-full after:bg-[#8ce2b3] sm:after:h-3">
            Enabling innovation.
          </em>
        </h1>

        <p className="max-w-[640px] text-[clamp(15px,1.4vw,19px)] leading-relaxed text-[#587391]">
          INPHA supports schools and students with policy, teacher training,
          campus setup and camps—and helps businesses grow through apps,
          websites, video, design and social media campaigns.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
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

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[#587391]">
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

      <div className="relative min-w-0">
        <div className="relative ml-0 flex h-[clamp(260px,44svh,460px)] flex-col justify-between overflow-hidden rounded-[24px_24px_0_24px] bg-gradient-to-br from-[#e9f2fb] via-[#dcebf8] to-[#cbdff2] p-5 after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-[42%] after:w-full after:bg-[#cfe1f2]/70 sm:ml-6 sm:p-8 lg:ml-[clamp(20px,3vw,64px)]">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1d5a96] sm:text-[11px]">
              Two Connected Lines
            </span>
            <span className="font-serif text-base font-bold text-[#123c6d] sm:text-lg">
              INPHA
            </span>
          </div>
          <div className="relative z-10 flex flex-col gap-1.5 text-right">
            <span className="font-serif text-[clamp(28px,3.2vw,42px)] font-bold leading-none text-[#123c6d]">
              12 Services
            </span>
            <span className="text-[11px] font-semibold text-[#4a6a8a] sm:text-xs">
              School Care · Student Camps · Tech &amp; Creative
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-0">
          <div className="z-20 flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-[0_10px_26px_rgba(40,78,112,0.14)] sm:absolute sm:left-0 sm:top-16 sm:p-[13px] max-[420px]:col-span-2">
            <b className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2fbe81] text-base text-white sm:h-10 sm:w-10 sm:text-xl">
              ✦
            </b>
            <span className="min-w-0">
              <strong className="block truncate text-xs text-[#234b75] sm:text-[13px]">
                One connected team
              </strong>
              <small className="block truncate text-[10px] text-[#6b86a0] sm:text-[11px]">
                Education · Technology · Creative
              </small>
            </span>
          </div>

          <div className="z-20 flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-[0_10px_26px_rgba(40,78,112,0.14)] sm:absolute sm:bottom-12 sm:left-4 sm:p-[13px] max-[420px]:col-span-2">
            <b className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ffb31a] text-base text-white sm:h-10 sm:w-10 sm:text-xl">
              ↗
            </b>
            <span className="min-w-0">
              <strong className="block truncate text-xs text-[#234b75] sm:text-[13px]">
                Tailored proposals
              </strong>
              <small className="block truncate text-[10px] text-[#6b86a0] sm:text-[11px]">
                Schools &amp; growing brands
              </small>
            </span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
