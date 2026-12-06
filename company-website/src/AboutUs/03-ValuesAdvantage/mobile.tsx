import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import { Icon3D } from "../../components/ui/Icon3D";
import { competitiveAdvantages, valuesAdvantageHeader } from "./data";

export default function ValuesAdvantageMobile() {
  return (
    <section
      id="values-advantage"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-12 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <WorkspacePremiumOutlinedIcon
            sx={{ fontSize: 15, color: "#1D4ED8" }}
            aria-hidden="true"
          />
          <span>{valuesAdvantageHeader.badge}</span>
        </div>

        <h2 className="mt-3.5 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {valuesAdvantageHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {valuesAdvantageHeader.headlineAccent}
          </span>
        </h2>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
          {valuesAdvantageHeader.valuesIntro}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {valuesAdvantageHeader.coreValues.map((val) => (
            <span
              key={val}
              className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full border border-[#CBD5E1]/80 bg-[#F7FAFE] px-3 text-[11.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" aria-hidden="true" />
              {val}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-3.5">
          {competitiveAdvantages.map((adv) => (
            <article
              key={adv.number}
              className="liquid-glass rounded-[8px] p-5"
              style={{ borderTopWidth: "3px", borderTopColor: adv.accent }}
            >
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-display text-[22px] font-black leading-none"
                    style={{ color: adv.accent }}
                  >
                    {adv.number}
                  </span>
                  <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                    {adv.title}
                  </h3>
                </div>
                <Icon3D
                  name={adv.icon}
                  size={38}
                  rounded="full"
                  bgGradient={adv.iconGradient}
                  glowColor={`${adv.accent}55`}
                />
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#334155] dark:text-slate-200">
                {adv.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
