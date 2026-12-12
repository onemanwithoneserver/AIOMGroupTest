import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { BioGateIcon } from "../shared";
import { connectedEcosystemData } from "./data";

export default function ConnectedEcosystemDesktop() {
  return (
    <section
      id="biogate-ecosystem"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1320px] space-y-16 px-[clamp(24px,3.5vw,48px)]">
        {/* Band 1: Connected Airport Stakeholders */}
        <div>
          <PlatformReveal className="max-w-[700px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {connectedEcosystemData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {connectedEcosystemData.titleStart}
              <span className="text-[#1D4ED8]">
                {connectedEcosystemData.titleAccent}
              </span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
              {connectedEcosystemData.subtitle}
            </p>
          </PlatformReveal>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {connectedEcosystemData.partners.map((partner) => (
              <PlatformSpotlightCard
                key={partner.title}
                className="liquid-glass flex items-start gap-3.5 rounded-xl p-5"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white shadow-xs"
                  style={{ backgroundColor: partner.accent }}
                >
                  <BioGateIcon name={partner.icon} size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {partner.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#475569] dark:text-[var(--text-muted)]">
                    {partner.desc}
                  </p>
                </div>
              </PlatformSpotlightCard>
            ))}
          </div>
        </div>

        {/* Band 2: Traditional Screening vs. BIOGATE 2035 */}
        <div
          id="biogate-transform"
          className="scroll-mt-24 border-t border-[#E1E9F5] pt-14 dark:border-[var(--border)]"
        >
          <div className="max-w-[660px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {connectedEcosystemData.transformEyebrow}
            </div>
            <h2 className="mt-2 font-display text-[clamp(26px,3vw,38px)] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {connectedEcosystemData.transformTitleStart}
              <span className="text-[#1D4ED8]">
                {connectedEcosystemData.transformTitleAccent}
              </span>
            </h2>
          </div>

          <div className="mt-7 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
            <div className="grid grid-cols-[1fr_44px_1fr] items-center border-b border-[#E1E9F5] bg-[#F7FAFE] px-6 py-3 text-[11px] font-bold tracking-[0.1em] uppercase dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
              <span className="text-[#DC2626]">Traditional Screening</span>
              <span />
              <span className="text-[#0F766E]">BIOGATE 2035</span>
            </div>

            <div className="divide-y divide-[#E1E9F5] dark:divide-[var(--border)]">
              {connectedEcosystemData.comparisons.map((row) => (
                <div
                  key={row.traditional}
                  className="grid grid-cols-[1fr_44px_1fr] items-center gap-3 px-6 py-3.5 transition-colors hover:bg-[#F7FAFE]/70 dark:hover:bg-[var(--bg-soft)]/50"
                >
                  <div className="flex items-center gap-3 rounded-lg border border-[#FEE2E2] bg-[#FEF2F2]/70 px-3.5 py-2.5 text-[13.5px] text-[#475569] dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-slate-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                      <CloseIcon sx={{ fontSize: 13 }} />
                    </span>
                    <span>{row.traditional}</span>
                  </div>

                  <div className="flex justify-center text-[#0F766E]">
                    <ArrowForwardIcon sx={{ fontSize: 18 }} />
                  </div>

                  <div className="flex items-center gap-3 rounded-lg border border-[#0F766E]/25 bg-[#F0FDF9] px-3.5 py-2.5 text-[13.5px] font-semibold text-[#0F172A] dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-white">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                      <CheckIcon sx={{ fontSize: 13 }} />
                    </span>
                    <span>{row.biogate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AIOM Vision Strip */}
          <div className="mt-6 flex items-center gap-4 rounded-xl border border-[#1D4ED8]/25 bg-[#EEF3FD] px-6 py-4 dark:border-[#1D4ED8]/35 dark:bg-[#1D4ED8]/15">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
              <BioGateIcon name="verified" size={20} />
            </span>
            <div>
              <div className="font-display text-[15px] font-extrabold text-[#0B2545] dark:text-white">
                {connectedEcosystemData.missionTitle}
              </div>
              <p className="mt-0.5 text-[13px] text-[#334155] dark:text-slate-300">
                {connectedEcosystemData.missionSubtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
