import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { EmplOSIcon } from "../shared";
import { workforceSuiteData } from "./data";

export default function WorkforceSuiteTablet() {
  return (
    <section
      id="emplos-suite"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<GroupsOutlinedIcon sx={{ fontSize: 15, color: "#0F766E" }} aria-hidden="true" />}
          label={workforceSuiteData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {workforceSuiteData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {workforceSuiteData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {workforceSuiteData.modules.map((mod) => (
            <div
              key={mod.num}
              className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
              style={{ borderColor: `${mod.accent}38` }}
            >
              <div className="flex items-center gap-2.5">
                <PlatformIconTile color={mod.accent} size="sm">
                  <EmplOSIcon name={mod.icon} size={14} />
                </PlatformIconTile>
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                  {mod.num} · {mod.title}
                </div>
              </div>
              <p className="mt-2 text-[12px] text-[#475569] dark:text-slate-300">
                {mod.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
