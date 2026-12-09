import type { PageView } from "../../components/store/useAppStore";

export interface AboutHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const aboutHeroData = {
  badge: "ABOUT AIOM GROUP",
  headlineLead: "People-First Technology,",
  headlineAccent: "Engineered for Scale",
  introPrimary:
    "Artificial Intelligence Operating Models Sdn Bhd (AIOM) unites enterprise software engineering, sovereign cloud architecture, and connected healthcare ecosystems built around the people who use them every day.",
  introSecondary:
    "From hospitals and government agencies to global enterprises, our teams in Malaysia, India, and Sri Lanka partner closely with clients to deliver measurable, lasting impact.",
  image: "/images/hero/about-hero-visual.jpg",
  imageAlt:
    "AIOM engineers and healthcare specialists collaborating in our sunlit Kuala Lumpur innovation hub",
  primaryCta: "Partner With AIOM",
  secondaryCta: "Meet Our Leadership",
  hubs: [
    { city: "Kuala Lumpur", role: "Global Headquarters" },
    { city: "Hyderabad", role: "Engineering Hub" },
    { city: "Kandy", role: "Regional Office" },
  ],
};
