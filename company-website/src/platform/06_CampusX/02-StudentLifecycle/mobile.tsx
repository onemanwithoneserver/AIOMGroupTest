import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { studentLifecycleData } from "./data";

export default function StudentLifecycleMobile() {
  return (
    <section
      id="campusx-lifecycle"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<SchoolOutlinedIcon sx={{ fontSize: 14, color: "#1D4ED8" }} aria-hidden="true" />}
          label={studentLifecycleData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {studentLifecycleData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {studentLifecycleData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/campusx/university-campus.jpg")}
          alt="Campus-X connected university campus"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {studentLifecycleData.stages.map((stage) => (
            <div
              key={stage.num}
              className="rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
              style={{ borderColor: `${stage.accent}38` }}
            >
              <div className="flex items-center gap-2.5">
                <PlatformIconTile color={stage.accent} size="sm">
                  <CampusXIcon name={stage.icon} size={14} />
                </PlatformIconTile>
                <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                  {stage.num} · {stage.title}
                </div>
              </div>
              <p className="mt-1.5 text-[12px] text-[#475569] dark:text-slate-300">
                {stage.capabilities.slice(0, 3).join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
