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
  highlights: [
    "No Unnecessary Middlemen",
    "Direct Farm-to-Home Delivery",
    "An AIOM Group Initiative",
  ],
};
