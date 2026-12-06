import ScrollReveal from "../../components/animations/ScrollReveal";
import { AnimatedStatValue, impactStats } from "./data";

export default function StatsTablet() {
  return (
    <section
      id="stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[900px] px-8">
        <div className="grid grid-cols-2 gap-8">
          {impactStats.map((stat, idx) => (
            <ScrollReveal key={stat.label} delay={idx * 0.05}>
              <div className="border-l-2 border-[#5EEAD4]/75 pl-5">
                <AnimatedStatValue raw={stat.number} />
                <div className="mt-2 text-[15px] font-bold text-white">{stat.label}</div>
                <p className="mt-1 text-[13.5px] leading-snug text-white/75">{stat.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
