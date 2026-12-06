import { useState } from "react";
import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { industriesHeader, industriesServed, industryStyles } from "./data";
import type { IndustryItem } from "../../components/data/siteData";

function IndustryFlipCardTablet({
  item,
  delay,
}: {
  item: IndustryItem;
  delay: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const style = industryStyles[item.icon];

  return (
    <ScrollReveal delay={delay}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        onClick={() => setFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        className="group h-[220px] cursor-pointer outline-none"
        style={{ perspective: 1000 }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="liquid-glass absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[8px] p-6"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
              style={{ background: style.accentBar }}
            />
            <div className="flex items-center justify-between">
              <Icon3D name={item.icon} size={32} />
              <span className="rounded-full border border-[#E1E9F5] bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                Tap to Flip
              </span>
            </div>
            <div>
              <h3 className="font-display text-[19px] font-semibold text-[#111827] dark:text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[14px] leading-[1.55] text-[#4B5563] dark:text-[var(--text-muted)]">
                {item.desc}
              </p>
            </div>
          </div>

          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[8px] border border-white/20 p-6 text-white shadow-lg"
            style={{
              background: style.backGradient,
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="flex items-center gap-3">
              <Icon3D name={item.icon} size={28} />
              <h3 className="font-display text-[19px] font-bold text-white">
                {item.title}
              </h3>
            </div>
            <p className="text-[14px] leading-[1.6] text-white/90">
              {item.desc}
            </p>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5EEAD4]">
              Tap to Return
            </span>
          </div>
        </motion.div>
      </div>
    </ScrollReveal>
  );
}

export default function IndustriesTablet() {
  return (
    <section
      id="industries"
      className="border-y border-[#E1E9F5] bg-[#F4F8FD] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[40px] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-5">
          {industriesServed.map((item, idx) => (
            <IndustryFlipCardTablet
              key={item.id}
              item={item}
              delay={(idx % 2) * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
