import type { PageView } from "../../components/store/useAppStore";
import { aboutCtaBanner } from "../../AboutUs/05-Certifications/data";

export interface ServiceCTAProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export { aboutCtaBanner };
