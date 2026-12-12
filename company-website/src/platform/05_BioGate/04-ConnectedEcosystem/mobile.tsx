import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { BioGateIcon } from "../shared";
import { connectedEcosystemData } from "./data";

export default function ConnectedEcosystemMobile() {
  return (
    <section
      id="biogate-ecosystem"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full space-y-10 px-5">
        <div>
          <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {connectedEcosystemData.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {connectedEcosystemData.titleStart}
            <span className="text-[#1D4ED8]">{connectedEcosystemData.titleAccent}</span>
          </h2>

          <div className="mt-4 space-y-2.5">
            {connectedEcosystemData.partners.map((partner) => (
              <div
                key={partner.title}
                className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: partner.accent }}
                >
                  <BioGateIcon name={partner.icon} size={16} />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                    {partner.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                    {partner.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="biogate-transform" className="border-t border-[#E1E9F5] pt-8 dark:border-[var(--border)]">
          <h2 className="font-display text-[22px] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
            {connectedEcosystemData.transformTitleStart}
            <span className="text-[#1D4ED8]">{connectedEcosystemData.transformTitleAccent}</span>
          </h2>

          <div className="mt-4 space-y-2.5">
            {connectedEcosystemData.comparisons.map((row) => (
              <div
                key={row.traditional}
                className="rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
              >
                <div className="flex items-start gap-2 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DC2626] text-white">
                    <CloseIcon sx={{ fontSize: 11 }} />
                  </span>
                  <span>{row.traditional}</span>
                </div>
                <div className="mt-1.5 flex items-start gap-2 text-[12.5px] font-semibold text-[#0F172A] dark:text-white">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white">
                    <CheckIcon sx={{ fontSize: 11 }} />
                  </span>
                  <span>{row.biogate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
