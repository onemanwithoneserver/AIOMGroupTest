import { motion } from "motion/react";
import LayersIcon from "@mui/icons-material/Layers";
import PsychologyIcon from "@mui/icons-material/Psychology";
import ScrollReveal from "../animations/ScrollReveal";
import TiltCard from "../animations/TiltCard";
import {
  aiLifecycleSteps,
  assetUrl,
  robotSquad,
  serviceCards,
} from "../../data/siteData";

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-22">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-[var(--primary-soft)] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] dark:text-blue-300">
            <LayersIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-[2.85rem]">
            Precision{" "}
            <span className="gradient-text">IT, Cloud &amp; AI Services</span>
          </h2>
          <p className="mt-4 text-base text-[var(--text-muted)]">
            Luxury-grade engineering built for healthcare networks, banking,
            insurance, telecom, and mission-critical digital transformation.
          </p>
        </ScrollReveal>

        {/* Ultra-Luxury 2x2 Bento Grid with 3D Interactive Tilt & Specular Glare */}
        <div className="grid gap-5 md:grid-cols-2">
          {serviceCards.map((service, idx) => (
            <ScrollReveal key={service.id} delay={(idx % 2) * 0.08}>
              <TiltCard
                accent={service.accent}
                className="luxury-glass flex h-full flex-col gap-5 overflow-hidden rounded-[26px] p-6 transition-all hover:border-blue-500/35 hover:shadow-[var(--shadow-lg)] sm:flex-row sm:items-center sm:p-7"
              >
                <div
                  className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-35"
                  style={{ backgroundColor: service.accent }}
                  aria-hidden="true"
                />

                {/* Visual Slot: 5 Mini AI Agents cluster for AI Models & Automation; Specialist Robot for others */}
                {service.id === "ai" ? (
                  <div className="relative z-10 flex h-36 w-36 shrink-0 flex-wrap items-center justify-center gap-1">
                    {aiLifecycleSteps.map((agent, aIdx) => (
                      <motion.img
                        key={agent.step}
                        src={assetUrl(agent.image)}
                        alt={agent.agentName}
                        width={56}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        animate={{ y: [0, aIdx % 2 === 0 ? -4 : -2, 0] }}
                        transition={{
                          duration: 3 + aIdx * 0.35,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-12 w-12 object-contain drop-shadow-[0_8px_12px_rgba(124,58,237,0.24)] transition-transform duration-300 group-hover:scale-110"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="relative z-10 flex h-32 w-32 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-108 group-hover:-rotate-2 sm:h-36 sm:w-36">
                    <img
                      src={assetUrl(service.robotImg)}
                      alt={service.title}
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(15,23,42,0.2)]"
                    />
                  </div>
                )}

                <div className="relative z-10 flex min-w-0 flex-1 flex-col">
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.12em]"
                    style={{ color: service.accent }}
                  >
                    {service.subtitle}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-[var(--text)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {service.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Ultra-Luxury AI Models & Automation — 5 Mini AI Agents Showcase */}
        <ScrollReveal className="luxury-glass mt-8 overflow-hidden rounded-[28px] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-blue-600/20 bg-[var(--primary-soft)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563eb] dark:text-blue-300">
                <PsychologyIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                <span>AI Models &amp; Automation Agents</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text)] sm:text-[1.85rem]">
                5 Specialized Mini AI Agents Powering Every Stage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                Each AIOM deployment orchestrates five dedicated autonomous
                stages — from discovery and training through validation,
                production launch, and continuous self-optimization.
              </p>
            </div>

            {/* Compact AIOM Specialist Mascot Trio Accent */}
            <div className="hidden items-end gap-1 lg:flex">
              {robotSquad.map((bot, idx) => (
                <img
                  key={bot.id}
                  src={assetUrl(bot.image)}
                  alt={bot.name}
                  width={68}
                  height={68}
                  loading="lazy"
                  decoding="async"
                  className={`h-14 w-16 object-contain drop-shadow-md ${
                    idx === 1 ? "scale-110" : "opacity-90"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 5 Mini AI Agent Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {aiLifecycleSteps.map((agent, idx) => (
              <motion.div
                key={agent.step}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group relative flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/80 p-5 text-center transition-all hover:border-blue-500/40 hover:shadow-[var(--shadow-md)]"
              >
                <div
                  className="pointer-events-none absolute top-3 h-16 w-16 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: agent.accent }}
                  aria-hidden="true"
                />
                <motion.img
                  src={assetUrl(agent.image)}
                  alt={`${agent.agentName} — ${agent.title}`}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-10 h-20 w-20 object-contain drop-shadow-[0_12px_18px_rgba(15,23,42,0.2)] transition-transform duration-300 group-hover:scale-110"
                />

                <span
                  className="mt-2 rounded-full px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-white"
                  style={{ backgroundColor: agent.accent }}
                >
                  {agent.step} &bull; {agent.agentName}
                </span>

                <h4 className="mt-2 text-base font-bold text-[var(--text)]">
                  {agent.title}
                </h4>
                <p className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                  {agent.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
