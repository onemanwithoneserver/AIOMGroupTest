import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import { RotatingCtaTitle } from "../../AboutUs/05-Certifications/RotatingCtaTitle";
import { aboutCtaBanner, type ServiceCTAProps } from "./data";

export default function ServiceCTATablet({ onNavigate }: ServiceCTAProps) {
  function scrollToCapabilities(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    document
      .getElementById("service-software")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="service-cta"
      className="border-t border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1040px] px-7">
        <ScrollReveal>
          <div className="rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-7 text-white">
            <div className="flex items-start gap-4">
              <div className="h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[8px] border border-white/25 bg-white p-1 shadow-md">
                <img
                  src={assetUrl("/images/about/icon-human-team.png")}
                  alt="AIOM Collaboration & Partnership"
                  width={60}
                  height={60}
                  className="h-full w-full rounded-[4px] object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {aboutCtaBanner.eyebrow}
                </span>
                <RotatingCtaTitle
                  prefix={aboutCtaBanner.fixedPrefix}
                  suffixes={aboutCtaBanner.rotatingSuffixes}
                  className="mt-1.5 font-display text-[23px] font-bold leading-[1.25] text-white"
                />
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate("contact");
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-[14px] font-bold text-[#0F172A]"
                  >
                    {aboutCtaBanner.primaryLabel}
                  </a>
                  <a
                    href="#service-software"
                    onClick={scrollToCapabilities}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white"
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
