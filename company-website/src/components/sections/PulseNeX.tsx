import { motion } from "motion/react";
import ScrollReveal from "../animations/ScrollReveal";
import { pulsenexShowcase } from "../../data/siteData";

export default function PulseNeX() {
  return (
    <section
      id="pulsenex"
      className="bg-white py-24 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-7 sm:p-10 lg:p-14">
            {/* Two Soft Glow Circles: Blue top-left & Mint bottom-right */}
            <div
              className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1D4ED8]/35 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#5EEAD4]/22 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
              {/* Left Column */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#5EEAD4"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21s-7-4.5-9.2-8.8C1 8.8 3.2 5 6.8 5c2.1 0 3.9 1.1 5.2 2.8C13.3 6.1 15.1 5 17.2 5 20.8 5 23 8.8 21.2 12.2 19 16.5 12 21 12 21z" />
                  </svg>
                  <span>{pulsenexShowcase.badge}</span>
                </div>

                <h2 className="mt-5 font-display text-[clamp(34px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                  {pulsenexShowcase.headlineLead}{" "}
                  <span className="text-[#5EEAD4]">
                    {pulsenexShowcase.headlineAccent}
                  </span>
                </h2>

                <p className="mt-5 text-[16px] leading-[1.7] text-white/[0.84]">
                  {pulsenexShowcase.paragraph}
                </p>

                <div className="mt-7">
                  <motion.a
                    href={pulsenexShowcase.ctaHref}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 text-[15px] font-bold text-[#0B2545] shadow-lg transition-colors hover:bg-[#F4F8FD]"
                  >
                    <span>{pulsenexShowcase.ctaLabel}</span>
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M13 6l6 6-6 6" />
                    </svg>
                  </motion.a>
                </div>

                {/* 2-Column List of 6 Check-Marked Features */}
                <ul className="mt-9 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {pulsenexShowcase.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-[14.5px] font-medium text-white"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#5EEAD4"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Frosted Glass Integration Card */}
              <div className="rounded-[24px] border border-white/15 bg-white/[0.08] p-6 backdrop-blur-xl sm:p-8">
                <h3 className="font-display text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white">
                  {pulsenexShowcase.cardTitle}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-white/[0.82]">
                  {pulsenexShowcase.cardSubtitle}
                </p>

                <div className="mt-6 space-y-3">
                  {pulsenexShowcase.apps.map((app) => (
                    <motion.div
                      key={app.name}
                      whileHover={{ x: 4 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 26,
                      }}
                      className="flex items-stretch gap-3.5 rounded-2xl border border-white/12 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.11]"
                    >
                      <span
                        className="w-1 shrink-0 rounded-full"
                        style={{ backgroundColor: app.barColor }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h4 className="font-display text-[15.5px] font-semibold text-white">
                          {app.name}
                        </h4>
                        <p className="mt-0.5 text-[13.5px] leading-[1.55] text-white/[0.82]">
                          {app.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
