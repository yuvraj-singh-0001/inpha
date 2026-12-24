import Link from "next/link";

const baseButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold shadow-[0_8px_18px_rgba(235,163,36,0.22)] transition sm:py-3.5";

export default function Hero() {
  return (
    <section className="w-full bg-[#f6f9fc]">
      <div className="mx-auto grid min-h-[calc(100svh-76px)] max-w-[1280px] grid-cols-1 items-center gap-[clamp(24px,4vw,56px)] px-[clamp(20px,5vw,48px)] py-[clamp(28px,5svh,56px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="min-w-0">
          <h1 className="mb-4 mt-0 max-w-[720px] font-serif text-[clamp(28px,3.3vw,48px)] font-bold leading-[1.12] tracking-[-.025em] text-[#123c6d] sm:mb-5">
            School Support, Summer Camps &amp;{" "}
            <em className="relative inline-block not-italic after:absolute after:bottom-0.5 after:left-0 after:-z-10 after:h-2.5 after:w-full after:bg-[#8ce2b3] sm:after:h-3">
              App &amp; Website Development.
            </em>
          </h1>

          <p className="m-0 max-w-[640px] text-[clamp(15.5px,1.35vw,18px)] leading-[1.7] text-[#4a6583]">
            INPHA connects education and technology under one roof—helping
            schools with{" "}
            <strong className="font-semibold text-[#123c6d]">
              policy development, teacher training, campus setup, and student
              summer &amp; winter camps
            </strong>
            , while serving businesses as a dedicated{" "}
            <strong className="font-semibold text-[#123c6d]">
              app development, website development, creative design, and social
              media partner
            </strong>
            .
          </p>

          <div className="mt-6 flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch">
            <Link
              className={`${baseButton} bg-[#ffad13] text-[#143a66] hover:bg-[#ffc64f]`}
              href="#get-in-touch"
            >
              Get Free Consultation <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className={`${baseButton} bg-[#2e79bd] text-white shadow-[0_8px_18px_rgba(46,121,189,0.22)] hover:bg-[#2365a3]`}
              href="/school"
            >
              School &amp; Summer Camps <span aria-hidden="true">→</span>
            </Link>
            <Link
              className={`${baseButton} border-2 border-[#c9d8e6] bg-white text-[#143a66] shadow-none hover:border-[#2e79bd]`}
              href="/appweb"
            >
              App &amp; Web Services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-semibold text-[#355679]">
            <span>
              <b className="text-emerald-500">✓</b> &nbsp; School policy &amp;
              teacher training
            </span>
            <span>
              <b className="text-emerald-500">✓</b> &nbsp; Summer &amp; winter
              student camps
            </span>
            <span>
              <b className="text-emerald-500">✓</b> &nbsp; App, website &amp;
              brand development
            </span>
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative ml-0 flex h-[clamp(260px,42svh,420px)] flex-col justify-between overflow-hidden rounded-[24px_24px_0_24px] bg-gradient-to-br from-[#e9f2fb] via-[#dcebf8] to-[#cbdff2] p-5 after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-[42%] after:w-full after:bg-[#cfe1f2]/70 sm:ml-8 sm:p-7">
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1d5a96] sm:text-[11px]">
                Two Connected Lines
              </span>
              <span className="font-serif text-base font-bold text-[#123c6d] sm:text-lg">
                INPHA
              </span>
            </div>
            <div className="relative z-10 flex flex-col gap-1.5 text-right">
              <span className="font-serif text-[clamp(26px,3vw,38px)] font-bold leading-none text-[#123c6d]">
                12 Services
              </span>
              <span className="text-[11px] font-semibold text-[#4a6a8a] sm:text-xs">
                School Care · Summer Camps · App &amp; Web Dev
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-0">
            <div className="z-20 flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-[0_10px_26px_rgba(40,78,112,0.14)] sm:absolute sm:left-0 sm:top-20 sm:p-[13px] max-[420px]:col-span-2">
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
