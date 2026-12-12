import type { PageView } from "../../components/store/useAppStore";
import NexDriftHeroSection from "./01-Hero";
import HowItWorksSection from "./02-HowItWorks";
import EstateModulesSection from "./03-EstateModules";
import GoldenStateInsightsSection from "./04-GoldenStateInsights";
import SecurityAutomationSection from "./05-SecurityAutomation";
import TrustAdoptionSection from "./06-TrustAdoption";
import NexDriftClosingSection from "./07-ClosingCTA";

interface NexDriftPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function NexDriftPage({ onNavigate }: NexDriftPageProps) {
  return (
    <main id="main-content" className="relative bg-white dark:bg-[var(--bg)]">
      <NexDriftHeroSection onNavigate={onNavigate} />
      <HowItWorksSection />
      <EstateModulesSection />
      <GoldenStateInsightsSection />
      <SecurityAutomationSection />
      <TrustAdoptionSection />
      <NexDriftClosingSection onNavigate={onNavigate} />
    </main>
  );
}
