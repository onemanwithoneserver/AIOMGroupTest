import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  AnimatedStatValue,
  impactStats,
  impactStatsHeader,
} from "./data";

export default function ImpactStatsTablet() {
  return (
    <section
      id="impact-stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-14"
    >
      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
            <InsightsOutlinedIcon
              sx={{ fontSize: 15, color: "#5EEAD4" }}
              aria-hidden="true"
            />
            <span>{impactStatsHeader.badge}</span>
          </span>
          <p className="font-display text-[15.5px] font-semibold text-white/90">
            {impactStatsHeader.title}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {impactStats.map((stat, idx) => (
            <ScrollReveal key={stat.label} delay={idx * 0.05}>
              <div className="liquid-glass-dark h-full rounded-[8px] border-t-2 border-t-[#5EEAD4] p-5">
                <AnimatedStatValue raw={stat.number} />
                <div className="mt-2 text-[15px] font-bold text-white">
                  {stat.label}
                </div>
                <p className="mt-1 text-[13.5px] leading-snug text-[#E2E8F0]">
                  {stat.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
