import RadarOutlinedIcon from "@mui/icons-material/RadarOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { commandModulesData } from "./data";

const MODULE_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#0F766E", "#1D4ED8", "#BE123C"];

export default function CommandModulesTablet() {
  return (
    <section
      id="biogate-modules"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<RadarOutlinedIcon sx={{ fontSize: 15, color: "#0F766E" }} aria-hidden="true" />}
          label={commandModulesData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {commandModulesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {commandModulesData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <img
            src={assetUrl("/images/biogate/airport-command.jpg")}
            alt="BIOGATE AI command center"
            loading="lazy"
            className="aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
          />
          <img
            src={assetUrl("/images/biogate/digital-twin-terminal.jpg")}
            alt="BIOGATE Digital Twin terminal visualization"
            loading="lazy"
            className="aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {commandModulesData.modules.map((mod, idx) => {
            const accent = MODULE_ACCENTS[idx % MODULE_ACCENTS.length];
            return (
              <div
                key={mod.id}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <BioGateIcon name={mod.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                    {mod.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {mod.desc}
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
