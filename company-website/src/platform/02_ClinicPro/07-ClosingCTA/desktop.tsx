import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { clinicProClosingData, type ClinicProClosingProps } from "./data";

export default function ClinicProClosingDesktop({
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
    <section className="relative bg-white py-12 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
        <div className="relative overflow-hidden rounded-lg bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-8 py-6 text-white shadow-xl">
          <div className="flex items-center justify-between gap-8">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                {clinicProClosingData.eyebrow}
              </div>
              <h2 className="mt-1.5 font-display text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
                {clinicProClosingData.title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-row items-center gap-3">
              <a
                href="/contact"
                onClick={handleContactClick}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 font-display text-[14px] font-bold whitespace-nowrap text-[#0B2545] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>{clinicProClosingData.primaryCta}</span>
                <HoverArrow size={15} />
              </a>
              <a
                href="/#pulseneX"
                onClick={handleExploreProductsClick}
                className="group inline-flex min-h-[44px] items-center gap-0 rounded-full border border-white/25 bg-white/10 px-5 text-[13.5px] font-semibold whitespace-nowrap text-white transition-all duration-200 hover:-translate-y-0.5 hover:gap-2 hover:border-white/45 hover:bg-white/20"
              >
                <span>{clinicProClosingData.secondaryCta}</span>
                <span className="inline-flex max-w-0 items-center overflow-hidden opacity-0 transition-all duration-200 group-hover:max-w-[20px] group-hover:opacity-100">
                  <TrendingUpIcon
                    sx={{ fontSize: 17 }}
                    className="translate-y-0.5 -translate-x-1 transition-transform duration-200 group-hover:translate-x-0 group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
