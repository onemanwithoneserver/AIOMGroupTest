import type { PageView } from "../../components/store/useAppStore";

export interface ContactHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const contactHeroData = {
  badge: "CONTACT AIOM GROUP",
  headlineLead: "Let's Build",
  headlineAccent: "Something Great Together",
  subtitle:
    "Connect with our Kuala Lumpur headquarters, Hyderabad engineering hub, or regional teams to schedule a PulseNeX demo, explore AI & cloud modernization, or discuss dedicated CoE engagements.",
  primaryCta: "Send a Message",
  secondaryCta: "Explore Global Offices",
  image: "/images/about/contact-hero-office.jpg",
  imageAlt: "AIOM solutions architects and engineering leads collaborating",
  slaBadge: "We reply within one business day.",
  slaDetail: "Direct solutions architect follow-up · NDA-ready consultations",
  trustIcon: "/images/about/icon-human-trust.png",
  jumpLinks: [
    { label: "Offices & Detailed Map", href: "#locations-map" },
    { label: "Send a Message", href: "#contact-form" },
  ],
};
