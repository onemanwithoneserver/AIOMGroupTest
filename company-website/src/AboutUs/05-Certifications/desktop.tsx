import { motion } from "motion/react";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { GlassSpotlightCard } from "../../components/animations/LiquidPrimitives";
import { assetUrl } from "../../components/data/siteData";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { Icon3D } from "../../components/ui/Icon3D";
import { RotatingCtaTitle } from "./RotatingCtaTitle";
import {
  aboutCtaBanner,
  certificationsHeader,
  certificationsList,
  type CertificationsProps,
} from "./data";

export default function CertificationsDesktop({
  onNavigate,
}: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="flex items-end justify-between gap-10">
          <div className="max-w-[740px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <VerifiedUserOutlinedIcon
                sx={{ fontSize: 16, color: "#0D9488" }}
                aria-hidden="true"
              />
              <span>{certificationsHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {certificationsHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {certificationsHeader.headlineAccent}
              </span>
            </h2>
          </div>

          <div className="flex max-w-[440px] flex-wrap justify-end gap-2">
            {certificationsHeader.summaryPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex min-h-[34px] items-center rounded-full border border-[#CBD5E1]/80 bg-[#F7FAFE] px-3.5 text-[12.5px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-6">
          {certificationsList.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 0.06}>
              <GlassSpotlightCard
                className="group flex h-full flex-col p-7"
                style={{
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderTopWidth: "2px",
                  borderTopColor: cert.accent,
                  borderRightColor: `${cert.accent}55`,
                  borderBottomColor: `${cert.accent}55`,
                  borderLeftColor: `${cert.accent}55`,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon3D name={cert.icon} size={44} bgGradient={cert.accent} />
                  <span
                    className="rounded-full px-3 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.06em]"
                    style={{
                      backgroundColor: `${cert.accent}14`,
                      color: cert.accent,
                    }}
                  >
                    {cert.code}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {cert.category}
                  </span>
                  <span className="rounded-full border border-[#CBD5E1]/70 bg-white/90 px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F766E] opacity-0 transition-all duration-200 group-hover:opacity-100 dark:border-slate-700 dark:bg-slate-800 dark:text-[#5EEAD4]">
                    {cert.status}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-[19px] font-bold tracking-[-0.015em] text-[#0F172A] dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {cert.desc}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#CBD5E1]/75 bg-white/90 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassSpotlightCard>
            </ScrollReveal>
          ))}
        </div>

        
        <ScrollReveal delay={0.14}>
          <div className="mt-12 overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-9 text-white shadow-xl">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="h-[76px] w-[76px] shrink-0  rounded-[8px] p-1 shadow-[0_12px_28px_-6px_rgba(2,6,23,0.45)]">
                  <img
                    src={assetUrl("/images/about/icon-human-team.png")}
                    alt="AIOM Collaboration & Partnership"
                    width={72}
                    height={72}
                    className="h-full w-full rounded-[4px] object-cover"
                  />
                </div>
                <div className="max-w-[660px]">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    {aboutCtaBanner.eyebrow}
                  </span>
                  <RotatingCtaTitle
                    prefix={aboutCtaBanner.fixedPrefix}
                    suffixes={aboutCtaBanner.rotatingSuffixes}
                    className="mt-2 font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white"
                  />
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-3">
                <div className="flex items-center gap-3">
                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("contact");
                    }}
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-bold text-[#0F172A] shadow-md transition-colors hover:bg-[#F1F5F9]"
                  >
                    <span>{aboutCtaBanner.primaryLabel}</span>
                    <HoverArrow size={16} />
                  </motion.a>

                  <a
                    href="#services"
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("home", "#services");
                    }}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    {aboutCtaBanner.secondaryLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
