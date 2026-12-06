import { useState } from "react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { techLogoItems, techStackHeader, type TechLogoItem } from "./data";

function TechLogoTile({ item }: { item: TechLogoItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="liquid-glass flex h-[96px] w-[138px] shrink-0 flex-col items-center justify-center gap-2 rounded-[8px] px-3 py-2.5 text-center">
      {!imgFailed ? (
        <img
          src={item.logoUrl}
          alt={item.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-7 w-auto max-w-[52px] object-contain"
        />
      ) : (
        <span
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
          style={{ backgroundColor: item.accentColor }}
        >
          {item.shortTag}
        </span>
      )}
      <span className="text-[11.5px] font-semibold leading-tight text-[#111827] dark:text-slate-100">
        {item.name}
      </span>
    </div>
  );
}

export default function TechStackMobile() {
  return (
    <section id="tech" className="bg-white py-16 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full px-5">
        <ScrollReveal className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-[#F4F8FD] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-[#0E7490]" aria-hidden="true" />
            <span>{techStackHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {techStackHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {techStackHeader.headlineAccent}
            </span>{" "}
            {techStackHeader.headlineTail}
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {techStackHeader.subtitle}
          </p>
        </ScrollReveal>

        <div
          className="marquee-container relative overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <div className="marquee-track items-center gap-3 px-1">
            {[...techLogoItems, ...techLogoItems].map((item, index) => (
              <TechLogoTile key={`${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
