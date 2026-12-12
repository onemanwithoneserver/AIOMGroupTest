import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { whyOrganNestData } from "./data";

export default function WhyOrganNestDesktop() {
  return (
    <section
      id="organnest-why"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        <PlatformReveal className="max-w-[680px]">
          <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
            {whyOrganNestData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
            {whyOrganNestData.titleStart}
            <span className="text-[#1D4ED8]">{whyOrganNestData.titleAccent}</span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
            {whyOrganNestData.subtitle}
          </p>
        </PlatformReveal>

        {/* 6 Core Benefit Cards */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {whyOrganNestData.benefits.map((item) => (
            <PlatformSpotlightCard
              key={item.title}
              className="liquid-glass rounded-xl p-5"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-xs"
                style={{ backgroundColor: item.accent }}
              >
                <OrganNestIcon name={item.icon} size={20} />
              </span>
              <h3 className="mt-4 font-display text-[17px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569] dark:text-[var(--text-muted)]">
                {item.desc}
              </p>
            </PlatformSpotlightCard>
          ))}
        </div>

        {/* Direct vs. Traditional Supply Chain Comparison Bar */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E1E9F5] bg-white px-5 py-4 dark:border-[var(--border)] dark:bg-[var(--bg)]">
            <div className="text-[11px] font-bold tracking-[0.1em] text-[#64748B] uppercase">
              Traditional Multi-Layer Supply Chain
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {whyOrganNestData.traditionalFlow.map((node, idx) => (
                <div key={node} className="flex items-center gap-1.5">
                  <span className="rounded-md border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-1 text-[12px] font-medium text-[#64748B] dark:border-[var(--border)] dark:bg-[var(--bg-soft)]">
                    {node}
                  </span>
                  {idx < whyOrganNestData.traditionalFlow.length - 1 && (
                    <ArrowForwardIcon sx={{ fontSize: 13 }} className="text-[#94A3B8]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="platform-dark-console rounded-xl border border-[#0F766E]/30 bg-[#0B172A] px-5 py-4 text-white">
            <div className="text-[11px] font-bold tracking-[0.1em] text-[#5EEAD4] uppercase">
              OrganNest Direct Farm-to-Home
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {whyOrganNestData.organNestFlow.map((node, idx) => (
                <div key={node} className="flex items-center gap-2">
                  <span
                    className={`rounded-md px-3 py-1 text-[12.5px] font-bold ${
                      idx === 1
                        ? "bg-[#0F766E] text-white"
                        : "border border-white/15 bg-white/10 text-white"
                    }`}
                  >
                    {node}
                  </span>
                  {idx < whyOrganNestData.organNestFlow.length - 1 && (
                    <ArrowForwardIcon sx={{ fontSize: 15 }} className="text-[#5EEAD4]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
