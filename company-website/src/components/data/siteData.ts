export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface RobotMascot {
  id: string;
  name: string;
  domain: string;
  tag: string;
  tagline: string;
  image: string;
  accent: string;
  ink: string;
  glow: string;
}

export interface ClientLogo {
  name: string;
  file: string;
  darkBg?: boolean;
}

export interface ServiceCard {
  id: string;
  title: string;
  subtitle: string;
  robotImg: string;
  accent: string;
  summary: string;
  tags: string[];
}

export interface StatItem {
  number: string;
  label: string;
  desc: string;
}

export interface EnterpriseProduct {
  name: string;
  tagline: string;
  logo?: string;
  logoOnDark?: boolean;
  domainBadge?: string;
  accent: string;
  summary: string;
  highlights: string[];
}

export interface RDLabItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  icon: "agent" | "ehr" | "shield" | "network" | "spark";
  serviceId: "ai" | "software" | "cybersecurity" | "data";
}

export function assetUrl(path: string): string {
  let base = import.meta.env.BASE_URL || "/";

  if (
    typeof window !== "undefined" &&
    window.location.hostname === "onemanwithoneserver.github.io" &&
    window.location.pathname.startsWith("/AIOMGroupTest/")
  ) {
    base = "/AIOMGroupTest/";
  }

  const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

export const navItems: NavItem[] = [
  { id: "services", label: "Services", href: "/services" },
  { id: "products", label: "Platforms", href: "#products" },
  { id: "rd", label: "R&D Labs", href: "#rd-labs" },
  { id: "about", label: "About Us", href: "/about" },
  { id: "leadership", label: "Leadership", href: "/leadership" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const rdLabsItems: RDLabItem[] = [
  {
    id: "quantum-computing",
    title: "Quantum Computing & Algorithms",
    badge: "Quantum",
    desc: "Quantum-inspired optimization, post-quantum cryptography, and hybrid classical-quantum simulation.",
    icon: "spark",
    serviceId: "data",
  },
];

export const heroData = {
  headlineTop: "Engineering",
  headlineAccent: "Intelligent AI & Healthcare",
  headlineEnd: "at Global Scale",
  description:
    "AIOM crafts bespoke AI systems, sovereign cloud infrastructure, and connected healthcare ecosystems for forward-thinking enterprises, hospitals, and governments.",
  metrics: [
    { value: "40+", label: "Enterprise Clients" },
    { value: "30+", label: "Major Projects" },
    { value: "4", label: "Global Hubs" },
  ],
};

export const robotSquad: RobotMascot[] = [
  {
    id: "healthcare",
    name: "AIOM Health",
    domain: "Healthcare AI",
    tag: "HEALTHCARE AI",
    tagline: "Clinical AI and connected hospital ecosystems",
    image: "/images/robot/robot-01-healthcare.webp",
    accent: "#22C58B",
    ink: "#047857",
    glow: "rgba(34, 197, 139, 0.22)",
  },
  {
    id: "it",
    name: "AIOM Engineering",
    domain: "IT & Software",
    tag: "IT & SOFTWARE",
    tagline: "Full-cycle enterprise software, SAP & API ecosystems",
    image: "/images/robot/robot-02-it.webp",
    accent: "#3B82F6",
    ink: "#1D4ED8",
    glow: "rgba(59, 130, 246, 0.22)",
  },
  {
    id: "cloud",
    name: "AIOM Cloud",
    domain: "Sovereign Cloud",
    tag: "SOVEREIGN CLOUD",
    tagline: "Sovereign cloud infrastructure for enterprises and governments",
    image: "/images/robot/robot-03.webp",
    accent: "#06B6D4",
    ink: "#0E7490",
    glow: "rgba(6, 182, 212, 0.22)",
  },
  {
    id: "ai",
    name: "AIOM Intelligence",
    domain: "AI & Automation",
    tag: "AI & AUTOMATION",
    tagline: "Custom neural models, NLP assistants & decision automation",
    image: "/images/robot/robot-04-ai.webp",
    accent: "#14B8A6",
    ink: "#0F766E",
    glow: "rgba(20, 184, 166, 0.22)",
  },
  {
    id: "biosecurity",
    name: "AIOM BioGate",
    domain: "Biosecurity & CoE",
    tag: "BIOSECURITY & COE",
    tagline: "Contactless biosecurity, smart campuses & zero-trust governance",
    image: "/images/robot/robot-05.webp",
    accent: "#84CC16",
    ink: "#4D7C0F",
    glow: "rgba(132, 204, 22, 0.22)",
  },
];

export const clientLogos: ClientLogo[] = [
  { name: "AFFIN Bank", file: "affin.png" },
  { name: "Malaysia Aviation Group", file: "mag.png" },
  { name: "Happiest Minds", file: "happiest-minds.png" },
  { name: "PEGA", file: "pega.png" },
  { name: "IHX", file: "ihx.png" },
  { name: "Government of Andhra Pradesh", file: "ap-govt.png" },
  { name: "KINESSO", file: "kinesso.png" },
  { name: "Abhaya Multi Speciality Hospitals", file: "abhaya.png" },
  { name: "Swasthik Multispeciality Hospital", file: "swasthik.png" },
  { name: "MEDIDENT", file: "medident.png" },
  { name: "Avance Consulting", file: "avance.png" },
  { name: "NEXWAVE", file: "nexwave.png" },
  { name: "VOLIO", file: "volio.png" },
  { name: "UTS Global", file: "uts-global.png" },
  { name: "Yardstack", file: "yardstack.png" },
  { name: "Koperasi Suria", file: "suria.png" },
  { name: "Mantoor Infrastructure", file: "mantoor.png" },
  { name: "MCC Est. 1958", file: "mcc.png" },
];

export const serviceCards: ServiceCard[] = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    subtitle: "Azure  •  AWS  •  GCP  •  Firebase",
    robotImg: "/images/robot/robot-03.webp",
    accent: "#06b6d4",
    summary:
      "Multi-region cloud architecture, Kubernetes orchestration, Azure SQL & CosmosDB, automated CI/CD, and enterprise disaster recovery.",
    tags: ["Microsoft Azure", "Kubernetes", "Azure DevOps", "Zero-Trust"],
  },
  {
    id: "ai",
    title: "AI Models & Automation",
    subtitle: "Computer Vision  •  NLP  •  Predictive BI",
    robotImg: "/images/robot/robot-04-ai.webp",
    accent: "#14b8a6",
    summary:
      "Custom machine learning pipelines, clinical & enterprise NLP assistants, computer vision diagnostics, and autonomous workflow intelligence.",
    tags: ["AI / ML", "NLP Assistants", "Computer Vision", "Decision AI"],
  },
  {
    id: "software",
    title: "IT & CoE Engineering",
    subtitle: "Web  •  Mobile  •  SAP  •  Integration",
    robotImg: "/images/robot/robot-02-it.webp",
    accent: "#2563eb",
    summary:
      "Full-cycle web & mobile engineering, SAP S/4HANA modernization, ESB/API orchestration, and ITIL/Agile Centers of Excellence.",
    tags: ["Java & .NET", "React & Flutter", "SAP S/4HANA", "CoE Delivery"],
  },
  {
    id: "healthcare",
    title: "Healthcare Modernization",
    subtitle: "HL7  •  FHIR  •  ABHA  •  HIPAA",
    robotImg: "/images/robot/robot-01-healthcare.webp",
    accent: "#10b981",
    summary:
      "End-to-end hospital, clinic, insurance, and public health platforms connecting every touchpoint from patient registration to discharge.",
    tags: ["PulseNeX", "HL7 / FHIR", "ABHA / ABDM", "Interoperability"],
  },
];

export const aboutData = {
  badge: "ABOUT AIOM",
  headlineLead: "Technology That",
  headlineAccent: "Thinks Ahead",
  summary:
    "Artificial Intelligence Operating Models Sdn Bhd (AIOM) specializes in AI-driven enterprise software, sovereign cloud infrastructure, and connected healthcare ecosystems—helping global enterprises, hospitals, and governments modernize with precision and security.",
  visionQuote: "To Be the Innovator in the World of IT Enablers",
  ctaLabel: "Explore About Us",
  highlights: [
    {
      id: "ecosystem",
      title: "AI & Health Ecosystem",
      detail: "Creators of PulseNeX, Campus-X, BIOGATE & NexDrift",
      icon: "agent" as const,
    },
    {
      id: "presence",
      title: "Multi-Country Presence",
      detail: "HQ in Kuala Lumpur with hubs in India, Sri Lanka & UAE",
      icon: "location" as const,
    },
    {
      id: "trust",
      title: "Certified Governance",
      detail: "ISO 27001, ISO 9001, SOC 2 & ITIL CoE governance",
      icon: "shield" as const,
    },
  ],
};

export const impactStats: StatItem[] = [
  {
    number: "40+",
    label: "Enterprise Clients",
    desc: "Trusting our solutions globally",
  },
  {
    number: "30+",
    label: "Major Projects Delivered",
    desc: "Delivered with end-to-end QA",
  },
  {
    number: "5+",
    label: "Countries Served",
    desc: "Across Asia and beyond",
  },
  {
    number: "1M+",
    label: "End Users Impacted",
    desc: "Interacting with our platforms",
  },
  {
    number: "99.9%",
    label: "Uptime Reliability",
    desc: "Consistent platform stability",
  },
];

export const enterpriseProducts: EnterpriseProduct[] = [
  {
    name: "Campus-X",
    tagline: "One Platform. Every Student. Every Campus.",
    logo: "/images/products/campus-x.png",
    logoOnDark: true,
    domainBadge: "Smart Campus",
    accent: "#2563eb",
    summary:
      "AI-powered smart campus & student lifecycle platform for schools, colleges, and universities.",
    highlights: [
      "Admissions, attendance, exams, fees, hostel & library",
      "Predictive academic analytics & automated alerts",
      "LMS, biometrics, payment gateways & multi-campus RBAC",
    ],
  },
  {
    name: "BIOGATE",
    tagline: "Predict. Protect. Prevent. — Airport Biosecurity.",
    logo: "/images/products/biogate.png",
    domainBadge: "Biosecurity AI",
    accent: "#10b981",
    summary:
      "Contactless multi-modal airport health screening and Digital Twin biosecurity command center.",
    highlights: [
      "Thermal, RGB, NIR, mmWave & acoustic sensor fusion",
      "Live gate monitoring & predictive passenger flow",
      "WHO, CDC/ECDC, IATA & Zero Trust privacy (GDPR/PDPA)",
    ],
  },
  {
    name: "NexDrift",
    tagline: "Control Change. Prevent Drift.",
    logo: "/images/products/nexdrift.png",
    domainBadge: "Drift Assurance",
    accent: "#7c3aed",
    summary:
      "Enterprise change governance and automated configuration drift assurance across IT environments.",
    highlights: [
      "Centralized application & infrastructure change lifecycle",
      "Real-time baseline vs. actual drift detection",
      "Risk approvals, full audit trail & automated alerts",
    ],
  },
  {
    name: "ClinicPro",
    tagline: "Smart Clinic Operations. Connected Care.",
    logo: "/images/products/ClinicPro.png",
    domainBadge: "Clinic OS",
    accent: "#65a30d",
    summary:
      "AI-ready outpatient and specialty clinic management with digital queues, e-prescriptions, and automated billing.",
    highlights: [
      "Outpatient scheduling, triage queues & specialty workflows",
      "Integrated e-prescriptions, labs & digital claims sync",
      "Multi-branch clinic analytics & patient engagement",
    ],
  },
  {
    name: "OrganNest",
    tagline: "From Our Farms to Your Homes.",
    logo: "/images/products/Organest.png",
    domainBadge: "Agri-Commerce",
    accent: "#0F766E",
    summary:
      "A farmers-to-consumers digital marketplace connecting local growers directly with households—no unnecessary middlemen.",
    highlights: [
      "Verified digital farm profiles & direct produce listings",
      "Real-time stock confirmation & farmer-managed pricing",
      "Direct farm-to-home delivery with origin transparency",
    ],
  },
  {
    name: "Emplos",
    tagline: "Intelligent Employee Lifecycle & Workforce Platform.",
    logo: "/images/products/Emplos.png",
    logoOnDark: true,
    domainBadge: "Workforce OS",
    accent: "#e11d48",
    summary:
      "Modern workforce management uniting shift rostering, attendance intelligence, payroll sync, and performance.",
    highlights: [
      "Automated shift rostering, leave & attendance tracking",
      "Role-based onboarding, credentials & compliance",
      "Payroll-ready exports & workforce productivity insights",
    ],
  },
];

export const contactChannels = {
  email: "contactus@aiomgroup.com",
  website: "www.aiomgroup.com",
  malaysiaPhone: "+60 11 2662 5411",
  indiaPhone: "+91 94947 97477",
  headquarters: "Kuala Lumpur, Malaysia",
};
