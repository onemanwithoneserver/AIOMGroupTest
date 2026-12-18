import FlightTakeoffOutlinedIcon from "@mui/icons-material/FlightTakeoffOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { connectedEcosystemData } from "./data";

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function ConnectedEcosystemMobile() {
  return (
    <section
      id="biogate-ecosystem"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full space-y-8 px-5">
        <div>
          <PlatformEyebrowPill
            compact
            icon={<FlightTakeoffOutlinedIcon sx={{ fontSize: 14, color: "#0369A1" }} aria-hidden="true" />}
            label={connectedEcosystemData.eyebrow}
          />
          <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {connectedEcosystemData.titleStart}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {connectedEcosystemData.titleAccent}
            </span>
          </h2>

          <div className="mt-4 space-y-2.5">
            {connectedEcosystemData.partners.map((p, idx) => {
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <div
                  key={p.title}
                  className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                  style={{ borderColor: `${accent}38` }}
                >
                  <PlatformIconTile color={accent} size="sm">
                    <BioGateIcon name={p.icon} size={14} />
                  </PlatformIconTile>
                  <div>
                    <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                      {p.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="biogate-transform" className="scroll-mt-[72px] rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs" style={{ borderColor: "#0F766E38" }}>
          <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
            {connectedEcosystemData.transformTitleStart}{connectedEcosystemData.transformTitleAccent}
          </div>
          <div className="mt-3 space-y-2">
            {connectedEcosystemData.comparisons.map((row) => (
              <div key={row.traditional} className="flex items-start gap-2 text-[12px] font-semibold text-[#0F172A] dark:text-white">
                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: "#0F766E" }} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{row.biogate}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
