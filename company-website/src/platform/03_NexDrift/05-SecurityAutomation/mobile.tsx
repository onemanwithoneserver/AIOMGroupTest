import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

export default function SecurityAutomationMobile() {
  return (
    <section
      id="nexdrift-security"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<SecurityOutlinedIcon sx={{ fontSize: 14, color: "#0369A1" }} aria-hidden="true" />}
          label={securityAutomationData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {securityAutomationData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {securityAutomationData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {securityAutomationData.securityPillars.map((p, idx) => {
            const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
            return (
              <div
                key={p.title}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <NexDriftIcon name={p.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {p.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
