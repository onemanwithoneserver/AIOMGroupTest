import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckIcon from "@mui/icons-material/Check";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { aiAndGlobalData } from "./data";

type GlobalTab = "ai" | "countries";

const GLOBAL_TABS: readonly { id: GlobalTab; label: string }[] = [
  { id: "ai", label: "AI-Driven Insights" },
  { id: "countries", label: "Multi-Country Operations" },
];

export default function AiAndGlobalOpsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GlobalTab>("ai");

  return (
    <section
      id="emplos-global"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <AutoAwesomeOutlinedIcon
                  sx={{ fontSize: 15, color: "#1D4ED8" }}
                  aria-hidden="true"
                />
              }
              label={aiAndGlobalData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {aiAndGlobalData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {aiAndGlobalData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={GLOBAL_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="emplOSGlobalTabPill"
            ariaLabel="EmplOS AI and Multi-Country views"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "ai" ? (
              <motion.div
                key="ai"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 items-stretch gap-6"
              >
                <div className="col-span-5 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-[0_24px_56px_-20px_rgba(11,30,71,0.52)]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={assetUrl("/images/about/about-hero-team.png")}
                      alt="EmplOS AI enterprise workforce leadership"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/45 to-transparent" />
                    <div className="absolute bottom-3.5 left-5 flex items-center gap-2.5">
                      <PlatformIconTile color="#0F766E" size="sm">
                        <EmplOSIcon name="ai" size={15} />
                      </PlatformIconTile>
                      <div className="font-display text-[15px] font-bold">
                        EmplOS™ Intelligence Engine
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 p-5">
                    <div className="rounded-[10px] border border-white/12 bg-white/[0.06] p-3.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#5EEAD4]">
                        Automated Document & Payroll Verification
                      </div>
                      <p className="mt-1 text-[12.5px] text-slate-200">
                        Extract claim receipts, audit statutory contributions, and flag expenditure anomalies automatically before payroll sign-off.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-[10px] border border-white/12 bg-white/[0.05] p-3">
                        <div className="font-display text-[18px] font-extrabold text-[#5EEAD4]">
                          MY · IN
                        </div>
                        <div className="text-[10.5px] text-slate-300">
                          Multi-entity payroll engines
                        </div>
                      </div>
                      <div className="rounded-[10px] border border-white/12 bg-white/[0.05] p-3">
                        <div className="font-display text-[18px] font-extrabold text-sky-300">
                          Real-Time
                        </div>
                        <div className="text-[10.5px] text-slate-300">
                          Workforce & cost BI
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="col-span-7 flex flex-col justify-between rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div>
                    <div className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                      Intelligent Automation Across Every HR Function
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-3">
                      {aiAndGlobalData.aiCapabilities.map((cap, idx) => {
                        const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
                        return (
                          <motion.div
                            key={cap}
                            whileHover={reducedMotion ? undefined : { x: 4 }}
                            className="flex items-center gap-3 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] px-4 py-3 text-[13.5px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                          >
                            <CheckIcon
                              sx={{ fontSize: 16, color: accent }}
                              className="shrink-0"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="countries"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="grid grid-cols-2 gap-6">
                  {aiAndGlobalData.countries.map((country) => (
                    <motion.div
                      key={country.name}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
                      style={{ borderColor: `${country.accent}38` }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <PlatformIconTile color={country.accent} size="md">
                            <PublicOutlinedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                          </PlatformIconTile>
                          <h3 className="font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                            {country.name}
                          </h3>
                        </div>
                        <span
                          className="rounded-full px-3 py-1 text-[11px] font-bold text-white"
                          style={{ backgroundColor: country.accent }}
                        >
                          {country.badge}
                        </span>
                      </div>

                      <p className="mt-3.5 text-[13.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
                        {country.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                        {country.frameworks.map((fw) => (
                          <span
                            key={fw}
                            className="rounded-full px-3 py-1 text-[11.5px] font-bold"
                            style={{
                              backgroundColor: `${country.accent}14`,
                              color: country.accent,
                            }}
                          >
                            {fw}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <p className="text-[12px] text-[#64748B] dark:text-slate-400">
                  {aiAndGlobalData.globalNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
