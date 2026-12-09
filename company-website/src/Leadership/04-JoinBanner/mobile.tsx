import ScrollReveal from "../../components/animations/ScrollReveal";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { leadershipCtaBanner, type JoinBannerProps } from "./data";

export default function JoinBannerMobile({ onNavigate }: JoinBannerProps) {
  return (
    <section
      id="leadership-cta"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <ScrollReveal>
          <div className="overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-6 text-white shadow-xl">
            <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
              {leadershipCtaBanner.eyebrow}
            </div>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold tracking-[-0.02em] text-white">
              {leadershipCtaBanner.title}
            </h2>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("contact");
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-[14px] font-bold text-[#0F172A] shadow-lg"
              >
                <span>{leadershipCtaBanner.primaryLabel}</span>
                <HoverArrow size={15} />
              </a>
              <a
                href="/services"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  onNavigate("services");
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white"
              >
                {leadershipCtaBanner.secondaryLabel}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
