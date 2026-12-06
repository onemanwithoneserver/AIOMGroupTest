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

export interface AboutPillar {
  id: string;
  title: string;
  desc: string;
  color: string;
  bgTint: string;
  borderTint: string;
  icon: "spark" | "eye" | "flag";
}

export interface ServiceOffering {
  id: string;
  title: string;
  desc: string;
  bullets: string[];
  link: string;
  color: string;
  bgTint: string;
  icon:
    | "code"
    | "spark"
    | "cloud"
    | "phone"
    | "browser"
    | "pen"
    | "shield"
    | "database";
}

export interface PulseNeXAppRow {
  name: string;
  desc: string;
  barColor: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  desc: string;
  color: string;
  bgTint: string;
  icon: "heart" | "building" | "government" | "card" | "cart" | "education";
}

export interface TechStackGroup {
  id: string;
  title: string;
  color: string;
  chipBorder: string;
  chips: string[];
}

export interface StatItem {
  number: string;
  label: string;
  desc: string;
}

export interface EnterpriseProduct {
  name: string;
  tagline: string;
  logo: string;
  logoOnDark?: boolean;
  accent: string;
  summary: string;
  highlights: string[];
}

export interface LeaderProfile {
  name: string;
  initials: string;
  role: string;
  bio: string;
  accent: "blue" | "emerald" | "purple";
}

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

