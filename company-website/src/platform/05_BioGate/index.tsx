import type { PageView } from "../../components/store/useAppStore";
import BioGateHeroSection from "./01-Hero";
import CoreCapabilitiesSection from "./02-CoreCapabilities";
import CommandModulesSection from "./03-CommandModules";
import ConnectedEcosystemSection from "./04-ConnectedEcosystem";
import BioGateClosingSection from "./05-ClosingCTA";

interface BioGatePageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function BioGatePage({ onNavigate }: BioGatePageProps) {
  return (
    <main id="main-content" className="relative bg-white dark:bg-[var(--bg)]">
      <BioGateHeroSection onNavigate={onNavigate} />
      <CoreCapabilitiesSection />
      <CommandModulesSection />
      <ConnectedEcosystemSection />
      <BioGateClosingSection onNavigate={onNavigate} />
    </main>
  );
}
