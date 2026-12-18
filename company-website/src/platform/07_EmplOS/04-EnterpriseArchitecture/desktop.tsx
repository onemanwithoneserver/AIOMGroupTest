import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { enterpriseArchitectureData } from "./data";

type EntTab = "tech" | "audiences";

const ENT_TABS: readonly { id: EntTab; label: string }[] = [
  { id: "tech", label: "Enterprise Technology" },
  { id: "audiences", label: "Who Can Benefit" },
];

export default function EnterpriseArchitectureDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<EntTab>("tech");

  return (
    <section
      id="emplos-enterprise"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <SecurityOutlinedIcon
                  sx={{ fontSize: 15, color: "#6D28D9" }}
                  aria-hidden="true"
                />
              }
              label={enterpriseArchitectureData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {enterpriseArchitectureData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {enterpriseArchitectureData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={ENT_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="emplOSEntTabPill"
            ariaLabel="Enterprise technology and audiences"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "tech" ? (
              <motion.div
                key="tech"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 gap-4 lg:grid-cols-5"
              >
                {enterpriseArchitectureData.techSpecs.map((spec) => (
                  <motion.div
                    key={spec.title}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    className="flex flex-col rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${spec.accent}38` }}
                  >
                    <PlatformIconTile color={spec.accent} size="sm">
                      <EmplOSIcon name={spec.icon} size={15} />
                    </PlatformIconTile>
                    <div className="mt-3 font-display text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                      {spec.title}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="audiences"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-12 gap-6"
              >
                <div
                  className="col-span-7 rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                    Built for Growing Teams & Multi-Entity Groups
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {enterpriseArchitectureData.audiences.map((aud, idx) => (
                      <div
                        key={aud}
                        className="flex items-start gap-2.5 rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] p-3 text-[13px] font-semibold text-[#0F172A] dark:border-slate-700/75 dark:text-slate-100"
                      >
                        <CheckIcon
                          sx={{ fontSize: 16, color: idx % 2 === 0 ? "#1D4ED8" : "#0F766E" }}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{aud}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#0F766E_100%)] p-6 text-white shadow-lg">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
                      Why EmplOS™
                    </div>
                    <h3 className="mt-2 font-display text-[20px] font-extrabold leading-snug">
                      One Intelligent Workforce Experience
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.68] text-sky-100/90">
                      {enterpriseArchitectureData.whyStatement}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/15 pt-4 text-[12px] font-bold text-[#5EEAD4]">
                    {enterpriseArchitectureData.brandLine}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
