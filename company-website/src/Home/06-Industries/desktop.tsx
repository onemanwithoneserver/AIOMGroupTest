import { useState } from "react";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import {
  exactIndustries,
  industriesHeader,
  type ExactIndustryCard,
} from "./data";

function FlipSectorCard({
  item,
  isActive,
  hasActive,
  onActivate,
  onDeactivate,
  onToggle,
}: {
  item: ExactIndustryCard;
  isActive: boolean;
  hasActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onToggle: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      className="group relative h-[184px] cursor-pointer rounded-[8px] outline-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        perspective: "1600px",
        flex: isActive ? "1.65 1 0%" : hasActive ? "0.85 1 0%" : "1 1 0%",
        maxWidth: isActive ? "280px" : hasActive ? "165px" : "195px",
        transform: isActive ? "translateY(-8px) scale(1.02)" : "translateY(0)",
        opacity: hasActive && !isActive ? 0.88 : 1,
        zIndex: isActive ? 10 : 2,
      }}
    >
      <div
        className="relative h-full w-full rounded-[8px] text-center transition-transform duration-700 ease-[cubic-bezier(0.2,0.85,0.25,1)]"
        style={{
          transformStyle: "preserve-3d",
          transform: isActive ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >        <div
          className="liquid-glass absolute inset-0 flex flex-col items-center justify-center gap-3.5 overflow-hidden rounded-[8px] px-3 py-4"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(0deg) translateZ(1px)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center transition-all duration-300"
            style={{
              backgroundColor: item.frontIconGradient,
              opacity: isActive ? 1 : 0,
              transform: isActive ? "scaleX(1)" : "scaleX(0)",
            }}
          />

          <Icon3D
            name={item.icon}
            size={48}
            bgGradient={item.frontIconGradient}
            hoverGradient={item.frontIconHoverGradient}
            glowColor={item.iconGlow}
          />

          <h4 className="font-display text-[15px] font-bold leading-snug tracking-[-0.015em] text-[#0F172A] dark:text-white">
            {item.title}
          </h4>
        </div>        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-[8px] border border-white/30 px-4 py-3 text-center text-white shadow-[0_22px_44px_-8px_rgba(15,23,42,0.32)]"
          style={{
            background: item.backGradient,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg) translateZ(1px)",
          }}
        >
          <div className="mb-1.5 flex items-center justify-center">
            <Icon3D
              name={item.icon}
              size={34}
              bgGradient="rgba(255, 255, 255, 0.18)"
              glowColor="rgba(0,0,0,0.22)"
            />
          </div>
          <h4 className="mb-1 font-display text-[15.5px] font-extrabold leading-tight tracking-[-0.015em] text-white">
            {item.title}
          </h4>
          <p className="text-[12.5px] leading-[1.45] text-white/95">
            {item.desc}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function IndustriesDesktop() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoveredId ?? pinnedId;

  return (
    <section
      id="industries"
      className="relative overflow-hidden border-y border-[#E1E9F5] bg-[#F4F8FD] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#38BDF8]/16 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#F97316]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white/90 px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8] shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300">
            <FactoryOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#F97316,#F43F5E)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3.5 text-[16px] leading-[1.65] text-[#334155] dark:text-slate-200">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div
            className="mx-auto flex w-full max-w-[1220px] flex-row items-stretch justify-center gap-3.5 py-3"
            style={{ perspective: "1600px" }}
          >
            {exactIndustries.map((item) => (
              <FlipSectorCard
                key={item.id}
                item={item}
                isActive={activeId === item.id}
                hasActive={Boolean(activeId)}
                onActivate={() => setHoveredId(item.id)}
                onDeactivate={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                onToggle={() =>
                  setPinnedId((prev) => (prev === item.id ? null : item.id))
                }
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
