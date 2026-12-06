export interface VisionMottoItem {
  id: string;
  tag: string;
  quote: string;
  description: string;
  accent: string;
}

export interface MissionPillarItem {
  id: string;
  title: string;
  desc: string;
  iconImg: string;
  accent: string;
}

export const storyMissionHeader = {
  badge: "OUR VISION & MISSION",
  headlineLead: "Technology Built",
  headlineAccent: "Around People",
  subtitle:
    "Rooted in engineering rigor and healthcare empathy, AIOM aligns enterprise strategy with human-friendly software, cloud, and AI delivery.",
  careImage: "/images/about/about-care-human.jpg",
  careImageAlt:
    "Physician and healthcare specialist collaborating over a tablet in a modern hospital",
  careCaptionTitle: "Human at the Center of Every Care Moment",
  careCaptionDesc:
    "PulseNeX and our enterprise platforms are designed to reduce friction for clinicians, teams, and end users.",
};

export const visionMottos: VisionMottoItem[] = [
  {
    id: "innovator",
    tag: "OUR VISION",
    quote: "To Be the Innovator in the World of IT Enablers",
    description:
      "Setting clear, dependable standards in enterprise software architecture, connected healthcare platforms, and applied artificial intelligence.",
    accent: "#1D4ED8",
  },
  {
    id: "borderless",
    tag: "OUR GLOBAL ETHOS",
    quote: "Paperless Office in a Borderless World",
    description:
      "Uniting hospitals, enterprises, and teams across geographies through interoperable, cloud-ready digital ecosystems.",
    accent: "#0D9488",
  },
];

export const missionPillars: MissionPillarItem[] = [
  {
    id: "mission",
    title: "Stronger Governance & Speed",
    desc: "Automate critical workloads to accelerate time-to-market without compromising security or affordability.",
    iconImg: "/images/about/icon-human-trust.jpg",
    accent: "#047857",
  },
  {
    id: "care",
    title: "Connected Healthcare Impact",
    desc: "Empower hospitals, clinics, and insurers with PulseNeX, MEDISYS, EasyDoc, and LATA Connect.",
    iconImg: "/images/about/icon-human-care.jpg",
    accent: "#1D4ED8",
  },
  {
    id: "teams",
    title: "Full-Lifecycle Accountability",
    desc: "Dedicated CoE teams supporting architecture, cloud migration, AI modeling, and long-term optimization.",
    iconImg: "/images/about/icon-human-team.jpg",
    accent: "#0F766E",
  },
];
