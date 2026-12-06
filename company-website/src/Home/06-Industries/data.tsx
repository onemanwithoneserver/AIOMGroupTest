import {
  industriesServed,
  type IndustryItem,
} from "../../components/data/siteData";

export { industriesServed };

export const industriesHeader = {
  badge: "INDUSTRIES SERVED",
  headlineLead: "Powering",
  headlineAccent: "Every Sector",
  subtitle:
    "Delivering deep domain expertise and purpose-built solutions across the industries that matter most to the global economy.",
};

export const industryStyles: Record<
  IndustryItem["icon"],
  { accentBar: string; backGradient: string }
> = {
  heart: {
    accentBar: "linear-gradient(90deg, #FB7185, #E11D48, #F43F5E)",
    backGradient: "linear-gradient(145deg, #0F766E 0%, #0D9488 55%, #115E59 100%)",
  },
  building: {
    accentBar: "linear-gradient(90deg, #34D399, #059669, #10B981)",
    backGradient: "linear-gradient(145deg, #1D4ED8 0%, #2563EB 55%, #1E40AF 100%)",
  },
  government: {
    accentBar: "linear-gradient(90deg, #22D3EE, #0891B2, #0E7490)",
    backGradient: "linear-gradient(145deg, #0E7490 0%, #0284C7 55%, #155E75 100%)",
  },
  card: {
    accentBar: "linear-gradient(90deg, #60A5FA, #2563EB, #1D4ED8)",
    backGradient: "linear-gradient(145deg, #1E3A8A 0%, #1D4ED8 55%, #0F766E 100%)",
  },
  cart: {
    accentBar: "linear-gradient(90deg, #FBBF24, #D97706, #B45309)",
    backGradient: "linear-gradient(145deg, #047857 0%, #059669 55%, #0F766E 100%)",
  },
  education: {
    accentBar: "linear-gradient(90deg, #2DD4BF, #0F766E, #14B8A6)",
    backGradient: "linear-gradient(145deg, #0B2545 0%, #0F3D5E 55%, #0F766E 100%)",
  },
};
