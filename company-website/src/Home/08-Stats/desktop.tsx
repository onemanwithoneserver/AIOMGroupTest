import ScrollReveal from "../../components/animations/ScrollReveal";
import { AnimatedStatValue, impactStats } from "./data";

export default function StatsDesktop() {
  return (
    <section
      id="stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-20"
    >
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1D4ED8]/35 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#5EEAD4]/22 blur-3xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <div className="grid grid-cols-5 gap-5">
          {impactStats.map((stat, idx) => (
            <ScrollReveal key={stat.label} delay={idx * 0.06}>
              <div className="liquid-glass-dark h-full rounded-[8px] border-t-2 border-t-[#5EEAD4] p-5">
                <AnimatedStatValue raw={stat.number} />
                <div className="mt-2.5 text-[15px] font-bold text-white">{stat.label}</div>
                <p className="mt-1 text-[13.5px] leading-snug text-[#E2E8F0]">{stat.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
