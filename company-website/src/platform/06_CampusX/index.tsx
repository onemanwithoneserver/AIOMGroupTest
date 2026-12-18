import type { PageView } from "../../components/store/useAppStore";
import CampusXHeroSection from "./01-Hero";
import StudentLifecycleSection from "./02-StudentLifecycle";
import InstitutionalOpsSection from "./03-InstitutionalOps";
import WhyCampusXSection from "./04-WhyCampusX";
import CampusXClosingSection from "./05-ClosingCTA";

interface CampusXPageProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function CampusXPage({ onNavigate }: CampusXPageProps) {
  return (
    <div className="platform-page">
      <CampusXHeroSection onNavigate={onNavigate} />
      <StudentLifecycleSection onNavigate={onNavigate} />
      <InstitutionalOpsSection />
      <WhyCampusXSection />
      <CampusXClosingSection onNavigate={onNavigate} />
    </div>
  );
}
