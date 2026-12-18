import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { institutionalOpsData } from "./data";

export default function InstitutionalOpsTablet() {
  return (
    <section
      id="campusx-operations"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<HubOutlinedIcon sx={{ fontSize: 15, color: "#0F766E" }} aria-hidden="true" />}
          label={institutionalOpsData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {institutionalOpsData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {institutionalOpsData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {institutionalOpsData.operations.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
              style={{ borderColor: `${item.accent}38` }}
            >
              <PlatformIconTile color={item.accent} size="sm">
                <CampusXIcon name={item.icon} size={15} />
              </PlatformIconTile>
              <div>
                <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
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
