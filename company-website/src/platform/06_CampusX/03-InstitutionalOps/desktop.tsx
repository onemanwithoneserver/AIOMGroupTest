import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { institutionalOpsData } from "./data";

type OpsTab = "ops" | "institutions";

const OPS_TABS: readonly { id: OpsTab; label: string }[] = [
  { id: "ops", label: "Intelligent Operations" },
  { id: "institutions", label: "Who Can Benefit" },
];

export default function InstitutionalOpsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<OpsTab>("ops");

  return (
    <section
      id="campusx-operations"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <HubOutlinedIcon
                  sx={{ fontSize: 15, color: "#0F766E" }}
                  aria-hidden="true"
                />
              }
              label={institutionalOpsData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {institutionalOpsData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {institutionalOpsData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={OPS_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="campusXOpsTabPill"
            ariaLabel="Campus-X operations and institutions"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "ops" ? (
              <motion.div
                key="ops"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-5"
              >
                {institutionalOpsData.operations.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    transition={{
                      opacity: { duration: 0.28, delay: idx * 0.04 },
                      y: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                    style={{ borderColor: `${item.accent}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <PlatformIconTile color={item.accent} size="md">
                        <CampusXIcon name={item.icon} size={18} />
                      </PlatformIconTile>
                      <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="institutions"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-5"
              >
                {institutionalOpsData.institutions.map((inst, idx) => (
                  <motion.div
                    key={inst.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    transition={{
                      opacity: { duration: 0.28, delay: idx * 0.04 },
                      y: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className={`rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] ${
                      idx === institutionalOpsData.institutions.length - 1 ? "col-span-3" : ""
                    }`}
                    style={{ borderColor: `${inst.accent}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <PlatformIconTile color={inst.accent} size="sm">
                        <CampusXIcon name={inst.icon} size={15} />
                      </PlatformIconTile>
                      <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                        {inst.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-[13px] text-[#475569] dark:text-slate-300">
                      {inst.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
