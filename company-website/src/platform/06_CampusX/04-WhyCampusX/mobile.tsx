import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { PlatformEyebrowPill } from "../../_shared/PlatformPrimitives";
import { whyCampusXData } from "./data";

export default function WhyCampusXMobile() {
  return (
    <section
      id="campusx-why"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<WorkspacePremiumOutlinedIcon sx={{ fontSize: 14, color: "#6D28D9" }} aria-hidden="true" />}
          label={whyCampusXData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {whyCampusXData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {whyCampusXData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {whyCampusXData.rows.map((row) => (
            <div
              key={row.capability}
              className="rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
              style={{ borderColor: `${row.accent}38` }}
            >
              <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                {row.capability}
              </div>
              <div className="mt-1 flex items-start gap-1.5 text-[12px] text-[#475569] dark:text-slate-300">
                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 14, color: row.accent }} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{row.benefit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
