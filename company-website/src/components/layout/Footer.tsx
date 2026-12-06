import { assetUrl } from "../data/siteData";
import type { PageView } from "../store/useAppStore";

interface FooterLinkItem {
  label: string;
  href: string;
  page?: PageView;
  hash?: string;
}

const COMPANY_LINKS: FooterLinkItem[] = [
  { label: "About Us", href: "/about", page: "about" },
  { label: "Our Leadership", href: "/about#leadership", page: "about", hash: "#leadership" },
  { label: "Certifications", href: "/about#certifications", page: "about", hash: "#certifications" },
  { label: "Global Presence", href: "/contact#locations-map", page: "contact", hash: "#locations-map" },
  { label: "Contact Support", href: "/contact", page: "contact" },
];

const SERVICE_LINKS: FooterLinkItem[] = [
  { label: "Software Engineering", href: "#services", page: "home", hash: "#services" },
  { label: "AI & Machine Learning", href: "#services", page: "home", hash: "#services" },
  { label: "Cloud Infrastructure", href: "#services", page: "home", hash: "#services" },
  { label: "Mobile Applications", href: "#services", page: "home", hash: "#services" },
  { label: "Digital Consulting", href: "#services", page: "home", hash: "#services" },
];

const PULSENEX_LINKS: FooterLinkItem[] = [
  { label: "Hospital Management (HMS)", href: "#products", page: "home", hash: "#products" },
  { label: "Secure EHR / EMR", href: "#products", page: "home", hash: "#products" },
  { label: "Telemedicine Gateway", href: "#products", page: "home", hash: "#products" },
  { label: "Predictive AI Analytics", href: "#products", page: "home", hash: "#products" },
  { label: "Patient Portal App", href: "#products", page: "home", hash: "#products" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy.html" },
  { label: "Terms of Service", href: "/terms-of-service.html" },
  { label: "Cookie Policy", href: "/cookie-policy.html" },
];

interface FooterProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  function handleFooterLinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    item: FooterLinkItem
  ) {
    if (!onNavigate || !item.page) return;
    e.preventDefault();
    onNavigate(item.page, item.hash);
  }
  return (
    <footer
      role="contentinfo"
      className="site-footer relative overflow-hidden border-t border-white/12 bg-[linear-gradient(160deg,#060F22_0%,#08172E_55%,#071F28_100%)] pt-20 pb-6 text-[#f8fafc]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
        style={{
          background:
            "linear-gradient(90deg, transparent, #38BDF8, #2DD4BF, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#1D4ED8]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#0D9488]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[2.5fr_1fr_1.2fr_1.2fr]">
          <div>
            <a
              href="#home"
              aria-label="AIOM Home"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("home");
              }}
              className="mb-4 -ml-[5px] inline-flex items-center gap-2.5"
            >
              <img
                src={assetUrl("/Logo.png")}
                alt="AIOM Logo"
                className="brand-logo h-9 w-9 object-contain"
              />
              <span className="inline-flex items-center gap-[1.5px] font-display text-[1.65rem] font-black leading-none tracking-[-0.02em]">
                <span className="text-[#c4b5fd]">A</span>
                <span className="text-[#93c5fd]">I</span>
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #67e8f9 0%, #67e8f9 45%, transparent 45%, transparent 54%, #93c5fd 54%, #93c5fd 100%)",
                  }}
                >
                  O
                </span>
                <span className="text-[#6ee7b7]">M</span>
              </span>
            </a>

            <div className="mx-auto mb-6 max-w-[320px] text-[0.95rem] leading-[1.7] text-[#94a3b8] sm:mx-0">
              Artificial Intelligence Operating Models Sdn Bhd - Engineering
              highly secure, intelligent technology solutions for the modern
              enterprise and beyond.
            </div>

            <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#0a66c2] shadow-[0_4px_12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-[0_8px_24px_rgba(10,102,194,0.5)]"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="X (Twitter)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-white/45 hover:bg-black hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#1877f2] shadow-[0_4px_12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#1877f2] hover:bg-[#1877f2] hover:text-white hover:shadow-[0_8px_24px_rgba(24,119,242,0.5)]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#e1306c] shadow-[0_4px_12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-transparent hover:bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] hover:text-white hover:shadow-[0_8px_24px_rgba(225,48,108,0.5)]"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-[#ff0000] shadow-[0_4px_12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#ff0000] hover:bg-[#ff0000] hover:text-white hover:shadow-[0_8px_24px_rgba(255,0,0,0.5)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-extrabold uppercase tracking-[0.1em] text-[#f8fafc]">
              Company
            </div>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline decoration-dotted underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-extrabold uppercase tracking-[0.1em] text-[#f8fafc]">
              Services
            </div>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline decoration-dotted underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-extrabold uppercase tracking-[0.1em] text-[#f8fafc]">
              PulseNeX
            </div>
            <ul className="space-y-3">
              {PULSENEX_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline decoration-dotted underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <div className="text-[0.85rem] font-medium text-[#94a3b8]">
            © 2026 Artificial Intelligence Operating Models Sdn Bhd. All rights
            reserved. Registered in Malaysia.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {LEGAL_LINKS.map((legal) => (
              <a
                key={legal.label}
                href={legal.href}
                className="whitespace-nowrap text-[0.85rem] font-semibold text-[#94a3b8] underline underline-offset-4 transition-colors hover:text-white"
              >
                {legal.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
