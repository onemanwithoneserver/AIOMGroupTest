import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { securityAutomationData } from "./data";

export default function SecurityAutomationTablet() {
  return (
    <section
      id="nexdrift-security"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<SecurityOutlinedIcon sx={{ fontSize: 15, color: "#0369A1" }} aria-hidden="true" />}
          label={securityAutomationData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {securityAutomationData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {securityAutomationData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {securityAutomationData.securityPillars.map((p, idx) => {
            const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
            return (
              <div
                key={p.title}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <div className="flex items-center gap-2.5">
                  <PlatformIconTile color={accent} size="sm">
                    <NexDriftIcon name={p.icon} size={15} />
                  </PlatformIconTile>
                  <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] text-[#475569] dark:text-slate-300">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
