import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon, MedisysIconBadge } from "../shared";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeClaimIdx, setActiveClaimIdx] = useState(1);
  const [activePathwayIdx, setActivePathwayIdx] = useState(1);
  const [isEasyDocPaused, setIsEasyDocPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || isEasyDocPaused) return;
    const timer = window.setInterval(() => {
      setActivePathwayIdx((prev) => (prev + 1) % easyDocData.pathways.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isEasyDocPaused]);

  const activeClaimStep = lataData.journeySteps[activeClaimIdx];
  const activePathway = easyDocData.pathways[activePathwayIdx];

  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] space-y-24 px-[clamp(24px,3.5vw,48px)]">
        {/* Band 1: LATA — Interactive Insurance Engine (Visual Left, Editorial Right) */}
        <div className="grid grid-cols-12 items-center gap-12 xl:gap-14">
          <div className="col-span-5">
            <div className="relative overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-6 text-white shadow-[0_28px_64px_-22px_rgba(11,37,69,0.55)]">
              {/* Subtle ambient teal glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#14B8A6]/18 blur-3xl"
              />

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
                    <AccountBalanceWalletOutlinedIcon
                      sx={{ fontSize: 14, color: "#5EEAD4" }}
                      aria-hidden="true"
                    />
                    <span>LATA Inbuilt Insurance Engine</span>
                  </div>
                  <div className="mt-1 font-display text-[17.5px] font-extrabold tracking-tight">
                    Encounter to Claim Flow
                  </div>
                </div>
                <span className="rounded-full border border-[#5EEAD4]/35 bg-[#0F766E]/35 px-3 py-1 text-[10.5px] font-bold text-[#99F6E4]">
                  Cashless Ready
                </span>
              </div>

              {/* Connected 3-Node Pipeline with Animated Data Stream */}
              <div className="relative z-10 my-6 flex items-center justify-between px-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 right-14 left-14 h-[2px] overflow-hidden rounded-full bg-white/15"
                >
                  {!reducedMotion && (
                    <motion.div
                      animate={{ x: ["-40%", "140%"] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-full w-1/3 rounded-full bg-[linear-gradient(90deg,transparent,#5EEAD4,#60A5FA,transparent)]"
                    />
                  )}
                </div>

                {lataData.workflowCard.nodes.map((node, i) => {
                  const isFocused = activeClaimStep.activeNode === i;
                  return (
                    <div
                      key={node.label}
                      className="relative z-10 flex flex-col items-center gap-2"
                    >
                      <motion.span
                        animate={
                          isFocused && !reducedMotion
                            ? { scale: 1.1 }
                            : { scale: 1 }
                        }
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className="relative grid h-11 w-11 place-items-center rounded-full border-2 text-white shadow-md"
                        style={{
                          backgroundColor: node.color,
                          borderColor: isFocused
                            ? "#5EEAD4"
                            : "rgba(255,255,255,0.22)",
                          boxShadow: isFocused
                            ? `0 0 0 5px ${node.color}45, 0 8px 20px -4px ${node.color}80`
                            : undefined,
                        }}
                      >
                        <MedisysIcon name={node.icon} size={20} />
                      </motion.span>
                      <span
                        className={`font-display text-[10px] font-bold tracking-[0.12em] transition-colors ${
                          isFocused ? "text-[#99F6E4]" : "text-slate-300"
                        }`}
                      >
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Interactive 6-Step Claim Stepper with Spring Highlight */}
              <div className="relative z-10 grid grid-cols-2 gap-2">
                {lataData.journeySteps.map((st, idx) => {
                  const isActive = idx === activeClaimIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveClaimIdx(idx)}
                      onMouseEnter={() => setActiveClaimIdx(idx)}
                      className={`relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "border-[#5EEAD4]/60 text-white"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/20 hover:bg-white/[0.08]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="lataClaimStepActive"
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          className="absolute inset-0 bg-white/14"
                        />
                      )}
                      <span
                        className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[10.5px] font-bold transition-colors ${
                          isActive
                            ? "bg-[#5EEAD4] text-[#0B2545]"
                            : "bg-white/10 text-slate-200"
                        }`}
                      >
                        {st.num}
                      </span>
                      <span className="relative z-10 truncate font-display text-[12px] font-bold">
                        {st.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Claim Stage Detail */}
              <div className="relative z-10 mt-4 rounded-xl border border-white/14 bg-white/[0.07] px-4 py-3 backdrop-blur-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeClaimStep.num}
                    initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between gap-3 text-[12px]"
                  >
                    <span className="flex items-center gap-2 font-bold text-white">
                      <span
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-white"
                        style={{ backgroundColor: activeClaimStep.color }}
                      >
                        <MedisysIcon name={activeClaimStep.icon} size={13} />
                      </span>
                      <span>
                        {activeClaimStep.num} · {activeClaimStep.title}
                      </span>
                    </span>
                    <span className="text-right text-slate-200">
                      {activeClaimStep.desc}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <PolicyOutlinedIcon
                sx={{ fontSize: 15, color: "#C2410C" }}
                aria-hidden="true"
              />
              <span>{lataData.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[clamp(28px,3vw,40px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {lataData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {lataData.titleAccent}
              </span>
            </h2>

            {/* 2x2 Elevated Benefit Cards */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              {lataData.benefits.map((b, idx) => (
                <motion.div
                  key={b.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)]"
                  style={{ borderColor: `${b.color}38` }}
                >
                  <div className="flex items-center gap-3">
                    <MedisysIconBadge icon={b.icon} color={b.color} size="sm" />
                    <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                      {b.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
                    {b.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Compact 3-Stakeholder Bar */}
            <div className="mt-5 grid grid-cols-3 gap-3.5 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-4 shadow-xs dark:border-slate-700/80">
              {lataData.stakeholders.map((s) => (
                <div key={s.role} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-white shadow-2xs"
                    style={{ backgroundColor: s.color }}
                  >
                    <MedisysIcon name={s.icon} size={14} />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                      {s.role}
                    </div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                      {s.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[11.5px] leading-relaxed text-[#64748B] dark:text-slate-400">
              {lataData.note}
            </p>
          </div>
        </div>

        {/* Band 2: EasyDoc — Alternating Split with Live Photo-Synced Phone */}
        <div
          onMouseEnter={() => setIsEasyDocPaused(true)}
          onMouseLeave={() => setIsEasyDocPaused(false)}
          className="grid grid-cols-12 items-center gap-12 border-t border-[var(--border)] pt-20 xl:gap-14"
        >
          <div className="col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
              <PhoneIphoneOutlinedIcon
                sx={{ fontSize: 15, color: "#6D28D9" }}
                aria-hidden="true"
              />
              <span>{easyDocData.eyebrow}</span>
            </span>
            <h2 className="mt-3 font-display text-[clamp(28px,3vw,40px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {easyDocData.titleTop}{" "}
              <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
                {easyDocData.titleAccentTeal} {easyDocData.titleAccentBlue}
              </span>
            </h2>

            {/* 3x2 Interactive Photo Care Pathways (synced live with mobile screen) */}
            <div className="mt-6 grid grid-cols-3 gap-3.5">
              {easyDocData.pathways.map((item, idx) => {
                const isActive = idx === activePathwayIdx;
                return (
                  <motion.button
                    key={item.title}
                    type="button"
                    onClick={() => setActivePathwayIdx(idx)}
                    onMouseEnter={() => setActivePathwayIdx(idx)}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={`group relative cursor-pointer overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] text-left transition-all ${
                      isActive
                        ? "shadow-[0_20px_40px_-14px_rgba(15,23,42,0.24)]"
                        : "shadow-[0_10px_26px_-12px_rgba(15,23,42,0.12)] hover:shadow-[0_16px_34px_-12px_rgba(15,23,42,0.18)]"
                    }`}
                    style={{
                      borderColor: isActive ? item.color : `${item.color}32`,
                      boxShadow: isActive
                        ? `0 0 0 1px ${item.color}, 0 20px 38px -14px ${item.color}40`
                        : undefined,
                    }}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={assetUrl(item.image)}
                        alt={item.title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ${
                          isActive ? "scale-[1.06]" : "group-hover:scale-105"
                        }`}
                      />
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2545]/35 via-transparent to-transparent transition-opacity duration-300 ${
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute top-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2 py-0.5 text-[9.5px] font-bold text-[#0F172A] shadow-xs backdrop-blur-md"
                        >
                          <span
                            className="h-1.5 w-1.5 animate-pulse rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          Previewing
                        </motion.span>
                      )}
                      <motion.span
                        animate={
                          isActive && !reducedMotion
                            ? { scale: [1, 1.12, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 0.35 }}
                        className="absolute right-2.5 bottom-2.5 grid h-7 w-7 place-items-center rounded-lg text-white shadow-md"
                        style={{ backgroundColor: item.color }}
                      >
                        <MedisysIcon name={item.icon} size={15} />
                      </motion.span>
                    </div>
                    <div className="p-3">
                      <div className="font-display text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                        {item.title}
                      </div>
                      <p className="mt-1 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>

                    {/* Active card bottom auto-cycle progress hairline */}
                    {isActive && (
                      <motion.span
                        key={`card-progress-${idx}-${isEasyDocPaused}`}
                        initial={reducedMotion || isEasyDocPaused ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          reducedMotion || isEasyDocPaused
                            ? { duration: 0 }
                            : { duration: 4.5, ease: "linear" }
                        }
                        style={{
                          backgroundColor: item.color,
                          transformOrigin: "left",
                        }}
                        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[3px]"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Compact 4-Step Patient Continuity Strip */}
            <div className="mt-5 grid grid-cols-4 gap-2.5 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-3.5 shadow-xs dark:border-slate-700/80">
              {easyDocData.patientFlow.map((step, idx) => (
                <motion.div
                  key={step.num}
                  whileHover={reducedMotion ? undefined : { x: 2 }}
                  className="flex items-center gap-2"
                >
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-display text-[10.5px] font-bold text-white shadow-2xs"
                    style={{ backgroundColor: step.color }}
                  >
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
                </motion.div>
              ))}
            </div>
          </div>

          {/* Synchronized Floating EasyDoc Mobile Frame with Live Changing Photo */}
          <div className="col-span-5 flex justify-center">
            <div className="relative py-4">
              {/* Dual ambient backdrop aura tinted by active care pathway */}
              <motion.div
                aria-hidden="true"
                animate={
                  reducedMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.22, 0.34, 0.22] }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-10 rounded-full blur-3xl transition-colors duration-700"
                style={{ backgroundColor: activePathway.color }}
              />

              {/* Floating Top-Left Liquid-Glass Live Status Pill */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-10 -left-12 z-20 hidden xl:block"
              >
                <div className="rounded-2xl border border-white/75 bg-white/84 px-3.5 py-2 shadow-[0_18px_38px_-12px_rgba(15,23,42,0.22)] backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/85">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePathway.previewTag}
                      initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center gap-2"
                    >
                      <span
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-white shadow-xs"
                        style={{ backgroundColor: activePathway.color }}
                      >
                        <MedisysIcon name={activePathway.icon} size={13} />
                      </span>
                      <div>
                        <div className="text-[9.5px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          Active Care
                        </div>
                        <div className="font-display text-[11.5px] font-extrabold text-[#0F172A] dark:text-white">
                          {activePathway.previewTag}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Floating Bottom-Right Liquid-Glass Sync Badge */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={{
                  duration: 4.8,
                  delay: 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-10 bottom-12 z-20 hidden xl:block"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-white/75 bg-white/84 px-3.5 py-2 shadow-[0_18px_38px_-12px_rgba(15,23,42,0.22)] backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/85">
                  <span className="relative flex h-2.5 w-2.5">
                    {!reducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F766E] opacity-60" />
                    )}
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                  </span>
                  <div>
                    <div className="font-display text-[11px] font-extrabold text-[#0F172A] dark:text-white">
                      MEDISYS™ Sync
                    </div>
                    <div className="text-[9.5px] font-medium text-[#64748B] dark:text-slate-400">
                      Real-time EMR link
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Phone Body */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-[316px] rounded-[40px] border-[7px] border-[#0F172A] bg-white p-3 shadow-[0_34px_76px_-18px_rgba(15,23,42,0.42),0_0_0_1px_rgba(148,163,184,0.28)]"
              >
                {/* Status Bar + Dynamic Island */}
                <div className="mb-2 flex items-center justify-between px-3 pt-0.5">
                  <span className="font-display text-[10px] font-bold text-[#0F172A]">
                    9:41
                  </span>
                  <div className="flex h-[18px] w-[86px] items-center justify-end rounded-full bg-[#0F172A] px-2">
                    <span
                      className="h-2 w-2 rounded-full transition-colors duration-300"
                      style={{ backgroundColor: activePathway.color }}
                    />
                  </div>
                  <div className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#0F172A]/80" />
                    <span className="h-2 w-4 rounded-xs border border-[#0F172A]/75 p-[1px]">
                      <span className="block h-full w-3/4 rounded-[1px] bg-[#0F766E]" />
                    </span>
                  </div>
                </div>

                {/* Inner Screen */}
                <div className="rounded-[26px] bg-[linear-gradient(180deg,#EFF6FF_0%,#FFFFFF_45%)] p-3">
                  {/* App Top Bar */}
                  <div className="flex items-center justify-between px-0.5">
                    <div>
                      <div className="font-display text-[14px] font-extrabold text-[#0F172A]">
                        EasyDoc Patient
                      </div>
                      <div className="text-[9.5px] font-medium text-[#64748B]">
                        Synced live with MEDISYS™
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-[#0F766E]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0F766E]" />
                      Live
                    </span>
                  </div>

                  {/* LIVE SYNCHRONIZED HERO PHOTO PREVIEW (changes per selected pathway) */}
                  <div className="relative mt-2.5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-md">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePathway.image}
                        initial={
                          reducedMotion
                            ? false
                            : { opacity: 0, scale: 1.09 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          reducedMotion
                            ? undefined
                            : { opacity: 0, scale: 0.97 }
                        }
                        transition={{
                          duration: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0"
                      >
                        <img
                          src={assetUrl(activePathway.image)}
                          alt={activePathway.title}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/88 via-[#0B2545]/25 to-transparent"
                        />
                        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[9px] font-bold text-[#0F172A] shadow-xs backdrop-blur-md">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: activePathway.color }}
                          />
                          {activePathway.previewTag}
                        </div>
                        <div className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center gap-2 text-white">
                          <span
                            className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-white shadow-sm"
                            style={{ backgroundColor: activePathway.color }}
                          >
                            <MedisysIcon name={activePathway.icon} size={13} />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate font-display text-[11.5px] font-extrabold leading-tight">
                              {activePathway.title}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Live Progress Bar at bottom of phone hero photo */}
                    <motion.div
                      key={`phone-bar-${activePathwayIdx}-${isEasyDocPaused}`}
                      initial={reducedMotion || isEasyDocPaused ? false : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        reducedMotion || isEasyDocPaused
                          ? { duration: 0 }
                          : { duration: 4.5, ease: "linear" }
                      }
                      style={{
                        backgroundColor: activePathway.color,
                        transformOrigin: "left",
                      }}
                      className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-[3px]"
                    />
                  </div>

                  {/* Interactive 6-Tile App Grid with Spring Active Ring */}
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {easyDocData.pathways.map((tile, idx) => {
                      const isTileActive = idx === activePathwayIdx;
                      return (
                        <button
                          key={tile.shortLabel}
                          type="button"
                          onClick={() => setActivePathwayIdx(idx)}
                          className={`relative flex cursor-pointer flex-col items-center rounded-xl border p-1.5 text-center transition-colors ${
                            isTileActive
                              ? "border-transparent bg-white shadow-sm"
                              : "border-[#E2E8F0] bg-white/80 hover:bg-white"
                          }`}
                        >
                          {isTileActive && (
                            <motion.span
                              layoutId="easyDocPhoneTileActive"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 30,
                              }}
                              className="pointer-events-none absolute inset-0 rounded-xl border-2"
                              style={{
                                borderColor: tile.color,
                                boxShadow: `0 6px 14px -6px ${tile.color}55`,
                              }}
                            />
                          )}
                          <span
                            className="relative z-10 grid h-6 w-6 place-items-center rounded-lg text-white shadow-2xs"
                            style={{ backgroundColor: tile.color }}
                          >
                            <MedisysIcon name={tile.icon} size={13} />
                          </span>
                          <span className="relative z-10 mt-1 text-[8.5px] font-bold text-[#0F172A]">
                            {tile.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Synchronized Live Action Card */}
                  <div className="mt-2.5 overflow-hidden rounded-xl border border-[#DCE7F6] bg-[#F8FBFF] p-2.5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePathway.shortLabel}
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div
                          className="text-[8.5px] font-bold uppercase tracking-wider"
                          style={{ color: activePathway.color }}
                        >
                          {activePathway.previewTag}
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate font-display text-[11.5px] font-bold text-[#0F172A]">
                              {activePathway.previewTitle}
                            </div>
                            <div className="truncate text-[9px] text-[#64748B]">
                              {activePathway.previewMeta}
                            </div>
                          </div>
                          <motion.span
                            whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                            className="shrink-0 rounded-full px-2.5 py-0.5 text-[9.5px] font-bold text-white shadow-xs"
                            style={{ backgroundColor: activePathway.color }}
                          >
                            {activePathway.previewCta}
                          </motion.span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Subtle Home Indicator Bar */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-slate-300/80"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
