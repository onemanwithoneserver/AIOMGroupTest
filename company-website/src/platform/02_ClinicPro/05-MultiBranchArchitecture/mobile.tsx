import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { multiBranchData } from "./data";

export default function MultiBranchArchitectureMobile() {
  return (
    <section
      id="clinicpro-multibranch"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={
            <AccountTreeOutlinedIcon
              sx={{ fontSize: 14, color: "#0369A1" }}
              aria-hidden="true"
            />
          }
          label={multiBranchData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {multiBranchData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {multiBranchData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/clinicpro/multi-branch-clinic.jpg")}
          alt="Multi-branch outpatient clinic reception"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {multiBranchData.pillars.map((p, idx) => {
            const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#0369A1" : "#1D4ED8";
            return (
              <div
                key={p.title}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <ClinicProIcon name={p.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {p.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
