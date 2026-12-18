import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIcon, MedisysIconBadge } from "../shared";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsMobile() {
  const reducedMotion = useReducedMotion();
  const [activeClaimIdx, setActiveClaimIdx] = useState(1);
  const activeClaimStep = lataData.journeySteps[activeClaimIdx];

  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full space-y-12 px-5">
        {/* Band 1: LATA */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
            <PolicyOutlinedIcon
              sx={{ fontSize: 14, color: "#C2410C" }}
              aria-hidden="true"
            />
            <span>{lataData.eyebrow}</span>
          </span>
          <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {lataData.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {lataData.titleAccent}
            </span>
          </h2>

          <div className="mt-4 overflow-hidden rounded-[14px] border border-white/15 bg-[linear-gradient(155deg,#0B2545_0%,#123C69_100%)] p-4 text-white shadow-lg">
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <div className="font-display text-[14.5px] font-extrabold">
                Encounter to Claim Flow
              </div>
              <span className="rounded-full bg-[#0F766E]/40 px-2.5 py-0.5 text-[9.5px] font-bold text-[#99F6E4]">
                Cashless
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {lataData.journeySteps.map((st, idx) => {
                const isActive = idx === activeClaimIdx;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setActiveClaimIdx(idx)}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] font-bold ${
                      isActive
                        ? "border-[#5EEAD4]/60 bg-white/14 text-white"
                        : "border-white/10 bg-white/[0.04] text-slate-300"
                    }`}
                  >
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded text-[9.5px] ${
                        isActive
                          ? "bg-[#5EEAD4] text-[#0B2545]"
                          : "bg-white/10 text-slate-200"
                      }`}
                    >
                      {st.num}
                    </span>
                    <span className="truncate">{st.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-lg border border-white/12 bg-white/[0.06] px-3 py-2 text-[11.5px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeClaimStep.num}
                  initial={reducedMotion ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="font-bold text-white">
                    {activeClaimStep.num} · {activeClaimStep.title}
                  </div>
                  <div className="mt-0.5 text-slate-300">{activeClaimStep.desc}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {lataData.benefits.map((b) => (
              <div
                key={b.num}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${b.color}38` }}
              >
                <MedisysIconBadge icon={b.icon} color={b.color} size="sm" />
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {b.title}
                  </div>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                    {b.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Band 2: EasyDoc */}
        <div className="border-t border-[var(--border)] pt-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
            <PhoneIphoneOutlinedIcon
              sx={{ fontSize: 14, color: "#6D28D9" }}
              aria-hidden="true"
            />
            <span>{easyDocData.eyebrow}</span>
          </span>
          <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {easyDocData.titleTop}{" "}
            <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
              {easyDocData.titleAccentTeal} {easyDocData.titleAccentBlue}
            </span>
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {easyDocData.pathways.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-xs"
                style={{ borderColor: `${item.color}35` }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className="absolute right-2 bottom-2 grid h-6 w-6 place-items-center rounded-md text-white shadow-sm"
                    style={{ backgroundColor: item.color }}
                  >
                    <MedisysIcon name={item.icon} size={13} />
                  </span>
                </div>
                <div className="p-2.5">
                  <div className="font-display text-[12px] font-bold leading-snug text-[#0F172A] dark:text-white">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#64748B] dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
