import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { GlassSpotlightCard } from "../../components/animations/LiquidPrimitives";
import { Icon3D } from "../../components/ui/Icon3D";
import { competitiveAdvantages, valuesAdvantageHeader } from "./data";

export default function ValuesAdvantageDesktop() {
  return (
    <section
      id="values-advantage"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 h-72 w-72 rounded-full bg-[#38BDF8]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="flex items-end justify-between gap-10">
          <div className="max-w-[700px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
              <WorkspacePremiumOutlinedIcon
                sx={{ fontSize: 16, color: "#1D4ED8" }}
                aria-hidden="true"
              />
              <span>{valuesAdvantageHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(34px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {valuesAdvantageHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {valuesAdvantageHeader.headlineAccent}
              </span>
            </h2>

            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
              {valuesAdvantageHeader.valuesIntro}
            </p>
          </div>

          <div className="flex max-w-[480px] flex-wrap justify-end gap-2">
            {valuesAdvantageHeader.coreValues.map((val) => (
              <span
                key={val}
                className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-[#CBD5E1]/80 bg-[#F7FAFE] px-3.5 text-[12.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />
                {val}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {competitiveAdvantages.map((adv, idx) => (
            <ScrollReveal key={adv.number} delay={idx * 0.07}>
              <GlassSpotlightCard
                className="flex h-full flex-col p-6"
                style={{ borderTopWidth: "3px", borderTopColor: adv.accent }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-display text-[28px] font-black leading-none"
                    style={{ color: adv.accent }}
                  >
                    {adv.number}
                  </span>
                  <Icon3D
                    name={adv.icon}
                    size={44}
                    rounded="full"
                    bgGradient={adv.iconGradient}
                    glowColor={`${adv.accent}55`}
                  />
                </div>
                <h3 className="mt-4 font-display text-[19px] font-bold text-[#0F172A] dark:text-white">
                  {adv.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#334155] dark:text-slate-200">
                  {adv.desc}
                </p>
              </GlassSpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
