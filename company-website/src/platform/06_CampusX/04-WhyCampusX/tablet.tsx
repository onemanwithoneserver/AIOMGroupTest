import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { PlatformEyebrowPill } from "../../_shared/PlatformPrimitives";
import { whyCampusXData } from "./data";

export default function WhyCampusXTablet() {
  return (
    <section
      id="campusx-why"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<WorkspacePremiumOutlinedIcon sx={{ fontSize: 15, color: "#6D28D9" }} aria-hidden="true" />}
          label={whyCampusXData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {whyCampusXData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {whyCampusXData.titleAccent}
          </span>
        </h2>

        <div
          className="mt-6 divide-y divide-[var(--border)] overflow-hidden rounded-[14px] border bg-[var(--surface-solid)] shadow-xs"
          style={{ borderColor: "#1D4ED838" }}
        >
          {whyCampusXData.rows.map((row) => (
            <div key={row.capability} className="grid grid-cols-2 gap-4 px-5 py-3.5 text-[12.5px]">
              <span className="font-display font-bold text-[#0F172A] dark:text-white">
                {row.capability}
              </span>
              <span className="flex items-center gap-1.5 text-[#334155] dark:text-slate-200">
                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: row.accent }} aria-hidden="true" />
                {row.benefit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
