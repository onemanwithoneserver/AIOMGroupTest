import type { PageView } from "../../components/store/useAppStore";

export interface AboutHeroProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const aboutHeroData = {
  badge: "ABOUT AIOM GROUP",
  headlineLead: "People-First Technology,",
  headlineAccent: "Engineered for Scale",
  introPrimary:
    "Artificial Intelligence Operating Models Sdn Bhd (AIOM) brings together enterprise software engineering, sovereign cloud architecture, and connected healthcare ecosystems—built around the people who use them every day.",
  introSecondary:
    "From hospitals and government agencies to Fortune 500 enterprises, our teams in Malaysia, India, and Sri Lanka partner closely with clients to deliver measurable, lasting impact.",
  image: "/images/about/about-hero-team.png",
  imageAlt:
    "AIOM engineers and healthcare specialists collaborating together in a sunlit modern office",
  motto: "Paperless Office in a Borderless World",
  primaryCta: "Partner With AIOM",
  secondaryCta: "Meet Our Leadership",
};

export const aboutHeroJumpLinks: {
  label: string;
  href: string;
  page?: PageView;
}[] = [
  { label: "Impact", href: "#impact-stats" },
  { label: "Vision & Mission", href: "#story-mission" },
  { label: "Core Values", href: "#values-advantage" },
  { label: "Leadership", href: "/leadership", page: "leadership" },
  { label: "Certifications", href: "#certifications" },
];
