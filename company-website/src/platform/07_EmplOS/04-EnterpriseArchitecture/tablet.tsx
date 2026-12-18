import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { enterpriseArchitectureData } from "./data";

export default function EnterpriseArchitectureTablet() {
  return (
    <section
      id="emplos-enterprise"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<SecurityOutlinedIcon sx={{ fontSize: 15, color: "#6D28D9" }} aria-hidden="true" />}
          label={enterpriseArchitectureData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {enterpriseArchitectureData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {enterpriseArchitectureData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {enterpriseArchitectureData.techSpecs.map((spec) => (
            <div
              key={spec.title}
              className="flex items-center gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
              style={{ borderColor: `${spec.accent}38` }}
            >
              <PlatformIconTile color={spec.accent} size="sm">
                <EmplOSIcon name={spec.icon} size={14} />
              </PlatformIconTile>
              <span className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                {spec.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
