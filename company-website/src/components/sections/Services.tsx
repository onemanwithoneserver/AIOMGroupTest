import { motion } from "motion/react";
import ScrollReveal from "../animations/ScrollReveal";
import {
  serviceOfferings,
  type ServiceOffering,
} from "../../data/siteData";

function ServiceOutlineIcon({
  icon,
  color,
}: {
  icon: ServiceOffering["icon"];
  color: string;
}) {
  const shared = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "code":
      return (
        <svg {...shared}>
          <path d="M8 9l-4 3 4 3" />
          <path d="M16 9l4 3-4 3" />
          <path d="M13.5 6l-3 12" />
        </svg>
      );
    case "spark":
      return (
        <svg {...shared}>
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
          <path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...shared}>
          <path d="M7.5 18h9.2a4.3 4.3 0 0 0 .8-8.5A5.5 5.5 0 0 0 6.8 11 3.6 3.6 0 0 0 7.5 18z" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M10.5 18h3" />
        </svg>
      );
    case "browser":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18" />
          <path d="M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
    case "pen":
      return (
        <svg {...shared}>
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.6 7.6" />
          <circle cx="11" cy="11" r="1.5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.7-3.8" />
        </svg>
      );
    case "database":
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
  }
}

export default function Services() {
  function handleServiceInquiry(
    e: React.MouseEvent<HTMLAnchorElement>,
    serviceTitle: string
  ) {
    e.preventDefault();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
      contactEl.setAttribute("data-selected-service", serviceTitle);
    }
  }

  return (
    <section
      id="services"
      className="bg-white py-24 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        {/* Centered Header */}
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span
              className="h-2 w-2 rounded-full bg-[#1D4ED8]"
              aria-hidden="true"
            />
            <span>OUR SERVICES</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            End-to-End{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              Technology Services
            </span>
          </h2>

          <p className="mt-4 text-[16px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            From initial concept and architectural design to global deployment
            and maintenance, we cover every dimension of enterprise technology.
          </p>
        </ScrollReveal>

        {/* 8-Card Grid (4 per row desktop, 2 tablet, 1 mobile; no bots/mascots) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceOfferings.map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 4) * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-[24px] border border-[#E1E9F5] bg-[#F7FAFE] p-6 transition-colors duration-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:bg-slate-900/70"
              >
                {/* Soft Tinted Outline Icon Tile (1.8px stroke) */}
                <div
                  className="grid h-12 w-12 place-items-center rounded-2xl border border-[#E1E9F5]/80 dark:border-slate-700/70"
                  style={{ backgroundColor: service.bgTint }}
                >
                  <ServiceOutlineIcon
                    icon={service.icon}
                    color={service.color}
                  />
                </div>

                <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
                  {service.desc}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E1E9F5] pt-4 text-[13.5px] font-medium text-[#111827] dark:border-slate-800 dark:text-slate-200">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <a
                    href={service.link}
                    onClick={(e) => handleServiceInquiry(e, service.title)}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-bold text-[#1D4ED8] transition-colors hover:text-[#0F766E] dark:text-sky-400"
                  >
                    <span>Get the Service</span>
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
