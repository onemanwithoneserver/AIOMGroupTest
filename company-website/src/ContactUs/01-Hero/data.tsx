import type { PageView } from "../../components/store/useAppStore";

export interface ContactHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const contactHeroData = {
  badge: "CONTACT AIOM GROUP",
  headlineLead: "Talk to Our",
  headlineAccent: "Engineering Team",
  subtitle:
    "Tell us what you need. We connect you directly with our architects and delivery leads in Kuala Lumpur, Hyderabad, and Kandy.",
  slaNote: "We reply within one business day.",
  primaryCta: "Send a Message",
  secondaryCta: "Explore Global Offices",
  image: "/images/hero/contact-hero-visual.jpg",
  imageAlt:
    "Translucent 3D globe connecting AIOM regional hubs across Malaysia, India, and Sri Lanka",
  directLines: [
    { label: "Email", value: "info@aiomgroup.com", href: "mailto:info@aiomgroup.com" },
    { label: "Malaysia HQ", value: "+60 11 2662 5411", href: "tel:+601126625411" },
    { label: "India Hub", value: "+91 94947 97477", href: "tel:+919494797477" },
  ],
};
