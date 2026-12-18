import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { workforceSuiteData } from "./data";

export default function WorkforceSuiteMobile() {
  return (
    <section
      id="emplos-suite"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<GroupsOutlinedIcon sx={{ fontSize: 14, color: "#0F766E" }} aria-hidden="true" />}
          label={workforceSuiteData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {workforceSuiteData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {workforceSuiteData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {workforceSuiteData.modules.map((mod) => (
            <div
              key={mod.num}
              className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
              style={{ borderColor: `${mod.accent}38` }}
            >
              <PlatformIconTile color={mod.accent} size="sm">
                <EmplOSIcon name={mod.icon} size={14} />
              </PlatformIconTile>
              <div>
                <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                  {mod.num} · {mod.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                  {mod.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
