import { useState } from "react";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { techLogoItems, techStackHeader, type TechLogoItem } from "./data";

function TechLogoTile({ item }: { item: TechLogoItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="liquid-glass glass-spotlight group flex h-[112px] w-[166px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-[8px] px-4 py-3 text-center transition-transform duration-200 hover:-translate-y-1">
      {!imgFailed ? (
        <img
          src={item.logoUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-9 w-auto max-w-[64px] object-contain transition-transform duration-300 group-hover:scale-110"
        />
      ) : (
        <span
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-sm"
          style={{ backgroundColor: item.accentColor }}
        >
          {item.shortTag}
        </span>
      )}
      <span className="text-[12.5px] font-semibold leading-tight text-[#111827] dark:text-slate-100">
        {item.name}
      </span>
    </div>
  );
}

export default function TechStackDesktop() {
  return (
    <section id="tech" className="relative overflow-hidden bg-white py-20 dark:bg-[var(--bg)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#38BDF8]/12 blur-3xl"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <LayersOutlinedIcon
              sx={{ fontSize: 16, color: "#0E7490" }}
              aria-hidden="true"
            />
            <span>{techStackHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(36px,4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {techStackHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {techStackHeader.headlineAccent}
            </span>{" "}
            {techStackHeader.headlineTail}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div
            className="marquee-container relative overflow-hidden py-3"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="marquee-track items-center gap-4 px-2">
              {[...techLogoItems, ...techLogoItems].map((item, index) => (
                <TechLogoTile key={`${item.id}-${index}`} item={item} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
