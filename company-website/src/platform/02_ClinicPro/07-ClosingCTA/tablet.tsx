import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { clinicProClosingData, type ClinicProClosingProps } from "./data";

export default function ClinicProClosingTablet({
  onNavigate,
}: ClinicProClosingProps) {
  function handleContactClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  function handleExploreProductsClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("home", "#pulseneX");
  }

  return (
    <section className="relative bg-white py-10 dark:bg-[var(--bg)]">
      <div className="mx-auto max-w-[960px] px-7">
        <div className="rounded-lg bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-7 text-white shadow-xl">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
            {clinicProClosingData.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-[28px] font-extrabold leading-[1.12] text-white">
            {clinicProClosingData.title}
          </h2>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="/contact"
              onClick={handleContactClick}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 font-display text-[14px] font-bold whitespace-nowrap text-[#0B2545]"
            >
              <span>{clinicProClosingData.primaryCta}</span>
              <HoverArrow size={15} />
            </a>
            <a
              href="/#pulseneX"
              onClick={handleExploreProductsClick}
              className="group inline-flex min-h-[44px] items-center gap-0 rounded-full border border-white/25 bg-white/10 px-5 text-[13.5px] font-semibold whitespace-nowrap text-white transition-all duration-200 hover:gap-2 hover:border-white/45 hover:bg-white/20"
            >
              <span>{clinicProClosingData.secondaryCta}</span>
              <span className="inline-flex max-w-0 items-center overflow-hidden opacity-0 transition-all duration-200 group-hover:max-w-[20px] group-hover:opacity-100">
                <TrendingUpIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
