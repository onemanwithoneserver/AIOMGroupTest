import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { whyOrganNestData } from "./data";

const ACCENTS = ["#0F766E", "#1D4ED8", "#0369A1", "#6D28D9", "#C2410C", "#BE123C"];

export default function WhyOrganNestMobile() {
  return (
    <section
      id="organnest-why"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<VerifiedOutlinedIcon sx={{ fontSize: 14, color: "#C2410C" }} aria-hidden="true" />}
          label={whyOrganNestData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {whyOrganNestData.titleStart}
          <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
            {whyOrganNestData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 space-y-2.5">
          {whyOrganNestData.benefits.map((b, idx) => {
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <div
                key={b.title}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <OrganNestIcon name={b.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <h3 className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {b.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {b.desc}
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
