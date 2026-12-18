import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { estateModulesData } from "./data";

type EstateTab = "domains" | "workspaces";

const ESTATE_TABS: readonly { id: EstateTab; label: string }[] = [
  { id: "domains", label: "Estate Coverage" },
  { id: "workspaces", label: "8 Operational Workspaces" },
];

const CARD_ACCENTS = [
  "#1D4ED8",
  "#0F766E",
  "#0369A1",
  "#6D28D9",
  "#C2410C",
  "#BE123C",
  "#1D4ED8",
  "#0F766E",
];

export default function EstateModulesDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<EstateTab>("domains");

  return (
    <section
      id="nexdrift-estate"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <DnsOutlinedIcon
                  sx={{ fontSize: 15, color: "#0F766E" }}
                  aria-hidden="true"
                />
              }
              label={estateModulesData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {estateModulesData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {estateModulesData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={ESTATE_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftEstateTabPill"
            ariaLabel="Estate coverage and workspaces"
          />
        </div>

        {/* 3 Hero Metric Cards */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {estateModulesData.stats.map((st, idx) => {
            const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#1D4ED8" : "#6D28D9";
            return (
              <motion.div
                key={st.label}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className="flex items-center gap-4 rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                style={{ borderColor: `${accent}38` }}
              >
                <div
                  className="font-display text-[32px] font-extrabold leading-none"
                  style={{ color: accent }}
                >
                  {st.value}
                </div>
                <div className="text-[13px] font-semibold leading-snug text-[#334155] dark:text-slate-200">
                  {st.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === "domains" ? (
              <motion.div
                key="domains"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-4 gap-4"
              >
                {estateModulesData.domains.map((dom, idx) => {
                  const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
                  return (
                    <motion.div
                      key={dom.title}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.035 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-3">
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={dom.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {dom.title}
                        </h3>
                      </div>
                      <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                        {dom.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="workspaces"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-4 gap-4"
              >
                {estateModulesData.workspaces.map((ws, idx) => {
                  const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
                  return (
                    <motion.div
                      key={ws.title}
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      transition={{
                        opacity: { duration: 0.28, delay: idx * 0.035 },
                        y: { type: "spring", stiffness: 320, damping: 24 },
                      }}
                      className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                      style={{ borderColor: `${accent}38` }}
                    >
                      <div className="flex items-center gap-3">
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={ws.icon} size={15} />
                        </PlatformIconTile>
                        <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {ws.title}
                        </h3>
                      </div>
                      <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border)] pt-3">
                        {ws.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-1.5 text-[12px] text-[#475569] dark:text-slate-300"
                          >
                            <CheckIcon
                              sx={{ fontSize: 13, color: accent }}
                              className="mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
