import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { implementationAdvantageData } from "./data";

const PHASE_ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C"];

export default function ImplementationAdvantageTablet() {
  return (
    <section
      id="clinicpro-rollout"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={
            <RocketLaunchOutlinedIcon
              sx={{ fontSize: 15, color: "#C2410C" }}
              aria-hidden="true"
            />
          }
          label={implementationAdvantageData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {implementationAdvantageData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {implementationAdvantageData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-5 gap-3">
          {implementationAdvantageData.phases.map((phase, idx) => {
            const accent = PHASE_ACCENTS[idx % PHASE_ACCENTS.length];
            return (
              <div
                key={phase.num}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <ClinicProIcon name={phase.icon} size={15} />
                </PlatformIconTile>
                <div className="mt-2.5 font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                  {phase.num} · {phase.title}
                </div>
                <p className="mt-1 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                  {phase.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
