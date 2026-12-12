import type { Icon3DName } from "../../components/ui/Icon3D";
import type { PageView, ServiceId } from "../../components/store/useAppStore";
import type { ShowcaseLogoKey } from "./ShowcaseTechLogo";

export interface ServiceShowcaseProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface ShowcaseCapability {
  title: string;
  detail: string;
}

export interface ShowcaseOutcome {
  value: string;
  label: string;
}

export interface ShowcaseTechItem {
  label: string;
  logo: ShowcaseLogoKey;
}

export interface ShowcaseServiceItem {
  id: ServiceId;
  shortLabel: string;
  title: string;
  eyebrow: string;
  overview: string;
  milestone: string;
  engagementModel: string;
  ctaLabel: string;
  icon: Icon3DName;
  accent: string;
  accentHover: string;
  accentSoft: string;
  capabilities: ShowcaseCapability[];
  outcomes: ShowcaseOutcome[];
  whatYouGet: string[];
  idealFor: string[];
  builtWith: ShowcaseTechItem[];
}

export const showcaseServices: ShowcaseServiceItem[] = [
  {
    id: "software",
    shortLabel: "Software",
    title: "Software Development",
    eyebrow: "Microservices · ESB · CoE",
    overview:
      "We design and engineer mission-critical enterprise systems tailored to your operational workflows. From distributed microservices and legacy modernization to high-throughput API orchestration, our teams deliver clean, well-tested codebases built for multi-year longevity.",
    milestone: "First Release",
    engagementModel: "Dedicated CoE Squad or Fixed-Scope Milestones",
    ctaLabel: "Get Software",
    icon: "code",
    accent: "#4338CA",
    accentHover: "#3730A3",
    accentSoft: "rgba(67, 56, 202, 0.12)",
    capabilities: [
      {
        title: "Microservices & Distributed Systems",
        detail:
          "Domain-driven services with clear service contracts, event streams, and fault isolation.",
      },
      {
        title: "Enterprise API & ESB Orchestration",
        detail:
          "Secure REST and GraphQL gateways connecting SAP, ERP, and third-party ecosystems.",
      },
      {
        title: "Legacy System Modernization",
        detail:
          "Incremental strangler-fig migrations from monoliths to cloud-native services with zero downtime.",
      },
      {
        title: "Automated Testing & CoE Governance",
        detail:
          "Unit, integration, and regression test suites integrated into standardized CI/CD workflows.",
      },
    ],
    outcomes: [
      { value: "99.9%", label: "Production uptime" },
      { value: "Zero", label: "Downtime cutovers" },
      { value: "CI/CD", label: "Automated, gated releases" },
    ],
    whatYouGet: [
      "Service architecture and API contracts",
      "Production-ready, well-tested codebase",
      "CI/CD pipelines and regression suites",
      "Runbooks and developer documentation",
    ],
    idealFor: [
      "Enterprises running SAP and ERP landscapes",
      "Health systems exchanging data over FHIR",
      "Teams outgrowing a monolith",
    ],
    builtWith: [
      { label: "TypeScript", logo: "typescript" },
      { label: "Java", logo: "java" },
      { label: "Spring Boot", logo: "spring" },
      { label: ".NET Core", logo: "dotnet" },
      { label: "Go", logo: "go" },
      { label: "GraphQL", logo: "graphql" },
      { label: "SAP", logo: "sap" },
      { label: "PostgreSQL", logo: "postgresql" },
    ],
  },
  {
    id: "ai",
    shortLabel: "AI Solutions",
    title: "AI Solutions",
    eyebrow: "LLM · Vision · MLOps",
    overview:
      "Our applied AI practice bridges data science and production software engineering. We build domain-tuned LLM assistants, clinical and enterprise document extraction pipelines, predictive forecasting models, and computer vision inspection systems with strict privacy guardrails.",
    milestone: "PoC to Production",
    engagementModel: "2–8 Week PoC Sprint or Production Rollout",
    ctaLabel: "Get AI Solutions",
    icon: "agent",
    accent: "#7C3AED",
    accentHover: "#6D28D9",
    accentSoft: "rgba(124, 58, 237, 0.12)",
    capabilities: [
      {
        title: "Enterprise RAG & Domain Copilots",
        detail:
          "Private, retrieval-augmented assistants grounded in your unstructured documents and knowledge bases.",
      },
      {
        title: "Predictive & Decision Intelligence",
        detail:
          "Forecasting, risk scoring, and anomaly models connected to live operational data.",
      },
      {
        title: "Computer Vision & Sensor Fusion",
        detail:
          "Real-time defect and quality detection across edge devices and cloud pipelines.",
      },
      {
        title: "Model Evaluation & MLOps",
        detail:
          "Continuous drift monitoring, prompt regression testing, and full audit lineage across inference.",
      },
    ],
    outcomes: [
      { value: "<120ms", label: "Inference latency" },
      { value: "Zero", label: "Data leakage by design" },
      { value: "2–8 wk", label: "PoC sprint, then a rollout path" },
    ],
    whatYouGet: [
      "Scoped proof of concept with agreed success metrics",
      "Assistant or model evaluated on your own data",
      "Evaluation harness and drift monitoring",
      "Production rollout plan with audit lineage",
    ],
    idealFor: [
      "Clinical and enterprise document workflows",
      "Operations teams that need forecasting and risk scoring",
      "Inspection and quality teams using computer vision",
    ],
    builtWith: [
      { label: "Python", logo: "python" },
      { label: "PyTorch", logo: "pytorch" },
      { label: "TensorFlow", logo: "tensorflow" },
      { label: "Rust", logo: "rust" },
      { label: "GraphQL", logo: "graphql" },
      { label: "PostgreSQL", logo: "postgresql" },
      { label: "Redis", logo: "redis" },
      { label: "Docker", logo: "docker" },
    ],
  },
  {
    id: "cloud",
    shortLabel: "Cloud",
    title: "Cloud Services",
    eyebrow: "Multi-Cloud · Sovereign · K8s",
    overview:
      "We architect sovereign, compliant, and cost-efficient cloud foundations across Microsoft Azure, AWS, and Google Cloud. Whether migrating on-premise workloads or scaling multi-region Kubernetes clusters, we bake observability, automation, and security into every layer.",
    milestone: "Landing Zone & Migration",
    engagementModel: "Landing Zone Sprint, Migration, or 24/7 Managed SRE",
    ctaLabel: "Get Cloud",
    icon: "cloud",
    accent: "#0284C7",
    accentHover: "#0369A1",
    accentSoft: "rgba(2, 132, 199, 0.12)",
    capabilities: [
      {
        title: "Multi-Cloud & Sovereign Infrastructure",
        detail:
          "Landing zones engineered for data residency, compliance, disaster recovery, and high availability.",
      },
      {
        title: "Kubernetes & Container Platforms",
        detail:
          "Production AKS, EKS, and GKE clusters with GitOps deployments and autoscaling.",
      },
      {
        title: "Zero-Downtime Workload Migration",
        detail:
          "Phased migration with replication, validation, and automated cutover plans.",
      },
      {
        title: "FinOps & Reliability Engineering",
        detail:
          "Right-sizing, cost visibility, SLOs, and automated backup and recovery verification.",
      },
    ],
    outcomes: [
      { value: "24/7", label: "Managed SRE operations" },
      { value: "Multi-region", label: "Kubernetes mesh" },
      { value: "Zero", label: "Downtime workload migration" },
    ],
    whatYouGet: [
      "Landing zone with identity, network, and policy baselines",
      "Phased migration plan with validated cutovers",
      "Observability, alerting, and runbooks",
      "Cost visibility and right-sizing reports",
    ],
    idealFor: [
      "Organizations with data-residency or sovereignty needs",
      "Teams moving on-premise workloads to the cloud",
      "Platforms that must stay up across regions",
    ],
    builtWith: [
      { label: "Microsoft Azure", logo: "azure" },
      { label: "AWS", logo: "aws" },
      { label: "Google Cloud", logo: "gcp" },
      { label: "Kubernetes", logo: "kubernetes" },
      { label: "Docker", logo: "docker" },
      { label: "Terraform", logo: "terraform" },
      { label: "Git", logo: "git" },
      { label: "Go", logo: "go" },
    ],
  },
  {
    id: "mobile",
    shortLabel: "Mobile",
    title: "Mobile App Development",
    eyebrow: "iOS · Android · Offline-first",
    overview:
      "We craft mobile products used daily by clinicians, field technicians, students, and enterprise customers. Every app is engineered for fast cold starts, smooth 60fps interactions, biometric authentication, and resilient offline synchronization in low-connectivity environments.",
    milestone: "iOS & Android Launch",
    engagementModel: "Full-Cycle App Build & Ongoing Release Management",
    ctaLabel: "Get Mobile",
    icon: "phone",
    accent: "#C2410C",
    accentHover: "#9A3412",
    accentSoft: "rgba(194, 65, 12, 0.12)",
    capabilities: [
      {
        title: "React Native & Native Engineering",
        detail:
          "Shared business logic with native hardware bridges for camera, NFC, and biometrics.",
      },
      {
        title: "Offline-First Local Sync",
        detail:
          "Resilient local persistence with background sync when connectivity returns.",
      },
      {
        title: "Connected IoT & Wearable Integration",
        detail:
          "Live device telemetry from BLE sensors, wearables, and field hardware.",
      },
      {
        title: "Store Release & Crash Monitoring",
        detail:
          "Automated App Store and Play releases with crash-free session monitoring.",
      },
    ],
    outcomes: [
      { value: "60fps", label: "Smooth interactions" },
      { value: "Offline-first", label: "Syncs when back online" },
      { value: "Biometric", label: "Authentication built in" },
    ],
    whatYouGet: [
      "iOS and Android apps, ready for the stores",
      "Offline-first data layer with background sync",
      "Hardware integrations: camera, NFC, BLE, biometrics",
      "Release pipeline and crash monitoring",
    ],
    idealFor: [
      "Clinicians and field technicians in low connectivity",
      "Students and customers who expect fast, reliable apps",
      "Enterprises with connected devices and wearables",
    ],
    builtWith: [
      { label: "React Native", logo: "react" },
      { label: "Flutter", logo: "flutter" },
      { label: "Swift", logo: "swift" },
      { label: "TypeScript", logo: "typescript" },
      { label: "JavaScript", logo: "javascript" },
      { label: "Node.js", logo: "nodejs" },
      { label: "GraphQL", logo: "graphql" },
      { label: "AWS", logo: "aws" },
    ],
  },
  {
    id: "web",
    shortLabel: "Web",
    title: "Web Development",
    eyebrow: "SaaS · PWA · Real-time",
    overview:
      "From hospital command dashboards to citizen service portals and multi-tenant B2B SaaS platforms, we build accessible, browser-fast web applications backed by strict type safety, role-based access control, and real-time data synchronization.",
    milestone: "Production Portal",
    engagementModel: "Product Engineering Pod or Fixed Delivery Sprint",
    ctaLabel: "Get Web",
    icon: "browser",
    accent: "#0F766E",
    accentHover: "#115E59",
    accentSoft: "rgba(15, 118, 110, 0.12)",
    capabilities: [
      {
        title: "Enterprise Portals & SaaS Platforms",
        detail:
          "Multi-tenant portals with SSO, granular RBAC, and audit logging.",
      },
      {
        title: "Real-Time Operational Dashboards",
        detail:
          "WebSocket and event-driven interfaces built to handle streams of live operational data.",
      },
      {
        title: "Performance & Accessibility (WCAG)",
        detail:
          "Optimized bundles, code-splitting, responsive layouts, and WCAG 2.2 accessibility.",
      },
      {
        title: "Payment & Gateway Integrations",
        detail:
          "Payment gateways, billing systems, and webhook orchestration with secure integrations.",
      },
    ],
    outcomes: [
      { value: "<1.2s", label: "Page load" },
      { value: "SSO · RBAC", label: "Access control built in" },
      { value: "WCAG 2.2", label: "Accessible by default" },
    ],
    whatYouGet: [
      "Production web application or portal",
      "Role-based access with audit logging",
      "Real-time dashboards and data sync",
      "Accessibility and performance review",
    ],
    idealFor: [
      "Hospital command centers and operations teams",
      "Government and citizen service portals",
      "B2B SaaS products serving many organizations",
    ],
    builtWith: [
      { label: "React", logo: "react" },
      { label: "Next.js", logo: "nextjs" },
      { label: "TypeScript", logo: "typescript" },
      { label: "JavaScript", logo: "javascript" },
      { label: "Node.js", logo: "nodejs" },
      { label: "GraphQL", logo: "graphql" },
      { label: "PostgreSQL", logo: "postgresql" },
      { label: "Redis", logo: "redis" },
    ],
  },
  {
    id: "uiux",
    shortLabel: "UI/UX",
    title: "UI/UX Design",
    eyebrow: "Design Systems · Prototypes",
    overview:
      "We turn complex enterprise workflows into intuitive, low-friction interfaces. Working alongside stakeholders and domain specialists, our designers craft research-backed user journeys, interactive Figma prototypes, and tokenized design systems that engineering teams can ship immediately.",
    milestone: "Discovery to Design System",
    engagementModel: "2–4 Week Design Sprint or Embedded Product Design",
    ctaLabel: "Get UI/UX",
    icon: "pen",
    accent: "#BE185D",
    accentHover: "#9D174D",
    accentSoft: "rgba(190, 24, 93, 0.12)",
    capabilities: [
      {
        title: "Workflow Discovery & UX Audits",
        detail:
          "Task analysis and heuristic reviews that surface friction in complex, multi-role workflows.",
      },
      {
        title: "Interactive Prototypes",
        detail:
          "Clickable, high-fidelity Figma prototypes validated with real users before engineering begins.",
      },
      {
        title: "Scalable Design Systems",
        detail:
          "Consistent typography, spacing, color, and component libraries across products.",
      },
      {
        title: "Engineering Handoff",
        detail:
          "Developer-ready specs, states, tokens, and annotated documentation.",
      },
    ],
    outcomes: [
      { value: "WCAG AA", label: "Contrast and accessibility" },
      { value: "2–4 wk", label: "Design sprint" },
      { value: "Tokenized", label: "Design system, dev-ready" },
    ],
    whatYouGet: [
      "UX audit and workflow map",
      "Interactive Figma prototypes",
      "Design system with tokens and components",
      "Annotated engineering handoff",
    ],
    idealFor: [
      "Products with complex, multi-role workflows",
      "Teams without a shared design system",
      "Engineering teams that need ship-ready specs",
    ],
    builtWith: [
      { label: "Figma", logo: "figma" },
      { label: "Blender", logo: "blender" },
      { label: "Adobe XD", logo: "xd" },
      { label: "Illustrator", logo: "illustrator" },
      { label: "Photoshop", logo: "photoshop" },
      { label: "After Effects", logo: "aftereffects" },
      { label: "Sketch", logo: "sketch" },
      { label: "Framer", logo: "framer" },
    ],
  },
  {
    id: "cybersecurity",
    shortLabel: "Security",
    title: "Cybersecurity",
    eyebrow: "Zero-Trust · TLS 1.3 · AES-256",
    overview:
      "Security is engineered into every application, cloud tenant, and data pipeline we touch. We conduct vulnerability assessments, implement zero-trust network controls and end-to-end encryption, and align technical controls with HIPAA, GDPR, POPIA, and ISO 27001 readiness.",
    milestone: "Audit & Hardening",
    engagementModel: "Security Audit, Hardening Sprint, or Ongoing Support",
    ctaLabel: "Get Security",
    icon: "shield",
    accent: "#B91C1C",
    accentHover: "#991B1B",
    accentSoft: "rgba(185, 28, 28, 0.12)",
    capabilities: [
      {
        title: "Vulnerability & Penetration Testing",
        detail:
          "OWASP Top 10 application reviews, API authorization audits, and cloud misconfiguration checks.",
      },
      {
        title: "Zero-Trust Identity & Encryption",
        detail:
          "SSO, least-privilege RBAC, hardened secrets management, and TLS/mTLS everywhere.",
      },
      {
        title: "Compliance Technical Readiness",
        detail:
          "Audit logging, data retention policies, and technical controls supporting ISO 27001, HIPAA, and POPIA.",
      },
      {
        title: "Security Monitoring & Hardening",
        detail:
          "Automated scanning, SIEM-ready logging, and incident-response runbooks.",
      },
    ],
    outcomes: [
      { value: "AES-256", label: "Encryption at rest" },
      { value: "TLS 1.3", label: "With mTLS in transit" },
      { value: "ISO · HIPAA · GDPR", label: "Compliance-aligned controls" },
    ],
    whatYouGet: [
      "Vulnerability and penetration test report",
      "Prioritized remediation plan",
      "Hardened identity, secrets, and encryption",
      "Monitoring, logging, and incident runbooks",
    ],
    idealFor: [
      "Organizations preparing for ISO 27001 or HIPAA readiness",
      "Teams handling personal or clinical data",
      "Products about to launch or scale",
    ],
    builtWith: [
      { label: "Kubernetes", logo: "kubernetes" },
      { label: "Docker", logo: "docker" },
      { label: "Terraform", logo: "terraform" },
      { label: "Microsoft Azure", logo: "azure" },
      { label: "AWS", logo: "aws" },
      { label: "Google Cloud", logo: "gcp" },
      { label: "Rust", logo: "rust" },
      { label: "Python", logo: "python" },
    ],
  },
  {
    id: "data",
    shortLabel: "Data",
    title: "Data Engineering",
    eyebrow: "ELT · Lakehouse · Governance",
    overview:
      "Clean, timely data is the foundation of every analytics dashboard and AI initiative. We design fault-tolerant ingestion pipelines, unified lakehouse architectures, and governed data models that consolidate siloed operational databases into a single trusted source of truth.",
    milestone: "Governed Lakehouse",
    engagementModel: "Data Platform Build or Pipeline Modernization",
    ctaLabel: "Get Data",
    icon: "database",
    accent: "#0F766E",
    accentHover: "#115E59",
    accentSoft: "rgba(15, 118, 110, 0.12)",
    capabilities: [
      {
        title: "Automated ETL / ELT Pipelines",
        detail:
          "Idempotent batch and streaming ingestion with schema validation and retries.",
      },
      {
        title: "Warehouse & Lakehouse Modeling",
        detail:
          "Dimensional and medallion models optimized for BI and ML feature workloads.",
      },
      {
        title: "Data Quality & Lineage Governance",
        detail:
          "Automated checks, PII masking, and column-level lineage across sources.",
      },
      {
        title: "Executive & Clinical BI Integration",
        detail:
          "Governed semantic layers feeding operational dashboards and regulatory reporting.",
      },
    ],
    outcomes: [
      { value: "Single", label: "Trusted source of truth" },
      { value: "PII-masked", label: "Validated before it is used" },
      { value: "End to end", label: "Column-level lineage" },
    ],
    whatYouGet: [
      "Ingestion pipelines with validation and retries",
      "Lakehouse model: bronze, silver, gold",
      "Quality checks, PII masking, and lineage",
      "BI and AI-ready semantic layer",
    ],
    idealFor: [
      "Organizations with siloed operational databases",
      "Executive and clinical reporting teams",
      "Teams preparing data for AI initiatives",
    ],
    builtWith: [
      { label: "Python", logo: "python" },
      { label: "PostgreSQL", logo: "postgresql" },
      { label: "MongoDB", logo: "mongodb" },
      { label: "Redis", logo: "redis" },
      { label: "Microsoft Azure", logo: "azure" },
      { label: "Google Cloud", logo: "gcp" },
      { label: "AWS", logo: "aws" },
      { label: "Docker", logo: "docker" },
    ],
  },
];
