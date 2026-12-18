import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { institutionalOpsData } from "./data";

export default function InstitutionalOpsMobile() {
  return (
    <section
      id="campusx-operations"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<HubOutlinedIcon sx={{ fontSize: 14, color: "#0F766E" }} aria-hidden="true" />}
          label={institutionalOpsData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {institutionalOpsData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {institutionalOpsData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {institutionalOpsData.operations.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
              style={{ borderColor: `${item.accent}38` }}
            >
              <PlatformIconTile color={item.accent} size="sm">
                <CampusXIcon name={item.icon} size={14} />
              </PlatformIconTile>
              <div>
                <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
