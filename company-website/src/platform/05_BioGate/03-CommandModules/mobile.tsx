import RadarOutlinedIcon from "@mui/icons-material/RadarOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { commandModulesData } from "./data";

const MODULE_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#0F766E", "#1D4ED8", "#BE123C"];

export default function CommandModulesMobile() {
  return (
    <section
      id="biogate-modules"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<RadarOutlinedIcon sx={{ fontSize: 14, color: "#0F766E" }} aria-hidden="true" />}
          label={commandModulesData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {commandModulesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {commandModulesData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/biogate/digital-twin-terminal.jpg")}
          alt="BIOGATE Digital Twin terminal visualization"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {commandModulesData.modules.map((mod, idx) => {
            const accent = MODULE_ACCENTS[idx % MODULE_ACCENTS.length];
            return (
              <div
                key={mod.id}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <BioGateIcon name={mod.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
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
