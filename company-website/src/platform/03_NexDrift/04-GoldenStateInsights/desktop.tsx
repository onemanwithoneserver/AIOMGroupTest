import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import FingerprintOutlinedIcon from "@mui/icons-material/FingerprintOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { NexDriftIcon } from "../shared";
import { goldenStateData } from "./data";

type GsTab = "diff" | "inventory" | "predictive";

const GS_TABS: readonly { id: GsTab; label: string }[] = [
  { id: "diff", label: "Golden State Diff" },
  { id: "inventory", label: "Unified Inventory" },
  { id: "predictive", label: "Predictive AI" },
];

export default function GoldenStateInsightsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GsTab>("diff");

  return (
    <section
      id="nexdrift-goldenstate"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <FingerprintOutlinedIcon
                  sx={{ fontSize: 15, color: "#6D28D9" }}
                  aria-hidden="true"
                />
              }
              label={goldenStateData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {goldenStateData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {goldenStateData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={GS_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="nexDriftGoldenTabPill"
            ariaLabel="Golden State, Inventory and Predictive AI"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "diff" && (
              <motion.div
                key="diff"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 items-stretch gap-6"
              >
                {/* Live Dark Diff Console */}
                <div className="col-span-7 flex flex-col justify-between rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-6 text-white shadow-[0_24px_56px_-20px_rgba(11,30,71,0.52)]">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
                      <span className="font-mono text-[12px] font-bold text-[#5EEAD4]">
                        prod-payments-01 · Golden State vs Actual
                      </span>
                      <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10.5px] font-bold text-rose-300">
                        3 Unauthorized
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5 font-mono text-[12px]">
                      {goldenStateData.diffLines.map((line) => (
                        <div
                          key={line.key}
                          className={`grid grid-cols-[1.2fr_1fr_1fr_auto] items-center gap-3 rounded-[10px] border px-3.5 py-2.5 ${
                            line.status === "unauthorized"
                              ? "border-rose-400/25 bg-rose-500/10"
                              : "border-emerald-400/25 bg-emerald-500/10"
                          }`}
                        >
                          <span className="font-bold text-white">{line.key}</span>
                          <span className="text-slate-300">GS: {line.golden}</span>
                          <span
                            className={
                              line.status === "unauthorized"
                                ? "font-bold text-rose-300"
                                : "font-bold text-emerald-300"
                            }
                          >
                            Live: {line.actual}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase ${
                              line.status === "unauthorized"
                                ? "bg-rose-500/25 text-rose-200"
                                : "bg-emerald-500/25 text-emerald-200"
                            }`}
                          >
                            {line.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-white/12 pt-4">
                    {goldenStateData.decisions.map((d) => (
                      <div
                        key={d.title}
                        className="rounded-[10px] border border-white/12 bg-white/[0.06] p-3"
                      >
                        <div className="font-display text-[12px] font-bold text-white">
                          {d.title}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-300">
                          {d.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 grid grid-cols-1 gap-3.5">
                  {goldenStateData.diffFeatures.map((feat, idx) => {
                    const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : idx === 2 ? "#0369A1" : "#6D28D9";
                    return (
                      <motion.div
                        key={feat.title}
                        whileHover={reducedMotion ? undefined : { x: 4 }}
                        className="flex items-center gap-3.5 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="md">
                          <NexDriftIcon name={feat.icon} size={18} />
                        </PlatformIconTile>
                        <div>
                          <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                            {feat.title}
                          </h3>
                          <p className="mt-0.5 text-[12.5px] text-[#475569] dark:text-slate-300">
                            {feat.desc}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "inventory" && (
              <motion.div
                key="inventory"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-6"
              >
                <div
                  className="col-span-7 overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                  style={{ borderColor: "#1D4ED838" }}
                >
                  <div className="grid grid-cols-4 gap-3">
                    {goldenStateData.inventoryStats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-[10px] border border-[#CBD5E1]/65 bg-[var(--bg-subtle)] p-3 dark:border-slate-700/80"
                      >
                        <div className="font-display text-[20px] font-extrabold text-[#0F172A] dark:text-white">
                          {st.value}
                        </div>
                        <div className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 divide-y divide-[var(--border)] rounded-[10px] border border-[var(--border)]">
                    {goldenStateData.inventoryRows.map((row) => (
                      <div
                        key={row.host}
                        className="grid grid-cols-[1.3fr_1fr_0.8fr_0.7fr_0.6fr] items-center gap-2 px-3.5 py-2.5 text-[12px]"
                      >
                        <span className="font-mono font-bold text-[#0F172A] dark:text-white">
                          {row.host}
                        </span>
                        <span className="text-[#475569] dark:text-slate-300">
                          {row.type}
                        </span>
                        <span className="text-[#475569] dark:text-slate-300">
                          {row.env}
                        </span>
                        <span
                          className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                            row.health === "Online"
                              ? "bg-emerald-50 text-[#0F766E] dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-rose-50 text-[#BE123C] dark:bg-rose-950 dark:text-rose-300"
                          }`}
                        >
                          {row.health}
                        </span>
                        <span className="text-right text-[11px] text-[#64748B] dark:text-slate-400">
                          {row.freshness}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 grid grid-cols-1 gap-3.5">
                  {goldenStateData.inventoryFeatures.map((feat, idx) => {
                    const accent = idx % 2 === 0 ? "#1D4ED8" : "#0F766E";
                    return (
                      <div
                        key={feat.title}
                        className="flex items-start gap-3.5 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="sm">
                          <NexDriftIcon name={feat.icon} size={15} />
                        </PlatformIconTile>
                        <div>
                          <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {feat.title}
                          </div>
                          <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                            {feat.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === "predictive" && (
              <motion.div
                key="predictive"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 gap-6"
              >
                <div className="col-span-6 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] text-white shadow-[0_24px_56px_-20px_rgba(11,30,71,0.52)]">
                  <div className="relative aspect-[16/8] w-full overflow-hidden">
                    <img
                      src={assetUrl("/images/nexdrift/soc-command.jpg")}
                      alt="NexDrift predictive drift operations center"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/35 to-transparent" />
                    <div className="absolute bottom-3 left-5 font-display text-[15px] font-bold text-white">
                      14-Day Drift Forecast & Anomaly Engine
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-4 gap-2.5">
                      {goldenStateData.anomalyStats.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-[10px] border border-white/12 bg-white/[0.06] p-3 text-center"
                        >
                          <div
                            className="font-display text-[20px] font-extrabold"
                            style={{ color: st.accent }}
                          >
                            {st.value}
                          </div>
                          <div className="text-[10.5px] text-slate-300">{st.label}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                      {goldenStateData.predictionTiles.map((tile) => (
                        <div
                          key={tile.label}
                          className="rounded-[10px] border border-white/12 bg-white/[0.04] p-3"
                        >
                          <div className="text-[10.5px] font-bold text-[#5EEAD4]">
                            {tile.label}
                          </div>
                          <div className="mt-0.5 font-display text-[17px] font-extrabold text-white">
                            {tile.value}
                          </div>
                          <div className="text-[10.5px] text-slate-300">{tile.sub}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="col-span-6 grid grid-cols-2 gap-4">
                  {goldenStateData.predictiveFeatures.map((feat, idx) => {
                    const accent = idx === 0 ? "#1D4ED8" : idx === 1 ? "#0F766E" : idx === 2 ? "#0369A1" : "#6D28D9";
                    return (
                      <motion.div
                        key={feat.title}
                        whileHover={reducedMotion ? undefined : { y: -3 }}
                        className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                        style={{ borderColor: `${accent}38` }}
                      >
                        <PlatformIconTile color={accent} size="md">
                          <NexDriftIcon name={feat.icon} size={18} />
                        </PlatformIconTile>
                        <h3 className="mt-3.5 font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {feat.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                          {feat.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
