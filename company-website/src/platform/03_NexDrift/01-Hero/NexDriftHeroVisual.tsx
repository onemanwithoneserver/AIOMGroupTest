import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { NexDriftIcon } from "../shared";

interface DriftCheckRow {
  key: string;
  golden: string;
  drifted: string;
  status: "unauthorized" | "authorized";
  ticket: string;
}

const DRIFT_ROWS: DriftCheckRow[] = [
  {
    key: "PermitRootLogin",
    golden: "no",
    drifted: "yes",
    status: "unauthorized",
    ticket: "No Ticket",
  },
  {
    key: "ssh port 22",
    golden: "10.0.0.0/8",
    drifted: "0.0.0.0/0",
    status: "unauthorized",
    ticket: "Off-Hours",
  },
  {
    key: "admin users",
    golden: "ops, secops",
    drifted: "ops, secops, tmpadm",
    status: "unauthorized",
    ticket: "Shadow User",
  },
  {
    key: "openssl",
    golden: "3.0.13",
    drifted: "3.0.15",
    status: "authorized",
    ticket: "CHG-1042 OK",
  },
];

export default function NexDriftHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [remediated, setRemediated] = useState(false);
  const [paused, setPaused] = useState(false);

  // Subtle auto-demonstration of detect -> safe rollback -> verify cycle
  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setRemediated((prev) => !prev);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToFlow() {
    document
      .getElementById("nexdrift-goldenstate")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <div
      className="platform-dark-console relative mx-auto w-full max-w-[540px] overflow-hidden rounded-[24px] border border-[#1E293B] bg-[#071124] p-4 sm:p-5 text-white shadow-[0_28px_68px_-20px_rgba(2,6,23,0.68)] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Sweeping Optical Laser Scanline */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-10%", "110%"] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.16),transparent)]"
        />
      )}

      {/* Header + Interactive Rollback Toggle */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#1D4ED8] text-white shadow-sm">
            <NexDriftIcon name="fingerprint" size={19} />
          </span>
          <div>
            <div className="font-display text-[13.5px] font-extrabold leading-tight text-white">
              Golden State Verifier
            </div>
            <div className="font-mono text-[10.5px] text-sky-300/90">
              SHA-256 · prod-core-eu01 · 39 Collectors
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setRemediated((prev) => !prev)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition-all ${
            remediated
              ? "bg-[#0F766E] text-white shadow-sm"
              : "bg-[#E11D48] text-white shadow-sm hover:bg-[#BE123C]"
          }`}
        >
          <NexDriftIcon
            name={remediated ? "verified" : "rollback"}
            size={14}
          />
          <span>{remediated ? "Restored to Golden" : "Run Safe Rollback"}</span>
        </button>
      </div>

      {/* Live Diff Matrix Rows */}
      <div className="relative z-20 mt-3.5 space-y-2">
        {DRIFT_ROWS.map((row, idx) => {
          const isClean = row.status === "authorized" || remediated;
          const displayValue = remediated && row.status === "unauthorized"
            ? row.golden
            : row.drifted;

          return (
            <motion.div
              key={row.key}
              layout
              transition={{ duration: 0.28, delay: idx * 0.04 }}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors ${
                isClean
                  ? "border-teal-400/25 bg-teal-500/[0.08]"
                  : "border-rose-400/35 bg-rose-500/[0.11]"
              }`}
            >
              <div className="min-w-0">
                <div className="font-mono text-[12px] font-bold text-slate-100">
                  {row.key}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[10.5px]">
                  <span className="text-slate-400">Golden: {row.golden}</span>
                  <span className="text-slate-500">→</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${row.key}-${displayValue}`}
                      initial={reducedMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: 4 }}
                      className={
                        isClean
                          ? "font-bold text-teal-300"
                          : "font-bold text-rose-300"
                      }
                    >
                      {displayValue}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white ${
                  isClean ? "bg-[#0F766E]" : "bg-[#E11D48]"
                }`}
              >
                <NexDriftIcon
                  name={isClean ? "check" : "warning"}
                  size={12}
                />
                <span>
                  {remediated && row.status === "unauthorized"
                    ? "Rolled Back"
                    : row.ticket}
                </span>
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Cryptographic Audit Chain Footer */}
      {!compact && (
        <div className="relative z-20 mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#0F766E] text-white">
              <NexDriftIcon name="link" size={14} />
            </span>
            <span className="truncate font-mono text-[10.5px] text-slate-300">
              {remediated
                ? "Audit Pack #EV-904 Sealed · Zero Active Drift"
                : "3 Unauthorized Deviations Detected · Approval Gate Armed"}
            </span>
          </div>
          <button
            type="button"
            onClick={scrollToFlow}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-bold text-sky-300 hover:text-white"
          >
            <span>Inspect Diff</span>
            <HoverArrow size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
