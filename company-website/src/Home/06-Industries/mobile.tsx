import { useState } from "react";
import FactoryOutlinedIcon from "@mui/icons-material/FactoryOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import { exactIndustries, industriesHeader } from "./data";

export default function IndustriesMobile() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  return (
    <section
      id="industries"
      className="relative overflow-hidden border-y border-[#E1E9F5] bg-[#F4F8FD] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <ScrollReveal className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300">
            <FactoryOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{industriesHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {industriesHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#F97316,#F43F5E)] bg-clip-text text-transparent">
              {industriesHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
            {industriesHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-3.5">
          {exactIndustries.map((item) => {
            const isFlipped = flippedId === item.id;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                onClick={() =>
                  setFlippedId((prev) => (prev === item.id ? null : item.id))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlippedId((prev) =>
                      prev === item.id ? null : item.id
                    );
                  }
                }}
                className="group h-[168px] cursor-pointer outline-none"
                style={{ perspective: "1000px" }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.85,0.25,1)]"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  <div
                    className="liquid-glass absolute inset-0 flex flex-col items-center justify-center gap-2.5 rounded-[8px] p-4 text-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <Icon3D
                      name={item.icon}
                      size={40}
                      bgGradient={item.frontIconGradient}
                      hoverGradient={item.frontIconHoverGradient}
                      glowColor={item.iconGlow}
                    />
                    <h4 className="font-display text-[14px] font-bold leading-snug text-[#0F172A] dark:text-white">
                      {item.title}
                    </h4>
                  </div>

                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-[8px] border border-white/25 p-3.5 text-center text-white"
                    style={{
                      background: item.backGradient,
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <h4 className="mb-1 font-display text-[13.5px] font-extrabold text-white">
                      {item.title}
                    </h4>
                    <p className="text-[11.5px] leading-[1.4] text-white/95">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
