import type { PageView } from "../../../components/store/useAppStore";
import type { OrganNestIconKey } from "../shared";

export interface CommunityMissionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface CommunityCard {
  audience: string;
  headline: string;
  desc: string;
  cta: string;
  icon: OrganNestIconKey;
  accent: string;
}

export const communityMissionData = {
  eyebrow: "ONE PLATFORM · TWO COMMUNITIES · ONE PURPOSE",
  titleStart: "Empowering Farmers. ",
  titleAccent: "Connecting Consumers.",
  subtitle:
    "Whether you are a farmer looking to expand your market or a consumer looking for fresh farm produce, OrganNest brings both communities together to strengthen agriculture.",
  cards: [
    {
      audience: "For Farmers",
      headline: "Take your farm online.",
      desc: "Register today and start selling directly to consumers with complete control over your listings, stock, and fair pricing.",
      cta: "Join as a Farmer",
      icon: "farm",
      accent: "#0F766E",
    },
    {
      audience: "For Consumers",
      headline: "Order fresh produce from the source.",
      desc: "Discover farms around you, verify who grows your food, and receive farm-fresh harvests delivered directly to your home.",
      cta: "Start Shopping",
      icon: "basket",
      accent: "#1D4ED8",
    },
  ] as CommunityCard[],
  initiativeTitle: "OrganNest | An AIOM Group Initiative",
  initiativeDesc:
    "Building a digitally connected agricultural ecosystem for a better tomorrow.",
};
