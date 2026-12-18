import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { enterpriseArchitectureData } from "./data";

export default function EnterpriseArchitectureMobile() {
  return (
    <section
      id="emplos-enterprise"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<SecurityOutlinedIcon sx={{ fontSize: 14, color: "#6D28D9" }} aria-hidden="true" />}
          label={enterpriseArchitectureData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {enterpriseArchitectureData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {enterpriseArchitectureData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {enterpriseArchitectureData.techSpecs.slice(0, 6).map((spec) => (
            <div
              key={spec.title}
              className="flex items-center gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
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
