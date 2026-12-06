import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import { assetUrl } from "../../components/data/siteData";
import {
  missionPillars,
  storyMissionHeader,
  visionMottos,
} from "./data";

export default function StoryMissionMobile() {
  return (
    <section
      id="story-mission"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <FlagOutlinedIcon
            sx={{ fontSize: 15, color: "#0D9488" }}
            aria-hidden="true"
          />
          <span>{storyMissionHeader.badge}</span>
        </div>

        <h2 className="mt-3.5 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {storyMissionHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {storyMissionHeader.headlineAccent}
          </span>
        </h2>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {storyMissionHeader.subtitle}
        </p>

        <div className="liquid-glass mt-5 overflow-hidden rounded-[8px] p-2">
          <img
            src={assetUrl(storyMissionHeader.careImage)}
            alt={storyMissionHeader.careImageAlt}
            className="h-[200px] w-full rounded-[8px] object-cover object-center"
          />
        </div>

        <div className="mt-5 space-y-4">
          {visionMottos.map((item) => (
            <article
              key={item.id}
              className="liquid-glass rounded-[8px] p-5"
              style={{ borderTopWidth: "3px", borderTopColor: item.accent }}
            >
              <span
                className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: item.accent }}
              >
                {item.tag}
              </span>
              <h3 className="mt-2 font-display text-[19px] font-extrabold leading-[1.28] text-[#0F172A] dark:text-white">
                “{item.quote}”
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {missionPillars.map((pillar) => (
            <div key={pillar.id} className="liquid-glass rounded-[8px] p-5">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[8px] border border-[#CBD5E1]/70 bg-white p-0.5">
                  <img
                    src={assetUrl(pillar.iconImg)}
                    alt={pillar.title}
                    width={40}
                    height={40}
                    className="h-full w-full rounded-[8px] object-cover"
                  />
                </div>
                <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
