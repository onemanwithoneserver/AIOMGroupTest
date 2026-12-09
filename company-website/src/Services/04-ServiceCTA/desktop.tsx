import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { RotatingCtaTitle } from "../../AboutUs/05-Certifications/RotatingCtaTitle";
import { aboutCtaBanner, type ServiceCTAProps } from "./data";

export default function ServiceCTADesktop({ onNavigate }: ServiceCTAProps) {
  function scrollToCapabilities(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    document
      .getElementById("service-software")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="service-cta"
      className="border-t border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal>
          <div className="overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-9 text-white shadow-xl">
            <div className="flex items-center justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="h-[76px] w-[76px] shrink-0 rounded-[8px] p-1 shadow-[0_12px_28px_-6px_rgba(2,6,23,0.45)]">
                  <img
                    src={assetUrl("/images/about/icon-human-team.png")}
                    alt="AIOM Collaboration & Partnership"
                    width={72}
                    height={72}
                    className="h-full w-full rounded-[4px] object-cover"
                  />
                </div>
                <div className="max-w-[660px]">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    {aboutCtaBanner.eyebrow}
                  </span>
                  <RotatingCtaTitle
                    prefix={aboutCtaBanner.fixedPrefix}
                    suffixes={aboutCtaBanner.rotatingSuffixes}
                    className="mt-2 font-display text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-white"
                  />
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-3">
                <div className="flex items-center gap-3">
                  <motion.a
                    href="/contact"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("contact");
                    }}
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-bold text-[#0F172A] shadow-md transition-colors hover:bg-[#F1F5F9]"
                  >
                    <span>{aboutCtaBanner.primaryLabel}</span>
                    <HoverArrow size={16} />
                  </motion.a>

                  <a
                    href="#service-software"
                    onClick={scrollToCapabilities}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    {aboutCtaBanner.secondaryLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
