import { motion } from "motion/react";
import FlightTakeoffOutlinedIcon from "@mui/icons-material/FlightTakeoffOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import HighlightOffRoundedIcon from "@mui/icons-material/HighlightOffRounded";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { connectedEcosystemData } from "./data";

const ACCENTS = ["#1D4ED8", "#0F766E", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function ConnectedEcosystemDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="biogate-ecosystem"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] space-y-16 px-[clamp(24px,3.5vw,48px)]">
        {/* Band 1: Connected Airport Stakeholders */}
        <div>
          <div className="max-w-[680px]">
            <PlatformEyebrowPill
              icon={
                <FlightTakeoffOutlinedIcon
                  sx={{ fontSize: 15, color: "#0369A1" }}
                  aria-hidden="true"
                />
              }
              label={connectedEcosystemData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {connectedEcosystemData.titleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {connectedEcosystemData.titleAccent}
              </span>
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-5">
            {connectedEcosystemData.partners.map((p, idx) => {
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <motion.div
                  key={p.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{
                    opacity: { duration: 0.3, delay: idx * 0.04 },
                    y: { type: "spring", stiffness: 320, damping: 24 },
                  }}
                  className="rounded-[14px] border bg-[var(--surface-solid)] p-6 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                  style={{ borderColor: `${accent}38` }}
                >
                  <div className="flex items-center gap-3">
                    <PlatformIconTile color={accent} size="md">
                      <BioGateIcon name={p.icon} size={18} />
                    </PlatformIconTile>
                    <h3 className="font-display text-[15px] font-bold leading-snug text-[#0F172A] dark:text-white">
                      {p.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                    {p.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Band 2: Transformation Comparison */}
        <div
          id="biogate-transform"
          className="scroll-mt-[84px] border-t border-[#CBD5E1]/65 pt-14 dark:border-slate-800/80"
        >
          <div className="max-w-[680px]">
            <PlatformEyebrowPill
              icon={
                <AutoAwesomeOutlinedIcon
                  sx={{ fontSize: 15, color: "#6D28D9" }}
                  aria-hidden="true"
                />
              }
              label={connectedEcosystemData.transformEyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(28px,3vw,38px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {connectedEcosystemData.transformTitleStart}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {connectedEcosystemData.transformTitleAccent}
              </span>
            </h2>
          </div>

          <div
            className="mt-7 overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
            style={{ borderColor: "#0F766E38" }}
          >
            <div className="grid grid-cols-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em]">
              <span className="text-[#64748B]">Traditional Screening</span>
              <span className="text-[#0F766E] dark:text-teal-300">BIOGATE 2035</span>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {connectedEcosystemData.comparisons.map((row) => (
                <div
                  key={row.traditional}
                  className="grid grid-cols-2 items-center gap-6 px-6 py-4 text-[13.5px]"
                >
                  <div className="flex items-center gap-2.5 text-[#64748B] dark:text-slate-400">
                    <HighlightOffRoundedIcon
                      sx={{ fontSize: 17, color: "#BE123C" }}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-semibold text-[#0F172A] dark:text-white">
                    <CheckCircleOutlineRoundedIcon
                      sx={{ fontSize: 17, color: "#0F766E" }}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span>{row.biogate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
