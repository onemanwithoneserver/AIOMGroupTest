import type { PageView } from "../../components/store/useAppStore";
import EmplOSHeroSection from "./01-Hero";
import WorkforceSuiteSection from "./02-WorkforceSuite";
import AiAndGlobalOpsSection from "./03-AiAndGlobalOps";
import EnterpriseArchitectureSection from "./04-EnterpriseArchitecture";
import EmplOSClosingSection from "./05-ClosingCTA";

interface EmplOSPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function EmplOSPage({ onNavigate }: EmplOSPageProps) {
  return (
    <div className="platform-page">
      <EmplOSHeroSection onNavigate={onNavigate} />
      <WorkforceSuiteSection onNavigate={onNavigate} />
      <AiAndGlobalOpsSection />
      <EnterpriseArchitectureSection />
      <EmplOSClosingSection onNavigate={onNavigate} />
    </div>
  );
}
