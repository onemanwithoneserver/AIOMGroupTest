import { motion } from "motion/react";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  GlassSpotlightCard,
  ParallaxFrame,
} from "../../components/animations/LiquidPrimitives";
import { assetUrl } from "../../components/data/siteData";
import {
  missionPillars,
  storyMissionHeader,
  visionMottos,
} from "./data";

export default function StoryMissionDesktop() {
  return (
    <section
      id="story-mission"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/14 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <div className="grid grid-cols-[1.05fr_0.95fr] items-center gap-10">
          {/* Left: Header + 2 Vision Motto Cards */}
          <div>
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
                <FlagOutlinedIcon
                  sx={{ fontSize: 16, color: "#0D9488" }}
                  aria-hidden="true"
                />
                <span>{storyMissionHeader.badge}</span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
                {storyMissionHeader.headlineLead}{" "}
                <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                  {storyMissionHeader.headlineAccent}
                </span>
              </h2>

              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
                {storyMissionHeader.subtitle}
              </p>
            </ScrollReveal>

            <div className="mt-7 space-y-4">
              {visionMottos.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 0.08}>
                  <motion.article
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="liquid-glass rounded-[8px] p-6"
                    style={{ borderLeftWidth: "3px", borderLeftColor: item.accent }}
                  >
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                      style={{ color: item.accent }}
                    >
                      {item.tag}
                    </span>
                    <h3 className="mt-1.5 font-display text-[21px] font-extrabold leading-[1.25] text-[#0F172A] dark:text-white">
                      “{item.quote}”
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
                      {item.description}
                    </p>
                  </motion.article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right: Warm Human-First Healthcare Photo */}
          <ScrollReveal delay={0.1}>
            <ParallaxFrame offset={18}>
              <div className="liquid-glass relative overflow-hidden rounded-[8px] p-3">
                <div className="relative overflow-hidden rounded-[8px]">
                  <img
                    src={assetUrl(storyMissionHeader.careImage)}
                    alt={storyMissionHeader.careImageAlt}
                    className="h-[420px] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,37,69,0.86)_100%)]"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-[8px] border border-white/20 bg-slate-950/60 p-4 text-white backdrop-blur-md">
                    <div className="font-display text-[17px] font-bold">
                      {storyMissionHeader.careCaptionTitle}
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-slate-200">
                      {storyMissionHeader.careCaptionDesc}
                    </p>
                  </div>
                </div>
              </div>
            </ParallaxFrame>
          </ScrollReveal>
        </div>

        {/* 3 Crisp Mission Pillars with Human 3D Icons */}
        <div className="mt-8 grid grid-cols-3 gap-6">
          {missionPillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.id} delay={idx * 0.08}>
              <GlassSpotlightCard
                className="flex h-full flex-col p-7"
                style={{ borderTopWidth: "2px", borderTopColor: pillar.accent }}
              >
                <div className="h-14 w-14 overflow-hidden rounded-[8px] border border-[#CBD5E1]/70 bg-white p-1 shadow-xs">
                  <img
                    src={assetUrl(pillar.iconImg)}
                    alt={pillar.title}
                    width={52}
                    height={52}
                    className="h-full w-full rounded-[4px] object-cover"
                  />
                </div>
                <h3 className="mt-4 font-display text-[19px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {pillar.desc}
                </p>
              </GlassSpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
