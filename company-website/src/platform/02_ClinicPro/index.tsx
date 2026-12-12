import ClinicProHero from "./01-Hero";
import ClinicTypes from "./02-ClinicTypes";
import CoreCapabilities from "./03-CoreCapabilities";
import AiDifferentiator from "./04-AiDifferentiator";
import MultiBranchArchitecture from "./05-MultiBranchArchitecture";
import ImplementationAdvantage from "./06-ImplementationAdvantage";
import ClinicProClosing from "./07-ClosingCTA";
import type { PageView } from "../../components/store/useAppStore";

export {
  ClinicProHero,
  ClinicTypes,
  CoreCapabilities,
  AiDifferentiator,
  MultiBranchArchitecture,
  ImplementationAdvantage,
  ClinicProClosing,
};

interface ClinicProPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function ClinicProPage({ onNavigate }: ClinicProPageProps) {
  return (
    <>
      <ClinicProHero onNavigate={onNavigate} />
      <ClinicTypes onNavigate={onNavigate} />
      <CoreCapabilities />
      <AiDifferentiator />
      <MultiBranchArchitecture />
      <ImplementationAdvantage />
      <ClinicProClosing onNavigate={onNavigate} />
    </>
  );
}

export default ClinicProPage;
