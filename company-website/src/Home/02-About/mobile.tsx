import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import { assetUrl } from "../../components/data/siteData";
import { HoverArrow } from "../../components/ui/HoverArrow";
import type { PageView } from "../../components/store/useAppStore";
import {
  homeAboutHighlights,
  homeAboutOverview,
  type AboutSectionProps,
} from "./data";

export default function AboutMobile({ onNavigate }: AboutSectionProps) {
  function openPage(
    targetPage: PageView,
    hash?: string
  ) {
    if (onNavigate) {
      onNavigate(targetPage, hash);
    }
  }

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7FAFE] py-12 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="liquid-glass rounded-[8px] p-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <BusinessOutlinedIcon
              sx={{ fontSize: 15, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{homeAboutOverview.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {homeAboutOverview.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {homeAboutOverview.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#334155] dark:text-slate-200">
            {homeAboutOverview.summary}
          </p>

          <div className="mt-4 space-y-2.5">
            {homeAboutHighlights.map((item) => (
              <a
                key={item.id}
                href={`/${item.page}${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  openPage(item.page, item.hash);
                }}
                className="flex items-center gap-3.5 rounded-[8px] border border-[#CBD5E1]/70 bg-white/85 p-3.5 dark:border-slate-700/70 dark:bg-slate-900/65"
              >
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[8px] border border-[#CBD5E1]/70 bg-white p-0.5 shadow-2xs">
                  <img
                    src={assetUrl(item.iconImg)}
                    alt={item.title}
                    width={40}
                    height={40}
                    className="h-full w-full rounded-[8px] object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-[#475569] dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-5">
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                openPage("about");
              }}
              className="group liquid-glass-cta inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-[14.5px] font-semibold text-white"
            >
              <span>{homeAboutOverview.ctaLabel}</span>
              <HoverArrow size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
