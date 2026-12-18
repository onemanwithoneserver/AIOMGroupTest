import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { PlatformEyebrowPill } from "../../_shared/PlatformPrimitives";
import { aiAndGlobalData } from "./data";

export default function AiAndGlobalOpsMobile() {
  return (
    <section
      id="emplos-global"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full space-y-4 px-5">
        <PlatformEyebrowPill
          compact
          icon={<AutoAwesomeOutlinedIcon sx={{ fontSize: 14, color: "#1D4ED8" }} aria-hidden="true" />}
          label={aiAndGlobalData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {aiAndGlobalData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {aiAndGlobalData.titleAccent}
          </span>
        </h2>

        {aiAndGlobalData.countries.map((country) => (
          <div
            key={country.name}
            className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
            style={{ borderColor: `${country.accent}38` }}
          >
            <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
              {country.name}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {country.frameworks.map((fw) => (
                <span
                  key={fw}
                  className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                  style={{ backgroundColor: `${country.accent}14`, color: country.accent }}
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="space-y-2 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-4 dark:border-slate-700/80">
          {aiAndGlobalData.aiCapabilities.map((cap) => (
            <div key={cap} className="flex items-start gap-2 text-[12px] font-semibold text-[#0F172A] dark:text-slate-100">
              <CheckIcon sx={{ fontSize: 14, color: "#0F766E" }} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
