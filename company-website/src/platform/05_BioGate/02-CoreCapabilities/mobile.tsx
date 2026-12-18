import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function CoreCapabilitiesMobile() {
  return (
    <section
      id="biogate-capabilities"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<SensorsOutlinedIcon sx={{ fontSize: 14, color: "#1D4ED8" }} aria-hidden="true" />}
          label={coreCapabilitiesData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/biogate/airport-screening.jpg")}
          alt="BIOGATE contactless screening corridor"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {coreCapabilitiesData.capabilities.map((cap, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <div
                key={cap.num}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <BioGateIcon name={cap.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {cap.desc}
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
