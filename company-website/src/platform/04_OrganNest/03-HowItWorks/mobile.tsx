import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { assetUrl } from "../../../components/data/siteData";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { howOrganNestData } from "./data";

const STEP_ACCENTS = ["#0F766E", "#1D4ED8", "#0369A1", "#6D28D9", "#C2410C"];

export default function HowItWorksMobile() {
  return (
    <section
      id="organnest-how"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <PlatformEyebrowPill
          compact
          icon={<LocalShippingOutlinedIcon sx={{ fontSize: 14, color: "#1D4ED8" }} aria-hidden="true" />}
          label={howOrganNestData.eyebrow}
        />
        <h2 className="mt-2.5 font-display text-[25px] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {howOrganNestData.titleStart}
          <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
            {howOrganNestData.titleAccent}
          </span>
        </h2>

        <img
          src={assetUrl("/images/organnest/farm-delivery.jpg")}
          alt="Direct farm-to-home delivery"
          loading="lazy"
          className="mt-4 aspect-[16/9] w-full rounded-[14px] border border-[#CBD5E1]/75 object-cover dark:border-slate-700/80"
        />

        <div className="mt-4 space-y-2.5">
          {howOrganNestData.steps.map((step, idx) => {
            const accent = STEP_ACCENTS[idx % STEP_ACCENTS.length];
            return (
              <div
                key={step.num}
                className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-xs"
                style={{ borderColor: `${accent}38` }}
              >
                <PlatformIconTile color={accent} size="sm">
                  <OrganNestIcon name={step.icon} size={14} />
                </PlatformIconTile>
                <div>
                  <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                    {step.num} · {step.title}
                  </div>
                  <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                    {step.desc}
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
