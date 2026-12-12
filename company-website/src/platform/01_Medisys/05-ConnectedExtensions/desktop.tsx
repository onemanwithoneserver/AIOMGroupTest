import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon } from "../shared";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeClaimIdx, setActiveClaimIdx] = useState(1);

  const activeClaimStep = lataData.journeySteps[activeClaimIdx];

  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[68px] border-b border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1280px] space-y-20 px-[clamp(24px,3.5vw,48px)]">
        {/* Band 1: LATA — Services-Style Split (Visual Left, Editorial Right) */}
        <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#DCE7F6] bg-[#0B2545] p-6 text-white shadow-[0_24px_54px_-22px_rgba(11,37,69,0.5)]">
              {/* Top Header */}
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    LATA Inbuilt Insurance Engine
                  </div>
                  <div className="mt-0.5 font-display text-[17px] font-extrabold">
                    Encounter to Claim Flow
                  </div>
                </div>
                <span className="rounded-full bg-[#0F766E]/35 px-3 py-1 text-[10.5px] font-bold text-[#5EEAD4]">
                  Cashless Ready
                </span>
              </div>

              {/* Connected 3-Node Visual: PATIENT — HOSPITAL — PAYER */}
              <div className="relative my-5 flex items-center justify-between px-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 right-14 left-14 border-t border-dashed border-white/30"
                />
                {lataData.workflowCard.nodes.map((node, i) => (
                  <div
                    key={node.label}
                    className="relative z-10 flex flex-col items-center gap-1.5"
                  >
                    <span
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white"
                      style={{
                        backgroundColor:
                          i === 0 ? "#0F766E" : i === 1 ? "#1D4ED8" : "#0284C7",
                      }}
                    >
                      <MedisysIcon name={node.icon} size={19} />
                    </span>
                    <span className="font-display text-[10px] font-extrabold tracking-[0.1em] text-slate-200">
                      {node.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive 6-Step Claim Stepper */}
              <div className="grid grid-cols-2 gap-2">
                {lataData.journeySteps.map((st, idx) => {
                  const isActive = idx === activeClaimIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveClaimIdx(idx)}
                      onMouseEnter={() => setActiveClaimIdx(idx)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                        isActive
                          ? "border-[#5EEAD4]/60 bg-white/14 text-white"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[10.5px] font-extrabold ${
                          isActive
                            ? "bg-[#5EEAD4] text-[#0B2545]"
                            : "bg-white/10 text-slate-200"
                        }`}
                      >
                        {st.num}
                      </span>
                      <span className="truncate font-display text-[12px] font-bold">
                        {st.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Claim Stage Detail */}
              <div className="mt-4 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeClaimStep.num}
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-between gap-3 text-[12px]"
                  >
                    <span className="font-semibold text-white">
                      {activeClaimStep.num} · {activeClaimStep.title}
                    </span>
                    <span className="text-slate-300">{activeClaimStep.desc}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="col-span-7"
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {lataData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              LATA Insurance Integration,{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                Built into MEDISYS
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#475569] dark:text-slate-300">
              {lataData.subtitle}
            </p>

            {/* Services-style 2x2 hairline editorial grid */}
            <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5">
              {lataData.benefits.map((b) => (
                <div
                  key={b.num}
                  className="border-t border-[#E1E9F5] pt-3.5 dark:border-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white shadow-2xs"
                      style={{ backgroundColor: b.color }}
                    >
                      <MedisysIcon name={b.icon} size={17} />
                    </span>
                    <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {b.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact 3-stakeholder bar */}
            <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900/75">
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

            <p className="mt-3 text-[11.5px] text-[#64748B] dark:text-slate-400">
              {lataData.note}
            </p>
          </motion.div>
        </div>

        {/* Band 2: EasyDoc — Alternating Services-Style Split (Editorial Left, Phone Visual Right) */}
        <div className="grid grid-cols-12 items-center gap-12 border-t border-[#E1E9F5] pt-16 xl:gap-14 dark:border-slate-800">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="col-span-7"
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {easyDocData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              EasyDoc Patient App,{" "}
              <span className="text-[#0F766E] dark:text-teal-300">
                Care Beyond the Hospital
              </span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#475569] dark:text-slate-300">
              {easyDocData.subtitle}
            </p>

            {/* 3x2 Compact Photo Care Pathways */}
            <div className="mt-6 grid grid-cols-3 gap-3.5">
              {easyDocData.pathways.map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-xl border border-[#E1E9F5] bg-white transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white shadow-2xs"
                        style={{ backgroundColor: item.color }}
                      >
                        <MedisysIcon name={item.icon} size={15} />
                      </span>
                      <div className="font-display text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                        {item.title}
                      </div>
                    </div>
                    <p className="mt-1.5 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact 4-Step Patient Continuity Strip */}
            <div className="mt-5 grid grid-cols-4 gap-2.5 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-slate-800 dark:bg-slate-900/75">
              {easyDocData.patientFlow.map((step, idx) => (
                <div key={step.num} className="flex items-center gap-2">
                  <span className="font-display text-[11px] font-extrabold text-[#1D4ED8] dark:text-sky-400">
                    {step.num}
                  </span>
                  <span className="truncate font-display text-[12px] font-bold text-[#0F172A] dark:text-white">
                    {step.title}
                  </span>
                  {idx < easyDocData.patientFlow.length - 1 && (
                    <ArrowForwardIcon
                      sx={{ fontSize: 12 }}
                      className="ml-auto shrink-0 text-[#94A3B8]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Animated Floating EasyDoc Mobile Frame */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="col-span-5 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-[292px] rounded-[34px] border-[7px] border-[#0F172A] bg-white p-3.5 shadow-[0_28px_60px_-20px_rgba(15,23,42,0.34)]"
              >
                <div className="mx-auto mb-2.5 h-4 w-20 rounded-full bg-[#0F172A]" />
                <div className="rounded-2xl bg-[linear-gradient(180deg,#EEF6FF_0%,#FFFFFF_55%)] p-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-display text-[14.5px] font-extrabold text-[#0F172A]">
                        EasyDoc Patient
                      </div>
                      <div className="text-[10px] text-[#64748B]">
                        Connected to MEDISYS™
                      </div>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                  </div>

                  <div className="mt-3.5 grid grid-cols-3 gap-2">
                    {[
                      { label: "Book Appt", icon: "calendar" as const, color: "#1D4ED8" },
                      { label: "Home Visit", icon: "home" as const, color: "#0F766E" },
                      { label: "Video Care", icon: "video" as const, color: "#1D4ED8" },
                      { label: "Maternity", icon: "maternity" as const, color: "#0F766E" },
                      { label: "Physio", icon: "physio" as const, color: "#1D4ED8" },
                      { label: "Family", icon: "family" as const, color: "#0F766E" },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="flex flex-col items-center rounded-xl border border-[#E1E9F5] bg-white p-2 text-center shadow-2xs"
                      >
                        <span
                          className="grid h-7 w-7 place-items-center rounded-lg text-white"
                          style={{ backgroundColor: tile.color }}
                        >
                          <MedisysIcon name={tile.icon} size={15} />
                        </span>
                        <span className="mt-1 text-[9px] font-bold text-[#0F172A]">
                          {tile.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 rounded-xl border border-[#DCE7F6] bg-[#F7FAFE] p-3">
                    <div className="text-[9px] font-bold uppercase tracking-wider text-[#0F766E]">
                      Upcoming Visit
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <div>
                        <div className="font-display text-[11.5px] font-extrabold text-[#0F172A]">
                          Dr. James Tan
                        </div>
                        <div className="text-[9.5px] text-[#64748B]">
                          Video Consultation · 10:00 AM
                        </div>
                      </div>
                      <span className="rounded-full bg-[#1D4ED8] px-2.5 py-0.5 text-[9.5px] font-bold text-white">
                        Join
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
