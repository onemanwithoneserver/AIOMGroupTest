import { AnimatedStatValue, impactStats } from "./data";

export default function StatsMobile() {
  return (
    <section
      id="stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-14"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="grid grid-cols-1 gap-4">
          {impactStats.map((stat) => (
            <div key={stat.label} className="liquid-glass-dark rounded-[8px] border-t-2 border-t-[#5EEAD4] p-5">
              <AnimatedStatValue raw={stat.number} />
              <div className="mt-2 text-[15px] font-bold text-white">{stat.label}</div>
              <p className="mt-0.5 text-[13.5px] leading-snug text-[#E2E8F0]">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
