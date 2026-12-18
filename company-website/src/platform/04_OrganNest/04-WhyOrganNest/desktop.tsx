import { motion } from "motion/react";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { whyOrganNestData } from "./data";

const ACCENTS = ["#0F766E", "#1D4ED8", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function WhyOrganNestDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="organnest-why"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <VerifiedOutlinedIcon
                sx={{ fontSize: 15, color: "#C2410C" }}
                aria-hidden="true"
              />
            }
            label={whyOrganNestData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {whyOrganNestData.titleStart}
            <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
              {whyOrganNestData.titleAccent}
            </span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-5">
          {whyOrganNestData.benefits.map((b, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <motion.div
                key={b.title}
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
                    <OrganNestIcon name={b.icon} size={18} />
                  </PlatformIconTile>
                  <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                    {b.title}
                  </h3>
                </div>
                <p className="mt-3 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
                  {b.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Direct vs Traditional Supply Chain Comparison */}
        <div className="mt-7 grid grid-cols-2 gap-5">
          <div className="rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--surface-solid)] p-5 dark:border-slate-700/80">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
              Traditional Supply Chain (6 Hops)
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {whyOrganNestData.traditionalFlow.map((node, i) => (
                <span key={node} className="inline-flex items-center gap-1.5">
                  <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11.5px] font-semibold text-[#475569] dark:text-slate-300">
                    {node}
                  </span>
                  {i < whyOrganNestData.traditionalFlow.length - 1 && (
                    <ArrowForwardIcon sx={{ fontSize: 12 }} className="text-[#94A3B8]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>

          <div
            className="rounded-[14px] border bg-[linear-gradient(135deg,#0B2545_0%,#0F766E_100%)] p-5 text-white shadow-md"
            style={{ borderColor: "#0F766E60" }}
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
              OrganNest Direct Farm-to-Home
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {whyOrganNestData.organNestFlow.map((node, i) => (
                <span key={node} className="inline-flex items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[12px] font-bold text-white">
                    {node}
                  </span>
                  {i < whyOrganNestData.organNestFlow.length - 1 && (
                    <ArrowForwardIcon sx={{ fontSize: 14, color: "#5EEAD4" }} aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
