import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { PlatformEyebrowPill } from "../../_shared/PlatformPrimitives";
import { aiAndGlobalData } from "./data";

export default function AiAndGlobalOpsTablet() {
  return (
    <section
      id="emplos-global"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] space-y-6 px-7">
        <div>
          <PlatformEyebrowPill
            icon={<AutoAwesomeOutlinedIcon sx={{ fontSize: 15, color: "#1D4ED8" }} aria-hidden="true" />}
            label={aiAndGlobalData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {aiAndGlobalData.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {aiAndGlobalData.titleAccent}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {aiAndGlobalData.countries.map((country) => (
            <div
              key={country.name}
              className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-xs"
              style={{ borderColor: `${country.accent}38` }}
            >
              <div className="font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                {country.name}
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#475569] dark:text-slate-300">
                {country.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {country.frameworks.map((fw) => (
                  <span
                    key={fw}
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{ backgroundColor: `${country.accent}14`, color: country.accent }}
                  >
                    {fw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-5 dark:border-slate-700/80">
          {aiAndGlobalData.aiCapabilities.map((cap) => (
            <div key={cap} className="flex items-start gap-2 text-[12.5px] font-semibold text-[#0F172A] dark:text-slate-100">
              <CheckIcon sx={{ fontSize: 15, color: "#0F766E" }} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
