import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { howOrganNestData } from "./data";

const STEP_ACCENTS = ["#0F766E", "#1D4ED8", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksTablet() {
  return (
    <section
      id="organnest-how"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <PlatformEyebrowPill
          icon={<LocalShippingOutlinedIcon sx={{ fontSize: 15, color: "#1D4ED8" }} aria-hidden="true" />}
          label={howOrganNestData.eyebrow}
        />
        <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {howOrganNestData.titleStart}
          <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
            {howOrganNestData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/organnest/farm-delivery.jpg")}
          alt="Direct farm-to-home delivery"
          loading="lazy"
          className="mt-5 aspect-[16/7] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-5 grid grid-cols-5 gap-3">
          {howOrganNestData.steps.map((step, idx) => {
            const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
            return (
              <div
                key={step.num}
                className="rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <OrganNestIcon name={step.icon} size={14} />
                </PlatformIconTile>
                <div className="mt-2 font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                  {step.num} · {step.title}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#475569] dark:text-slate-300">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