// Refined luxury navigation terms (AIOM logo itself acts as the Home link)
export const navItems: NavItem[] = [
  { id: "services", label: "Capabilities", href: "#services" },
  { id: "products", label: "Platforms", href: "#products" },
  { id: "team", label: "Leadership", href: "#team" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const heroData = {
  headlineTop: "Engineering",
  headlineAccent: "Intelligent AI & Healthcare",
  headlineEnd: "at Global Scale",
  description:
    "AIOM crafts bespoke AI systems, sovereign cloud infrastructure, and connected healthcare ecosystems for forward-thinking enterprises, hospitals, and governments.",
  metrics: [
    { value: "30+", label: "Enterprise Clients" },
    { value: "40+", label: "Delivered Programs" },
    { value: "4", label: "Global Hubs" },
  ],
};

// 5 Unified AIOM Specialist Mascot Robots (1200x1200 transparent PNGs, identical body)
export const robotSquad: RobotMascot[] = [
  {
    id: "healthcare",
    name: "AIOM Health",
    domain: "Healthcare AI",
    tag: "HEALTHCARE AI",
    tagline: "Clinical AI and connected hospital ecosystems",
    image: "/images/robot/robot-01-healthcare.png",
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
    image: "/images/robot/robot-02-it.png",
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
    image: "/images/robot/robot-03.png",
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
    image: "/images/robot/robot-04-ai.png",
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
    image: "/images/robot/robot-05.png",
    accent: "#84CC16",
    ink: "#4D7C0F",
    glow: "rgba(132, 204, 22, 0.22)",
  },
];

// Real client logos extracted directly from AIOM-Profile New.pdf (Page 19)
export const clientLogos: ClientLogo[] = [
  { name: "AFFIN Bank", file: "affin.png" },
  { name: "Malaysia Aviation Group", file: "mag.png", darkBg: true },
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

// 4 Luxury Capability Cards paired with each transparent AIOM Specialist Robot
export const serviceCards: ServiceCard[] = [
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    subtitle: "Azure  •  AWS  •  GCP  •  Firebase",
    robotImg: "/images/robot/robot-03.png",
    accent: "#06b6d4",
    summary:
      "Multi-region cloud architecture, Kubernetes orchestration, Azure SQL & CosmosDB, automated CI/CD, and enterprise disaster recovery.",
    tags: ["Microsoft Azure", "Kubernetes", "Azure DevOps", "Zero-Trust"],
  },
  {
    id: "ai",
    title: "AI Models & Automation",
    subtitle: "Computer Vision  •  NLP  •  Predictive BI",
    robotImg: "/images/robot/robot-04-ai.png",
    accent: "#14b8a6",
    summary:
      "Custom machine learning pipelines, clinical & enterprise NLP assistants, computer vision diagnostics, and autonomous workflow intelligence.",
    tags: ["AI / ML", "NLP Assistants", "Computer Vision", "Decision AI"],
  },
  {
    id: "software",
    title: "IT & CoE Engineering",
    subtitle: "Web  •  Mobile  •  SAP  •  Integration",
    robotImg: "/images/robot/robot-02-it.png",
    accent: "#2563eb",
    summary:
      "Full-cycle web & mobile engineering, SAP S/4HANA modernization, ESB/API orchestration, and ITIL/Agile Centers of Excellence.",
    tags: ["Java & .NET", "React & Flutter", "SAP S/4HANA", "CoE Delivery"],
  },
  {
    id: "healthcare",
    title: "Healthcare Modernization",
    subtitle: "HL7  •  FHIR  •  ABHA  •  HIPAA",
    robotImg: "/images/robot/robot-01-healthcare.png",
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
  paragraph1:
    "Artificial Intelligence Operating Models Sdn Bhd (AIOM) is a global technology company engineering the next generation of enterprise software, AI platforms, and cloud-native applications.",
  paragraph2:
    "From dynamic startups to established Fortune 500 enterprises, we architect solutions that scale seamlessly and deliver measurable impact across every industry we serve.",
  linkLabel: "Discover Our Story",
  linkHref: "#services",
  securityTitle: "Global Security Standards",
  securityDesc:
    "Strict international security, data privacy, and quality standards keep your data secure.",
  securityTags: ["ISO 27001", "SOC 2", "HIPAA"],
};

export const aboutPillars: AboutPillar[] = [
  {
    id: "ai-first",
    title: "AI-First Approach",
    desc: "Every solution is designed with intelligent automation, predictive analytics, and advanced machine learning at its core, to future-proof your business.",
    color: "#1D4ED8",
    bgTint: "rgba(29, 78, 216, 0.08)",
    borderTint: "rgba(29, 78, 216, 0.24)",
    icon: "spark",
  },
  {
    id: "vision",
    title: "Our Vision",
    desc: "Leading global digital transformation by setting new standards in software architecture and AI implementation.",
    color: "#0F766E",
    bgTint: "rgba(15, 118, 110, 0.08)",
    borderTint: "rgba(15, 118, 110, 0.24)",
    icon: "eye",
  },
  {
    id: "mission",
    title: "Our Mission",
    desc: "Delivering highly scalable, intelligent, and cost-effective solutions for smarter operational ecosystems.",
    color: "#047857",
    bgTint: "rgba(4, 120, 87, 0.08)",
    borderTint: "rgba(4, 120, 87, 0.24)",
    icon: "flag",
  },
];

// 8 End-to-End Technology Services (File 1 of 3 — cycling #1D4ED8, #0F766E, #047857, #0E7490)
export const serviceOfferings: ServiceOffering[] = [
  {
    id: "software-development",
    title: "Software Development",
    desc: "Custom enterprise applications built on modern architectures: scalable, secure, and easy to maintain for long-term growth.",
    bullets: [
      "Microservices Architecture",
      "API Integration",
      "Legacy Modernization",
    ],
    link: "/services/software-development.html",
    color: "#1D4ED8",
    bgTint: "rgba(29, 78, 216, 0.09)",
    icon: "code",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    desc: "Machine learning, NLP, computer vision, and generative AI integrated into your core business workflows.",
    bullets: [
      "Predictive Analytics",
      "Automated Decision Making",
      "Custom LLM Training",
    ],
    link: "/services/ai-solutions.html",
    color: "#0F766E",
    bgTint: "rgba(15, 118, 110, 0.09)",
    icon: "spark",
  },
  {
    id: "cloud-services",
    title: "Cloud Services",
    desc: "AWS, Azure, and GCP architecture, seamless migration, resilient DevOps pipelines, and managed 24/7 cloud operations.",
    bullets: [
      "Serverless Computing",
      "CI/CD Automation",
      "Cost Optimization",
    ],
    link: "/services/cloud-infrastructure.html",
    color: "#047857",
    bgTint: "rgba(4, 120, 87, 0.09)",
    icon: "cloud",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    desc: "High-performance native iOS, Android, and React Native apps with polished UX and robust backend integrations.",
    bullets: [
      "Cross-Platform Development",
      "Offline Synchronization",
      "IoT Connectivity",
    ],
    link: "/services/mobile-apps.html",
    color: "#0E7490",
    bgTint: "rgba(14, 116, 144, 0.09)",
    icon: "phone",
  },
  {
    id: "web-development",
    title: "Web Development",
    desc: "Performant web portals, dynamic dashboards, and enterprise SaaS products built with React, Next.js, and modern stacks.",
    bullets: [
      "Progressive Web Apps (PWA)",
      "Real-time Dashboards",
      "E-commerce Solutions",
    ],
    link: "/services/web-development.html",
    color: "#1D4ED8",
    bgTint: "rgba(29, 78, 216, 0.09)",
    icon: "browser",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    desc: "Human-centered design systems, wireframes, and interactive prototypes that boost conversion and user delight.",
    bullets: [
      "User Research & Testing",
      "Design Systems",
      "Interaction Design",
    ],
    link: "/services/ui-ux-design.html",
    color: "#0F766E",
    bgTint: "rgba(15, 118, 110, 0.09)",
    icon: "pen",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    desc: "Proactive threat detection, penetration testing, and compliance-driven frameworks to protect your digital assets.",
    bullets: [
      "Vulnerability Assessments",
      "Data Encryption",
      "Incident Response",
    ],
    link: "/services/cybersecurity.html",
    color: "#047857",
    bgTint: "rgba(4, 120, 87, 0.09)",
    icon: "shield",
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    desc: "Resilient data pipelines, scalable data lakes, and real-time warehousing that turn raw data into enterprise intelligence.",
    bullets: [
      "ETL / ELT Pipelines",
      "Big Data Processing",
      "Data Governance",
    ],
    link: "/services/data-engineering.html",
    color: "#0E7490",
    bgTint: "rgba(14, 116, 144, 0.09)",
    icon: "database",
  },
];

export const pulsenexShowcase = {
  badge: "FLAGSHIP HEALTHCARE PLATFORM",
  headlineLead: "PulseNeX Healthcare",
  headlineAccent: "Ecosystem",
  paragraph:
    "A fully integrated, HIPAA-compliant, AI-powered digital health platform engineered for hospitals, clinics, and healthcare networks, built to redefine the future of clinical operations and patient care.",
  ctaLabel: "Request a Demo",
  ctaHref: "#contact",
  features: [
    "Complete Hospital Management",
    "Next-Gen EHR / EMR",
    "Integrated Telemedicine",
    "AI Healthcare Analytics",
    "Smart Pharmacy Integration",
    "LIMS & Radiology Sync",
  ],
  cardTitle: "An ecosystem integrating multiple specialized applications",
  cardSubtitle:
    "We interoperate with industry-leading applications to extend clinical workflows across scheduling, secure records, patient management, and deep analytics.",
  apps: [
    {
      name: "Medisys",
      desc: "Practice and hospital management with dynamic scheduling, automated billing, and real-time multi-site sync.",
      barColor: "#5EEAD4",
    },
    {
      name: "EasyDoc",
      desc: "Lightweight, intuitive EMR for clinics with fast e-prescriptions and teleconsultation hooks.",
      barColor: "#60A5FA",
    },
    {
      name: "LATA Connect",
      desc: "Direct insurance gateway integration for end-to-end medical claim processing and verification.",
      barColor: "#34D399",
    },
    {
      name: "Medi Vault",
      desc: "Secure patient record vaulting with strong encryption, consent management, and strict audit trails.",
      barColor: "#22D3EE",
    },
    {
      name: "Insight Health",
      desc: "Population-health analytics, clinical dashboards, and AI-driven predictive modeling for better outcomes.",
      barColor: "#86EFAC",
    },
  ] satisfies PulseNeXAppRow[],
};

export const industriesServed: IndustryItem[] = [
  {
    id: "healthcare",
    title: "Healthcare",
    desc: "Empowering hospitals, specialty clinics, laboratories, and telehealth providers with integrated, compliant care platforms.",
    color: "#1D4ED8",
    bgTint: "rgba(29, 78, 216, 0.09)",
    icon: "heart",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    desc: "End-to-end digital transformation, robotic process automation, and core system modernization for large corporations.",
    color: "#0F766E",
    bgTint: "rgba(15, 118, 110, 0.09)",
    icon: "building",
  },
  {
    id: "government",
    title: "Government",
    desc: "Highly secure e-Government portals, smart city infrastructure, and citizen-centric public service applications.",
    color: "#047857",
    bgTint: "rgba(4, 120, 87, 0.09)",
    icon: "government",
  },
  {
    id: "fintech",
    title: "Finance & Fintech",
    desc: "Resilient payment gateways, core banking integrations, algorithmic trading modules, and strict compliance systems.",
    color: "#0E7490",
    bgTint: "rgba(14, 116, 144, 0.09)",
    icon: "card",
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    desc: "Scalable omnichannel platforms, predictive inventory management, and hyper-personalized shopping experiences.",
    color: "#1D4ED8",
    bgTint: "rgba(29, 78, 216, 0.09)",
    icon: "cart",
  },
  {
    id: "education",
    title: "Education & EdTech",
    desc: "Immersive learning management systems, virtual classrooms, and complete digital campus management tools.",
    color: "#0F766E",
    bgTint: "rgba(15, 118, 110, 0.09)",
    icon: "education",
  },
];

export const techStackGroups: TechStackGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    color: "#1D4ED8",
    chipBorder: "rgba(29, 78, 216, 0.35)",
    chips: ["React / React Native", "Angular", "Vue.js"],
  },
  {
    id: "backend",
    title: "Backend and Enterprise",
    color: "#0F766E",
    chipBorder: "rgba(15, 118, 110, 0.35)",
    chips: [
      "Node.js",
      "Python",
      "Java / Spring Boot",
      ".NET Core",
      "SAP Integration",
    ],
  },
  {
    id: "cloud",
    title: "Cloud and DevOps",
    color: "#0E7490",
    chipBorder: "rgba(14, 116, 144, 0.35)",
    chips: ["AWS", "Azure", "GCP", "Docker & K8s"],
  },
  {
    id: "ai-data",
    title: "AI and Data",
    color: "#047857",
    chipBorder: "rgba(4, 120, 87, 0.35)",
    chips: ["TensorFlow / PyTorch", "PostgreSQL", "MongoDB", "GraphQL"],
  },
];

export const impactStats: StatItem[] = [
  {
    number: "40+",
    label: "Enterprise Clients",
    desc: "Trusting our solutions globally",
  },
  {
    number: "30+",
    label: "Major Projects Delivered",
    desc: "With 100% success rate",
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
    accent: "#7c3aed",
    summary:
      "Enterprise change governance and automated configuration drift assurance across IT environments.",
    highlights: [
      "Centralized application & infrastructure change lifecycle",
      "Real-time baseline vs. actual drift detection",
      "Risk approvals, full audit trail & automated alerts",
    ],
  },
];

export const leadershipTeam: LeaderProfile[] = [
  {
    name: "Surendra Reddy",
    initials: "SR",
    role: "CEO & Founder",
    bio: "15+ years of leadership in enterprise technology, scaling operations, and driving digital transformation across the Southeast Asian market.",
    accent: "blue",
  },
  {
    name: "Pavan Kumar Reddy",
    initials: "PKR",
    role: "Director & Co-Founder",
    bio: "Distinguished AI researcher and lead architect with deep expertise in designing scalable, high-availability distributed computing systems.",
    accent: "emerald",
  },
  {
    name: "Prathyusha Mannuru",
    initials: "PM",
    role: "Head of Product",
    bio: "Former product lead at two unicorn startups. Drives the strategic platform roadmap, feature integration, and overall UX strategy.",
    accent: "purple",
  },
];

export const contactChannels = {
  email: "contactus@aiomgroup.com",
  website: "www.aiomgroup.com",
  malaysiaPhone: "+60 11-2662 5411",
  indiaPhone: "+91-9494797477",
  headquarters: "Kuala Lumpur, Malaysia",
};

export const footerColumns = {
  description:
    "Artificial Intelligence Operating Models Sdn Bhd. Engineering highly secure, intelligent technology solutions for the modern enterprise and beyond.",
  copyright:
    "© 2026 Artificial Intelligence Operating Models Sdn Bhd. All rights reserved. Registered in Malaysia.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Our Leadership", href: "#team" },
        { label: "Careers & Culture", href: "#team" },
        { label: "Contact Support", href: "#contact" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Software Engineering", href: "#services" },
        { label: "AI & Machine Learning", href: "#services" },
        { label: "Cloud Infrastructure", href: "#services" },
        { label: "Mobile Applications", href: "#services" },
        { label: "Digital Consulting", href: "#services" },
      ],
    },
    {
      title: "PulseNeX",
      links: [
        { label: "Hospital Management (HMS)", href: "#pulsenex" },
        { label: "Secure EHR / EMR", href: "#pulsenex" },
        { label: "Telemedicine Gateway", href: "#pulsenex" },
        { label: "Predictive AI Analytics", href: "#pulsenex" },
        { label: "Patient Portal App", href: "#pulsenex" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy.html" },
    { label: "Terms of Service", href: "/terms-of-service.html" },
    { label: "Cookie Policy", href: "/cookie-policy.html" },
  ],
};
