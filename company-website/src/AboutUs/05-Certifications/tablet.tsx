import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl } from "../../components/data/siteData";
import { Icon3D } from "../../components/ui/Icon3D";
import { RotatingCtaTitle } from "./RotatingCtaTitle";
import {
  aboutCtaBanner,
  certificationsHeader,
  certificationsList,
  type CertificationsProps,
} from "./data";

export default function CertificationsTablet({
  onNavigate,
}: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[#F7FAFE] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <VerifiedUserOutlinedIcon
              sx={{ fontSize: 16, color: "#0D9488" }}
              aria-hidden="true"
            />
            <span>{certificationsHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {certificationsHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {certificationsHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
            {certificationsHeader.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {certificationsHeader.summaryPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex min-h-[32px] items-center rounded-full border border-[#CBD5E1]/80 bg-[#F7FAFE] px-3.5 text-[12px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-7 grid grid-cols-2 gap-5">
          {certificationsList.map((cert) => (
            <article
              key={cert.id}
              className="liquid-glass flex flex-col rounded-[8px] p-6"
              style={{
                borderWidth: "1px",
                borderStyle: "solid",
                borderTopWidth: "2px",
                borderTopColor: cert.accent,
                borderRightColor: `${cert.accent}55`,
                borderBottomColor: `${cert.accent}55`,
                borderLeftColor: `${cert.accent}55`,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <Icon3D name={cert.icon} size={40} bgGradient={cert.accent} />
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em]"
                  style={{
                    backgroundColor: `${cert.accent}14`,
                    color: cert.accent,
                  }}
                >
                  {cert.code}
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {cert.category}
                </span>
                <span className="rounded-full border border-[#CBD5E1]/70 bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-[#5EEAD4]">
                  {cert.status}
                </span>
              </div>
              <h3 className="mt-1 font-display text-[17.5px] font-bold text-[#0F172A] dark:text-white">
                {cert.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.62] text-[#334155] dark:text-slate-200">
                {cert.desc}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#CBD5E1]/75 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-7 text-white">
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
                  href="#services"
                  onClick={(e) => {
                    if (!onNavigate) return;
                    e.preventDefault();
                    onNavigate("home", "#services");
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 bg-white/10 px-5 text-[14px] font-semibold text-white"
                >
                  {aboutCtaBanner.secondaryLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
