import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { organNestClosingData, type OrganNestClosingProps } from "./data";

export default function OrganNestClosingMobile({
  onNavigate,
}: OrganNestClosingProps) {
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
    <section className="relative bg-white py-9 dark:bg-[var(--bg)]">
      <div className="mx-auto w-full px-5">
        <div className="relative overflow-hidden rounded-lg bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] px-5 py-6 text-white shadow-xl">
          <div className="text-[10.5px] font-bold tracking-[0.14em] text-[#5EEAD4] uppercase">
            {organNestClosingData.eyebrow}
          </div>
          <h2 className="mt-1.5 font-display text-[23px] leading-[1.16] font-extrabold tracking-[-0.025em] text-white">
            {organNestClosingData.title}
          </h2>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href="/contact"
              onClick={handleContactClick}
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-white px-5 font-display text-[13.5px] font-bold text-[#0B2545] shadow-md"
            >
              <span>{organNestClosingData.primaryCta}</span>
              <HoverArrow size={14} />
            </a>
            <a
              href="/#pulseneX"
              onClick={handleExploreProductsClick}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-[13px] font-semibold text-white"
            >
              <span>{organNestClosingData.secondaryCta}</span>
              <TrendingUpIcon sx={{ fontSize: 16 }} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
