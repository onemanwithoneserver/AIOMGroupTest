import { aboutData } from "../../components/data/siteData";
import type { PageView } from "../../components/store/useAppStore";

export interface AboutSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface HomeAboutHighlight {
  id: string;
  title: string;
  detail: string;
  iconImg: string;
  page: PageView;
  hash: string;
}

export interface HomeAboutSecondaryLink {
  label: string;
  page: PageView;
  hash: string;
}

export const homeAboutOverview = {
  badge: aboutData.badge,
  headlineLead: aboutData.headlineLead,
  headlineAccent: aboutData.headlineAccent,
  summary: aboutData.summary,
  visionQuote: aboutData.visionQuote,
  ctaLabel: aboutData.ctaLabel,
  secondaryLinks: [
    { label: "Impact & Scale", page: "about", hash: "#impact-stats" },
    { label: "Leadership", page: "leadership", hash: "#our-leadership" },
    { label: "Certifications", page: "about", hash: "#certifications" },
    { label: "Global Hubs", page: "contact", hash: "#locations-map" },
  ] as HomeAboutSecondaryLink[],
};

export const homeAboutHighlights: HomeAboutHighlight[] = [
  {
    id: "ecosystem",
    title: "People-First Healthcare",
    detail: "PulseNeX, MEDISYS & EasyDoc built around clinicians and patients",
    iconImg: "/images/about/icon-human-care.png",
    page: "about",
    hash: "#story-mission",
  },
  {
    id: "presence",
    title: "Global Engineering Teams",
    detail: "40+ clients served across Malaysia, India, Sri Lanka & UAE",
    iconImg: "/images/about/icon-human-team.png",
    page: "about",
    hash: "#impact-stats",
  },
  {
    id: "trust",
    title: "Trusted Governance",
    detail: "ISO 27001, SOC 2, HIPAA & HL7/FHIR-ready delivery",
    iconImg: "/images/about/icon-human-trust.png",
    page: "about",
    hash: "#certifications",
  },
];
