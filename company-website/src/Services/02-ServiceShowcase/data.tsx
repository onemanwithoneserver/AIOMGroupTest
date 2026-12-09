import type { PageView } from "../../components/store/useAppStore";

export interface ServiceShowcaseProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}
