import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { coreCapabilitiesData } from "./data";

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function CoreCapabilitiesTablet() {
  return (
    <section
      id="biogate-capabilities"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<SensorsOutlinedIcon sx={{ fontSize: 15, color: "#1D4ED8" }} aria-hidden="true" />}
          label={coreCapabilitiesData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {coreCapabilitiesData.titleStart}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {coreCapabilitiesData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/biogate/airport-screening.jpg")}
          alt="BIOGATE contactless screening corridor"
          loading="lazy"
          className="mt-5 aspect-[16/7] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-5 grid grid-cols-2 gap-4">
          {coreCapabilitiesData.capabilities.map((cap, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <div
                key={cap.num}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <div className="flex items-center gap-2.5">
                  <PlatformIconTile color={accent} size="sm">
                    <BioGateIcon name={cap.icon} size={15} />
                  </PlatformIconTile>
                  <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                    {cap.title}
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] text-[#475569] dark:text-slate-300">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
