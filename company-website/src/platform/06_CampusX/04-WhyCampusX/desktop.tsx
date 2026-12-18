import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { PlatformEyebrowPill } from "../../_shared/PlatformPrimitives";
import { whyCampusXData } from "./data";

export default function WhyCampusXDesktop() {
  return (
    <section
      id="campusx-why"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="max-w-[680px]">
          <PlatformEyebrowPill
            icon={
              <WorkspacePremiumOutlinedIcon
                sx={{ fontSize: 15, color: "#6D28D9" }}
                aria-hidden="true"
              />
            }
            label={whyCampusXData.eyebrow}
          />
          <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
            {whyCampusXData.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
              {whyCampusXData.titleAccent}
            </span>
          </h2>
        </div>

        <div
          className="mt-8 overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)]"
          style={{ borderColor: "#1D4ED838" }}
        >
          <div className="grid grid-cols-[1fr_1.5fr] border-b border-[var(--border)] bg-[var(--bg-subtle)] px-6 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em]">
            <span className="text-[#1D4ED8] dark:text-sky-300">Capability</span>
            <span className="text-[#0F766E] dark:text-teal-300">Institutional Benefit</span>
          </div>
          <div className="divide-y divide-[var(--border)]">
            {whyCampusXData.rows.map((row) => (
              <div
                key={row.capability}
                className="grid grid-cols-[1fr_1.5fr] items-center gap-6 px-6 py-4 text-[13.5px]"
              >
                <div className="flex items-center gap-2.5 font-display font-bold text-[#0F172A] dark:text-white">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: row.accent }}
                  />
                  <span>{row.capability}</span>
                </div>
                <div className="flex items-center gap-2 font-medium text-[#334155] dark:text-slate-200">
                  <CheckCircleOutlineRoundedIcon
                    sx={{ fontSize: 16, color: row.accent }}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>{row.benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--surface-solid)] px-6 py-4 dark:border-slate-700/80">
          <div className="font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
            {whyCampusXData.visionTitle}
          </div>
          <div className="max-w-[600px] text-[12.5px] text-[#475569] dark:text-slate-300">
            {whyCampusXData.visionBody}
          </div>
        </div>
      </div>
    </section>
  );
}
