import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { CampusXIcon } from "../shared";
import { studentLifecycleData } from "./data";

export default function StudentLifecycleTablet() {
  return (
    <section
      id="campusx-lifecycle"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<SchoolOutlinedIcon sx={{ fontSize: 15, color: "#1D4ED8" }} aria-hidden="true" />}
          label={studentLifecycleData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {studentLifecycleData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {studentLifecycleData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/campusx/university-campus.jpg")}
          alt="Campus-X connected university campus"
          loading="lazy"
          className="mt-5 aspect-[16/7] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-5 grid grid-cols-2 gap-4">
          {studentLifecycleData.stages.map((stage) => (
            <div
              key={stage.num}
              className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-xs"
              style={{ borderColor: `${stage.accent}38` }}
            >
              <div className="flex items-center gap-2.5">
                <PlatformIconTile color={stage.accent} size="sm">
                  <CampusXIcon name={stage.icon} size={14} />
                </PlatformIconTile>
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                  {stage.num} · {stage.title}
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-2.5">
                {stage.capabilities.slice(0, 4).map((cap) => (
                  <li key={cap} className="flex items-start gap-1.5 text-[12px] text-[#475569] dark:text-slate-300">
                    <CheckIcon sx={{ fontSize: 13, color: stage.accent }} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
