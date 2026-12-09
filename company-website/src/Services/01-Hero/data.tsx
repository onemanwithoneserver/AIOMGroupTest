import type { PageView } from "../../components/store/useAppStore";

export interface ServicesHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const servicesHeroData = {
  eyebrow: "OUR SERVICES",
  headlineTop: "What we can do",
  headlineAccent: "for you",
  subtitle:
    "Eight specialized engineering disciplines helping enterprises, hospitals, and governments modernize with confidence.",
  primaryCta: "Contact us",
};
