import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { clinicProClosingData, type ClinicProClosingProps } from "./data";

export default function ClinicProClosingMobile({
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
    <section className="relative bg-white py-8 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full px-5">
        <div className="rounded-lg bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-5 text-white shadow-xl">
          <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5EEAD4]">
            {clinicProClosingData.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-[23px] font-extrabold leading-[1.15] text-white">
            {clinicProClosingData.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href="/contact"
              onClick={handleContactClick}
              className="group inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 font-display text-[13.5px] font-bold whitespace-nowrap text-[#0B2545]"
            >
              <span>{clinicProClosingData.primaryCta}</span>
              <HoverArrow size={15} />
            </a>
            <a
              href="/#pulseneX"
              onClick={handleExploreProductsClick}
              className="group inline-flex min-h-[42px] items-center justify-center gap-0 rounded-full border border-white/25 bg-white/10 px-4 text-[13px] font-semibold whitespace-nowrap text-white transition-all duration-200 hover:gap-1.5 hover:bg-white/20"
            >
              <span>{clinicProClosingData.secondaryCta}</span>
              <span className="inline-flex max-w-0 items-center overflow-hidden opacity-0 transition-all duration-200 group-hover:max-w-[18px] group-hover:opacity-100">
                <TrendingUpIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
