import type { PageView } from "../../../components/store/useAppStore";

export interface OrganNestSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const organNestHeroData = {
  eyebrow: "A Farmers-to-Consumers Digital Marketplace",
  headlineTop: "From Our Farms",
  headlineAccent: "to Your Homes.",
  subtitle:
    "OrganNest connects farmers directly with consumers through a simple digital marketplace—showcase fresh produce, manage orders, and deliver directly with no unnecessary middlemen.",
  primaryCta: "Explore Fresh Produce",
  secondaryCta: "Register as a Farmer",
  standards: [
    { title: "Zero Middlemen", detail: "Direct farm-to-consumer link" },
    { title: "Farmer-Set Prices", detail: "100% transparent margins" },
    { title: "AIOM Initiative", detail: "Connected agri-commerce" },
  ],
};
