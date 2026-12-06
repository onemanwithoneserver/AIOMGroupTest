import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import {
  AnimatedStatValue,
  impactStats,
  impactStatsHeader,
} from "./data";

export default function ImpactStatsMobile() {
  return (
    <section
      id="impact-stats"
      aria-label="Key Performance Metrics"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] py-12"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="mb-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
            <InsightsOutlinedIcon
              sx={{ fontSize: 14, color: "#5EEAD4" }}
              aria-hidden="true"
            />
            <span>{impactStatsHeader.badge}</span>
          </span>
          <p className="mt-2 font-display text-[16px] font-semibold text-white">
            {impactStatsHeader.title}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {impactStats.map((stat) => (
            <div
              key={stat.label}
              className="liquid-glass-dark rounded-[8px] border-t-2 border-t-[#5EEAD4] p-5"
            >
              <AnimatedStatValue raw={stat.number} />
              <div className="mt-2 text-[15px] font-bold text-white">
                {stat.label}
              </div>
              <p className="mt-0.5 text-[13.5px] leading-snug text-[#E2E8F0]">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
