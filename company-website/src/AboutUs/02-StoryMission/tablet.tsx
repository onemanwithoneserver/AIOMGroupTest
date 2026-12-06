import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import {
  missionPillars,
  storyMissionHeader,
  visionMottos,
} from "./data";

export default function StoryMissionTablet() {
  return (
    <section
      id="story-mission"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <FlagOutlinedIcon
              sx={{ fontSize: 16, color: "#0D9488" }}
              aria-hidden="true"
            />
            <span>{storyMissionHeader.badge}</span>
          </div>
          <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {storyMissionHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {storyMissionHeader.headlineAccent}
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
            {storyMissionHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-2 gap-5">
          {visionMottos.map((item) => (
            <article
              key={item.id}
              className="liquid-glass rounded-[8px] p-6"
              style={{ borderTopWidth: "3px", borderTopColor: item.accent }}
            >
              <span
                className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: item.accent }}
              >
                {item.tag}
              </span>
              <h3 className="mt-2 font-display text-[20px] font-extrabold leading-[1.25] text-[#0F172A] dark:text-white">
                “{item.quote}”
              </h3>
              <p className="mt-2 text-[14px] leading-[1.62] text-[#334155] dark:text-slate-200">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="liquid-glass relative mt-6 overflow-hidden rounded-[8px] p-2.5">
          <div className="relative overflow-hidden rounded-[8px]">
            <img
              src={assetUrl(storyMissionHeader.careImage)}
              alt={storyMissionHeader.careImageAlt}
              className="h-[260px] w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(11,37,69,0.84)_100%)]"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-[8px] border border-white/20 bg-slate-950/55 p-3.5 text-white backdrop-blur-md">
              <div className="font-display text-[16px] font-bold">
                {storyMissionHeader.careCaptionTitle}
              </div>
              <p className="mt-0.5 text-[12.5px] text-slate-200">
                {storyMissionHeader.careCaptionDesc}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-5">
          {missionPillars.map((pillar) => (
            <div key={pillar.id} className="liquid-glass rounded-[8px] p-5">
              <div className="h-12 w-12 overflow-hidden rounded-[8px] border border-[#CBD5E1]/70 bg-white p-0.5 shadow-xs">
                <img
                  src={assetUrl(pillar.iconImg)}
                  alt={pillar.title}
                  width={44}
                  height={44}
                  className="h-full w-full rounded-[8px] object-cover"
                />
              </div>
              <h3 className="mt-3.5 font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
