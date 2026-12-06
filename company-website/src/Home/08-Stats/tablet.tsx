import ScrollReveal from "../../components/animations/ScrollReveal";
import { AnimatedStatValue, impactStats } from "./data";

export default function StatsTablet() {
  return (
    <section
      id="stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <div className="grid grid-cols-2 gap-5">
          {impactStats.map((stat, idx) => (
            <ScrollReveal key={stat.label} delay={idx * 0.05}>
              <div className="liquid-glass-dark h-full rounded-[8px] border-t-2 border-t-[#5EEAD4] p-5">
                <AnimatedStatValue raw={stat.number} />
                <div className="mt-2 text-[15px] font-bold text-white">{stat.label}</div>
                <p className="mt-1 text-[13.5px] leading-snug text-[#E2E8F0]">{stat.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
