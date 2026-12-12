import type { PageView } from "../../components/store/useAppStore";
import OrganNestHeroSection from "./01-Hero";
import EcosystemSection from "./02-Ecosystem";
import HowOrganNestSection from "./03-HowItWorks";
import WhyOrganNestSection from "./04-WhyOrganNest";
import CommunityMissionSection from "./05-CommunityMission";
import OrganNestClosingSection from "./06-ClosingCTA";

interface OrganNestPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function OrganNestPage({ onNavigate }: OrganNestPageProps) {
  return (
    <main id="main-content" className="relative bg-white dark:bg-[var(--bg)]">
      <OrganNestHeroSection onNavigate={onNavigate} />
      <EcosystemSection />
      <HowOrganNestSection />
      <WhyOrganNestSection />
      <CommunityMissionSection onNavigate={onNavigate} />
      <OrganNestClosingSection onNavigate={onNavigate} />
    </main>
  );
}
