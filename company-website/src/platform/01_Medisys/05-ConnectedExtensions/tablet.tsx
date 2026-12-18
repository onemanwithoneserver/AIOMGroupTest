import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon, MedisysIconBadge } from "../shared";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsTablet() {
  const reducedMotion = useReducedMotion();
  const [activeClaimIdx, setActiveClaimIdx] = useState(1);
  const [activePathwayIdx, setActivePathwayIdx] = useState(1);
  const activeClaimStep = lataData.journeySteps[activeClaimIdx];
  const activePathway = easyDocData.pathways[activePathwayIdx];

  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] space-y-14 px-7">
        {/* Band 1: LATA */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
            <PolicyOutlinedIcon
              sx={{ fontSize: 15, color: "#C2410C" }}
              aria-hidden="true"
            />
            <span>{lataData.eyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {lataData.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {lataData.titleAccent}
            </span>
          </h2>

          {/* Interactive LATA Engine Card */}
          <div className="mt-6 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-5 text-white shadow-[0_24px_54px_-22px_rgba(11,37,69,0.5)]">
            <div className="flex items-center justify-between border-b border-white/12 pb-3.5">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
                  LATA Inbuilt Insurance Engine
                </div>
                <div className="mt-0.5 font-display text-[16px] font-extrabold">
                  Encounter to Claim Flow
                </div>
              </div>
              <span className="rounded-full border border-[#5EEAD4]/35 bg-[#0F766E]/35 px-3 py-1 text-[10px] font-bold text-[#99F6E4]">
                Cashless Ready
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {lataData.journeySteps.map((st, idx) => {
                const isActive = idx === activeClaimIdx;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setActiveClaimIdx(idx)}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                      isActive
                        ? "border-[#5EEAD4]/60 bg-white/14 text-white"
                        : "border-white/10 bg-white/[0.04] text-slate-300"
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[10px] font-bold ${
                        isActive
                          ? "bg-[#5EEAD4] text-[#0B2545]"
                          : "bg-white/10 text-slate-200"
                      }`}
                    >
                      {st.num}
                    </span>
                    <span className="truncate font-display text-[11.5px] font-bold">
                      {st.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2.5 text-[12px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeClaimStep.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="font-bold text-white">
                    {activeClaimStep.num} · {activeClaimStep.title}
                  </span>
                  <span className="text-slate-200">{activeClaimStep.desc}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            {lataData.benefits.map((b) => (
              <div
                key={b.num}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_10px_26px_-12px_rgba(15,23,42,0.12)]"
                style={{ borderColor: `${b.color}38` }}
              >
                <div className="flex items-center gap-2.5">
                  <MedisysIconBadge icon={b.icon} color={b.color} size="sm" />
                  <h3 className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                    {b.title}
                  </h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-4 dark:border-slate-700/80">
            {lataData.stakeholders.map((s) => (
              <div key={s.role}>
                <div className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                  {s.role}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                  {s.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Band 2: EasyDoc */}
        <div className="border-t border-[var(--border)] pt-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
            <PhoneIphoneOutlinedIcon
              sx={{ fontSize: 15, color: "#6D28D9" }}
              aria-hidden="true"
            />
            <span>{easyDocData.eyebrow}</span>
          </span>
          <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {easyDocData.titleTop}{" "}
            <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
              {easyDocData.titleAccentTeal} {easyDocData.titleAccentBlue}
            </span>
          </h2>

          {/* Live Synchronized EasyDoc Preview Banner */}
          <div
            className="mt-5 grid grid-cols-12 items-center gap-4 overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.16)]"
            style={{ borderColor: `${activePathway.color}38` }}
          >
            <div className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-[10px] bg-slate-900">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePathway.image}
                  src={assetUrl(activePathway.image)}
                  alt={activePathway.title}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A] shadow-xs backdrop-blur-md">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: activePathway.color }}
                />
                {activePathway.previewTag}
              </span>
            </div>
            <div className="col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePathway.shortLabel}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="grid h-7 w-7 place-items-center rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: activePathway.color }}
                    >
                      <MedisysIcon name={activePathway.icon} size={15} />
                    </span>
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: activePathway.color }}
                    >
                      {activePathway.previewTag}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-[18px] font-extrabold text-[#0F172A] dark:text-white">
                    {activePathway.previewTitle}
                  </div>
                  <p className="mt-1 text-[13px] text-[#475569] dark:text-slate-300">
                    {activePathway.previewMeta} · {activePathway.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-4">
            {easyDocData.pathways.map((item, idx) => {
              const isActive = idx === activePathwayIdx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActivePathwayIdx(idx)}
                  className={`cursor-pointer overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] text-left transition-all ${
                    isActive
                      ? "shadow-[0_14px_28px_-12px_rgba(15,23,42,0.2)]"
                      : "shadow-[0_8px_22px_-12px_rgba(15,23,42,0.12)]"
                  }`}
                  style={{
                    borderColor: isActive ? item.color : `${item.color}32`,
                    boxShadow: isActive
                      ? `0 0 0 1px ${item.color}, 0 14px 28px -12px ${item.color}38`
                      : undefined,
                  }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span
                      className="absolute right-2 bottom-2 grid h-7 w-7 place-items-center rounded-lg text-white shadow-sm"
                      style={{ backgroundColor: item.color }}
                    >
                      <MedisysIcon name={item.icon} size={14} />
                    </span>
                  </div>
                  <div className="p-3.5">
                    <div className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </div>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-4 gap-2.5 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-3.5 dark:border-slate-700/80">
            {easyDocData.patientFlow.map((step) => (
              <div key={step.num} className="flex items-center gap-2">
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[10px] font-bold text-white"
                  style={{ backgroundColor: step.color }}
                >
                  {step.num}
                </span>
                <span className="truncate font-display text-[11.5px] font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
