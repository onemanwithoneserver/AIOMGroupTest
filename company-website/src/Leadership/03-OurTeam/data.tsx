import type { PageView } from "../../components/store/useAppStore";

export interface OurTeamSectionProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export type TeamDepartment =
  | "All"
  | "Leadership"
  | "AI & Data"
  | "Engineering"
  | "Cloud & Security"
  | "Product & Health";

export interface TeamDirectoryMember {
  id: string;
  initials: string;
  name: string;
  handle: string;
  role: string;
  department: Exclude<TeamDepartment, "All">;
  hub: "Kuala Lumpur" | "Hyderabad" | "Kandy";
  specialty: string;
  about: string;
  githubUrl: string;
  linkedinUrl: string;
  tags: string[];
  accent: string;
}

export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  "All",
  "Leadership",
  "AI & Data",
  "Engineering",
  "Cloud & Security",
  "Product & Health",
];

export const ourTeamHeader = {
  badge: "OUR TEAM",
  titlePrefix: "Meet Our",
  titleHighlight: "Team",
  subtitle:
    "The architects, AI researchers, cloud engineers, and healthcare product specialists building AIOM platforms across Kuala Lumpur, Hyderabad, and Kandy.",
};

export const ourTeamMembers: TeamDirectoryMember[] = [
  {
    id: "surendra-reddy",
    initials: "SR",
    name: "Surendra Reddy",
    handle: "@surendra-r",
    role: "CEO & Founder",
    department: "Leadership",
    hub: "Kuala Lumpur",
    specialty:
      "Enterprise strategy, regional delivery governance, and healthcare modernization across APAC.",
    about:
      "Surendra leads AIOM's global operations and strategic partnerships across Southeast Asia, India, and MENA, bringing 15+ years of enterprise transformation leadership across banking, public sector, and hospital networks.",
    githubUrl: "https://github.com/surendra-r",
    linkedinUrl: "https://www.linkedin.com/in/surendra-reddy-aiom",
    tags: ["Strategy", "Enterprise"],
    accent: "#1D4ED8",
  },
  {
    id: "pavan-kumar-reddy",
    initials: "PK",
    name: "Pavan Kumar Reddy",
    handle: "@pavankumar",
    role: "Director & Co-Founder",
    department: "AI & Data",
    hub: "Hyderabad",
    specialty:
      "Distributed systems architecture, sovereign cloud topology, and applied clinical AI models.",
    about:
      "Pavan directs AIOM's core AI research and distributed systems architecture out of Hyderabad, designing high-availability inference pipelines, HL7/FHIR data platforms, and resilient multi-region cloud infrastructure.",
    githubUrl: "https://github.com/pavankumar",
    linkedinUrl: "https://www.linkedin.com/in/pavan-kumar-reddy-aiom",
    tags: ["AI Systems", "Distributed"],
    accent: "#0F766E",
  },
  {
    id: "prathyusha-mannuru",
    initials: "PM",
    name: "Prathyusha Mannuru",
    handle: "@prathyusha-m",
    role: "Head of Product",
    department: "Product & Health",
    hub: "Hyderabad",
    specialty:
      "Platform roadmap and clinical workflow design across PulseNeX, MEDISYS, and EasyDoc EMR.",
    about:
      "Prathyusha shapes product strategy and end-to-end user experience across AIOM's PulseNeX healthcare ecosystem, unifying hospital operations, clinician workflows, and patient applications.",
    githubUrl: "https://github.com/prathyusha-m",
    linkedinUrl: "https://www.linkedin.com/in/prathyusha-mannuru-aiom",
    tags: ["PulseNeX", "UX Strategy"],
    accent: "#1D4ED8",
  },
  {
    id: "arjun-nair",
    initials: "AN",
    name: "Arjun Nair",
    handle: "@arjunnair-ai",
    role: "Principal AI Engineer",
    department: "AI & Data",
    hub: "Hyderabad",
    specialty:
      "Private enterprise RAG pipelines, clinical NLP extraction, and low-latency LLM serving.",
    about:
      "Arjun architects private retrieval-augmented generation workflows, multilingual medical entity extraction models, and GPU inference clusters with strict tenant data isolation.",
    githubUrl: "https://github.com/arjunnair-ai",
    linkedinUrl: "https://www.linkedin.com/in/arjun-nair-ai",
    tags: ["PyTorch", "RAG / NLP"],
    accent: "#0F766E",
  },
  {
    id: "farah-hana",
    initials: "FH",
    name: "Farah Hana",
    handle: "@farah-cloud",
    role: "Lead Cloud Architect",
    department: "Cloud & Security",
    hub: "Kuala Lumpur",
    specialty:
      "Multi-region Kubernetes clusters, Terraform IaC automation, and PDPA-aligned cloud landing zones.",
    about:
      "Farah designs sovereign cloud foundations across AWS, Azure, and GCP for regulated enterprises and ministries, automating zero-downtime deployments with Kubernetes and Terraform.",
    githubUrl: "https://github.com/farah-cloud",
    linkedinUrl: "https://www.linkedin.com/in/farah-hana-cloud",
    tags: ["Kubernetes", "Terraform"],
    accent: "#1D4ED8",
  },
  {
    id: "karthik-rao",
    initials: "KR",
    name: "Karthik Rao",
    handle: "@karthikrao",
    role: "Staff Backend Engineer",
    department: "Engineering",
    hub: "Hyderabad",
    specialty:
      "High-throughput HL7/FHIR integration engines, Spring Boot microservices, and SAP connectors.",
    about:
      "Karthik leads core backend platform engineering, building event-driven Spring Boot microservices, interoperability gateways, and real-time enterprise ERP integrations.",
    githubUrl: "https://github.com/karthikrao",
    linkedinUrl: "https://www.linkedin.com/in/karthik-rao-dev",
    tags: ["Spring Boot", "FHIR API"],
    accent: "#0F766E",
  },
  {
    id: "kasun-perera",
    initials: "KP",
    name: "Kasun Perera",
    handle: "@kasun-dev",
    role: "Senior Frontend Lead",
    department: "Engineering",
    hub: "Kandy",
    specialty:
      "Accessible React and TypeScript enterprise portals, clinical dashboards, and design systems.",
    about:
      "Kasun oversees AIOM's frontend architecture from our Kandy engineering hub, crafting fast, WCAG-compliant React and TypeScript interfaces for clinical and enterprise teams.",
    githubUrl: "https://github.com/kasun-dev",
    linkedinUrl: "https://www.linkedin.com/in/kasun-perera-fe",
    tags: ["React", "TypeScript"],
    accent: "#1D4ED8",
  },
  {
    id: "meera-subramaniam",
    initials: "MS",
    name: "Meera Subramaniam",
    handle: "@meera-sec",
    role: "Cybersecurity Lead",
    department: "Cloud & Security",
    hub: "Kuala Lumpur",
    specialty:
      "Zero-trust network segmentation, DevSecOps pipelines, and ISO 27001 / HIPAA audit readiness.",
    about:
      "Meera embeds automated security gates, threat modeling, and identity governance across AIOM platforms to keep clinical and financial workloads continuously audit-ready.",
    githubUrl: "https://github.com/meera-sec",
    linkedinUrl: "https://www.linkedin.com/in/meera-subramaniam-sec",
    tags: ["Zero Trust", "DevSecOps"],
    accent: "#0F766E",
  },
  {
    id: "rohit-verma",
    initials: "RV",
    name: "Rohit Verma",
    handle: "@rohit-data",
    role: "Data Platform Architect",
    department: "AI & Data",
    hub: "Hyderabad",
    specialty:
      "Real-time analytical lakehouses, PostgreSQL telemetry pipelines, and InsightHealth BI.",
    about:
      "Rohit engineers streaming ETL topologies and governed lakehouse schemas powering predictive hospital capacity planning and executive operational telemetry.",
    githubUrl: "https://github.com/rohit-data",
    linkedinUrl: "https://www.linkedin.com/in/rohit-verma-data",
    tags: ["PostgreSQL", "Lakehouse"],
    accent: "#1D4ED8",
  },
  {
    id: "nithya-jayawardena",
    initials: "NJ",
    name: "Nithya Jayawardena",
    handle: "@nithya-ux",
    role: "Lead Product Designer",
    department: "Product & Health",
    hub: "Kandy",
    specialty:
      "Human-centered hospital interfaces, patient mobile journeys, and WCAG AA accessibility.",
    about:
      "Nithya partners with clinicians, hospital administrators, and engineers to turn complex operational workflows into intuitive design systems and clear digital journeys.",
    githubUrl: "https://github.com/nithya-ux",
    linkedinUrl: "https://www.linkedin.com/in/nithya-jayawardena-ux",
    tags: ["Figma", "Design Sys"],
    accent: "#0F766E",
  },
  {
    id: "amirul-hakim",
    initials: "AH",
    name: "Amirul Hakim",
    handle: "@amirul-mob",
    role: "Mobile Engineering Lead",
    department: "Engineering",
    hub: "Kuala Lumpur",
    specialty:
      "Cross-platform Flutter and native Swift apps for LATA Connect, clinicians, and field teams.",
    about:
      "Amirul builds offline-resilient mobile experiences for patient engagement, doctor telemetry, and enterprise field operations with biometric security and smooth performance.",
    githubUrl: "https://github.com/amirul-mob",
    linkedinUrl: "https://www.linkedin.com/in/amirul-hakim-mobile",
    tags: ["Flutter", "Swift"],
    accent: "#1D4ED8",
  },
  {
    id: "sneha-deshmukh",
    initials: "SD",
    name: "Sneha Deshmukh",
    handle: "@sneha-qa",
    role: "QA & Delivery Manager",
    department: "Product & Health",
    hub: "Hyderabad",
    specialty:
      "Automated release verification, NexDrift compliance checks, and enterprise SLA governance.",
    about:
      "Sneha leads cross-hub release quality and continuous regression verification, ensuring every milestone ships cleanly with full documentation and predictable SLAs.",
    githubUrl: "https://github.com/sneha-qa",
    linkedinUrl: "https://www.linkedin.com/in/sneha-deshmukh-qa",
    tags: ["NexDrift", "Release QA"],
    accent: "#0F766E",
  },
];
