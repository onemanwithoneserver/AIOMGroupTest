import { RotatingCtaTitle } from "../../AboutUs/05-Certifications/RotatingCtaTitle";
import { aboutCtaBanner, type ServiceCTAProps } from "./data";

export default function ServiceCTAMobile({ onNavigate }: ServiceCTAProps) {
  function scrollToCapabilities(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    document
      .getElementById("service-software")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="service-cta"
      className="border-t border-[#E1E9F5] bg-[#F7FAFE] py-10 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-6 text-white">
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#5EEAD4]">
            {aboutCtaBanner.eyebrow}
          </span>
          <RotatingCtaTitle
            prefix={aboutCtaBanner.fixedPrefix}
            suffixes={aboutCtaBanner.rotatingSuffixes}
            className="mt-1.5 font-display text-[21px] font-bold leading-[1.25] text-white"
          />
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-white px-5 text-[14px] font-bold text-[#0F172A]"
            >
              {aboutCtaBanner.primaryLabel}
            </a>
            <a
              href="#service-software"
              onClick={scrollToCapabilities}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white"
            >
              {aboutCtaBanner.secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
