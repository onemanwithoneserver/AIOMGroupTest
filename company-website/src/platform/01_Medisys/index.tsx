import MedisysHero from "./01-Hero";
import PatientJourney from "./02-PatientJourney";
import ClinicalWorkflows from "./03-ClinicalWorkflows";
import HospitalEcosystem from "./04-HospitalEcosystem";
import ConnectedExtensions from "./05-ConnectedExtensions";
import IntelligenceGovernance from "./06-IntelligenceGovernance";
import MedisysCertifications from "./07-Certifications";
import MedisysClosing from "./07-ClosingCTA";
import type { PageView } from "../../components/store/useAppStore";
import "./medisys-experience.css";

export {
  MedisysHero,
  PatientJourney,
  ClinicalWorkflows,
  HospitalEcosystem,
  ConnectedExtensions,
  IntelligenceGovernance,
  MedisysCertifications,
  MedisysClosing,
};

interface MedisysPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export function MedisysPage({ onNavigate }: MedisysPageProps) {
  return (
    <>
      <MedisysHero onNavigate={onNavigate} />
      <div className="medisys-experience">
        <PatientJourney onNavigate={onNavigate} />
        <ClinicalWorkflows />
        <HospitalEcosystem onNavigate={onNavigate} />
        <ConnectedExtensions />
        <IntelligenceGovernance />
        <MedisysCertifications />
        <MedisysClosing onNavigate={onNavigate} />
      </div>
    </>
  );
}

export default MedisysPage;
