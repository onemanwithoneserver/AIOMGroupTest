import { assetUrl, contactChannels, enterpriseProducts } from "../data/siteData";
import type { PageView } from "../store/useAppStore";

interface FooterLinkItem {
  label: string;
  href: string;
  page?: PageView;
  hash?: string;
}

const NAVIGATION_LINKS: FooterLinkItem[] = [
  { label: "Home", href: "#home", page: "home", hash: "#home" },
  { label: "Services", href: "/services", page: "services" },
  { label: "Platforms", href: "#products", page: "home", hash: "#products" },
  { label: "About Us", href: "/about", page: "about" },
  { label: "Leadership", href: "/leadership", page: "leadership" },
  { label: "Contact", href: "/contact", page: "contact" },
];

const PLATFORM_LINKS: FooterLinkItem[] = [
  { label: "PulseNeX & MEDISYS", href: "/platform/medisys", page: "medisys" },
  ...enterpriseProducts.map((product) => {
    const lowerName = product.name.toLowerCase();
    if (lowerName === "clinicpro") {
      return {
        label: product.name,
        href: "/platform/clinicpro",
        page: "clinicpro" as PageView,
      };
    }
    if (lowerName === "nexdrift") {
      return {
        label: product.name,
        href: "/platform/nexdrift",
        page: "nexdrift" as PageView,
      };
    }
    if (lowerName === "organnest" || lowerName === "organest") {
      return {
        label: product.name,
        href: "/platform/organnest",
        page: "organnest" as PageView,
      };
    }
    if (lowerName === "biogate") {
      return {
        label: product.name,
        href: "/platform/biogate",
        page: "biogate" as PageView,
      };
    }
    if (lowerName === "campus-x" || lowerName === "campusx") {
      return {
        label: product.name,
        href: "/platform/campus-x",
        page: "campusx" as PageView,
      };
    }
    if (lowerName === "emplos" || lowerName === "emplos™") {
      return {
        label: product.name,
        href: "/platform/emplos",
        page: "emplos" as PageView,
      };
    }
    return {
      label: product.name,
      href: "#products",
      page: "home" as PageView,
      hash: "#products",
    };
  }),
];

const CONTACT_LINKS: FooterLinkItem[] = [
  { label: "Contact Support", href: "/contact", page: "contact" },
  { label: "Global Presence", href: "/contact#locations-map", page: "contact", hash: "#locations-map" },
  { label: "Our Leadership", href: "/leadership#our-leadership", page: "leadership", hash: "#our-leadership" },
  { label: "Our Team", href: "/leadership#our-team", page: "leadership", hash: "#our-team" },
  { label: "Certifications", href: "/about#certifications", page: "about", hash: "#certifications" },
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
      className="site-footer relative z-10 overflow-hidden border-t border-white/12 bg-[linear-gradient(160deg,#060F22_0%,#08172E_55%,#071F28_100%)] pt-20 pb-6 text-[#f8fafc]"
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
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-left sm:gap-8 lg:grid-cols-[2.5fr_1fr_1.2fr_1.2fr]">
          <div className="col-span-2 sm:col-span-1">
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
              <span className="inline-flex items-center gap-[1.5px] font-display text-[1.65rem] font-bold leading-none tracking-[-0.02em]">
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

            <div className="max-w-[340px] text-[0.95rem] leading-[1.7] text-[#94a3b8]">
              Artificial Intelligence Operating Models Sdn Bhd - Engineering
              highly secure, intelligent technology solutions for the modern
              enterprise and beyond.
            </div>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-bold uppercase tracking-[0.1em] text-[#f8fafc]">
              Navigation
            </div>
            <ul className="space-y-3">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-bold uppercase tracking-[0.1em] text-[#f8fafc]">
              Platforms
            </div>
            <ul className="space-y-3">
              {PLATFORM_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-5 text-[0.85rem] font-bold uppercase tracking-[0.1em] text-[#f8fafc]">
              Contact
            </div>
            <ul className="space-y-3">
              {CONTACT_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleFooterLinkClick(e, item)}
                    className="inline-block text-[0.95rem] text-[#94a3b8] underline-offset-4 transition-all duration-200 hover:translate-x-1.5 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col flex-wrap items-start justify-between gap-4 border-t border-white/10 pt-6 text-left sm:flex-row sm:items-center">
          <div className="text-[0.85rem] font-medium text-[#94a3b8]">
            © 2026 Artificial Intelligence Operating Models Sdn Bhd. All rights
            reserved. Registered in Malaysia.
          </div>

          <div className="flex flex-wrap items-center justify-start gap-5 sm:justify-center">
            <a
              href={`mailto:${contactChannels.email}`}
              className="whitespace-nowrap text-[0.85rem] font-semibold text-[#94a3b8] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {contactChannels.email}
            </a>
            <span className="text-[0.85rem] text-[#64748B]">
              {contactChannels.headquarters}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
