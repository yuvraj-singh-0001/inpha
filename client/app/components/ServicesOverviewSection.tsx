import Link from "next/link";
import {
  getServiceHref,
  schoolStudentServices,
  serviceLines,
  techCreativeServices,
  type ServiceItem,
} from "../servicesData";

function GraduationCapIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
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

function MonitorIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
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

function ServiceRow({
  service,
  linkToAnchorOnly = false,
}: {
  service: ServiceItem;
  linkToAnchorOnly?: boolean;
}) {
  const href = linkToAnchorOnly
    ? `#${service.slug}`
    : getServiceHref(service);

  return (
    <li className="border-b border-[#e8eff6] last:border-b-0">
      <Link
        className="group -mx-2.5 flex items-center justify-between gap-3 rounded-xl px-2.5 py-3.5 transition-colors hover:bg-[#f6fafe] focus-visible:bg-[#f6fafe] focus-visible:outline-none"
        href={href}
      >
        <span className="flex items-center gap-3.5">
          <span className="inline-flex min-w-[30px] items-center justify-center rounded-full bg-[#fef6dc] px-2 py-0.5 text-[11px] font-bold tabular-nums text-[#b87a08] transition-colors group-hover:bg-[#ffad13] group-hover:text-[#143a66] group-focus-visible:bg-[#ffad13] group-focus-visible:text-[#143a66]">
            {service.number}
          </span>
          <span className="text-[15px] font-medium leading-snug text-[#123c6d] transition-colors group-hover:text-[#1d5a96] group-focus-visible:text-[#1d5a96]">
            {service.title}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="text-sm font-semibold text-[#1d5a96] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          →
        </span>
      </Link>
    </li>
  );
}

export default function ServicesOverviewSection({
  badgeNumber = "03",
  badgeLabel = "SERVICES",
  heading = "Everything INPHA does",
  subheading = "Twelve services, two connected lines.",
  showAllServicesButton = true,
  linkToAnchorOnly = false,
  id = "services-overview",
}: {
  badgeNumber?: string;
  badgeLabel?: string;
  heading?: string;
  subheading?: string;
  showAllServicesButton?: boolean;
  linkToAnchorOnly?: boolean;
  id?: string;
}) {
  const schoolLine = serviceLines["school-student"];
  const techLine = serviceLines["tech-creative"];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="w-full border-t border-[#dbe7ef] bg-[#f1f7fd] px-[clamp(22px,5vw,76px)] pb-10 pt-[clamp(56px,6vw,84px)]"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d6e4f2] bg-[#e5effa] px-2.5 py-1">
              <span className="rounded-full bg-[#ffad13] px-2 py-0.5 text-[11px] font-bold leading-none text-[#143a66]">
                {badgeNumber}
              </span>
              <span className="pr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#4a6a8a]">
                {badgeLabel}
              </span>
            </div>
            <h2
              id={`${id}-heading`}
              className="mb-1.5 mt-3.5 font-serif text-[clamp(32px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#123c6d]"
            >
              {heading}
            </h2>
            <p className="m-0 text-[15px] text-[#587391]">{subheading}</p>
          </div>

          {showAllServicesButton && (
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#c9d8e6] bg-white px-5 py-2.5 text-sm font-semibold text-[#123c6d] shadow-[0_4px_12px_rgba(32,82,125,0.06)] transition hover:border-[#ffad13] hover:bg-[#fffbf0]"
            >
              <span>All services</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 items-stretch gap-6 max-lg:grid-cols-1">
          <article className="rounded-[24px] border border-[#e3edf5] bg-white p-8 shadow-[0_12px_34px_rgba(32,82,125,0.06)] max-sm:p-6">
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#edf4fb] text-[#337ab7]">
                <GraduationCapIcon />
              </div>
              <div>
                <h3 className="m-0 font-serif text-[22px] font-bold leading-tight text-[#123c6d]">
                  <Link
                    href={schoolLine.hubHref}
                    className="transition-colors hover:text-[#1d5a96]"
                  >
                    {schoolLine.title}
                  </Link>
                </h3>
                <p className="m-0 mt-0.5 text-[13px] text-[#607995]">
                  {schoolLine.subtitle}
                </p>
              </div>
            </div>

            <ul className="m-0 list-none p-0">
              {schoolStudentServices.map((service) => (
                <ServiceRow
                  key={service.slug}
                  service={service}
                  linkToAnchorOnly={linkToAnchorOnly}
                />
              ))}
            </ul>
          </article>

          <article className="rounded-[24px] border border-[#e3edf5] bg-white p-8 shadow-[0_12px_34px_rgba(32,82,125,0.06)] max-sm:p-6">
            <div className="mb-6 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-[#ffbe33] to-[#f59e0b] text-[#143a66] shadow-[0_8px_18px_rgba(245,158,11,0.32)]">
                <MonitorIcon />
              </div>
              <div>
                <h3 className="m-0 font-serif text-[22px] font-bold leading-tight text-[#123c6d]">
                  <Link
                    href={techLine.hubHref}
                    className="transition-colors hover:text-[#1d5a96]"
                  >
                    {techLine.title}
                  </Link>
                </h3>
                <p className="m-0 mt-0.5 text-[13px] text-[#607995]">
                  {techLine.subtitle}
                </p>
              </div>
            </div>

            <ul className="m-0 list-none p-0">
              {techCreativeServices.map((service) => (
                <ServiceRow
                  key={service.slug}
                  service={service}
                  linkToAnchorOnly={linkToAnchorOnly}
                />
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
