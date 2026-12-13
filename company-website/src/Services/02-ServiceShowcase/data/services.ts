import type { Icon3DName } from "../../../components/ui/Icon3D";
import type { PageView, ServiceId } from "../../../components/store/useAppStore";
import type { ShowcaseLogoKey } from "./TechLogo";

export interface ServiceShowcaseProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export interface ShowcaseCapability {
  id: string;
  title: string;
  detail: string;
  signalLabel: string;
  signalMetric: string;
}

export interface ShowcaseOutcome {
  value: string;
  label: string;
}

export interface ShowcaseDeliveryStep {
  phase: string;
  title: string;
  duration: string;
}

export interface ShowcaseIndustryCase {
  sector: string;
  scenario: string;
}

export interface ShowcaseTechItem {
  label: string;
  logo: ShowcaseLogoKey;
}

export interface ShowcaseServiceItem {
  id: ServiceId;
  code: string;
  shortLabel: string;
  title: string;
  eyebrow: string;
  tagline: string;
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
  deliverySteps: ShowcaseDeliveryStep[];
  industryCases: ShowcaseIndustryCase[];
  builtWith: ShowcaseTechItem[];
}

export const showcaseServices: ShowcaseServiceItem[] = [
  {
    id: "software",
    code: "01",
    shortLabel: "Software",
    title: "Software Development",
    eyebrow: "Microservices · ESB · CoE",
    tagline: "Mission-critical enterprise platforms engineered for multi-year longevity.",
    overview:
      "We design and engineer mission-critical enterprise systems tailored to your operational workflows. From distributed microservices and legacy modernization to high-throughput API orchestration, our teams deliver clean, well-tested codebases built for multi-year longevity.",
    milestone: "First Release",
    engagementModel: "Dedicated CoE Squad or Fixed-Scope Milestones",
    ctaLabel: "Get Software",
    icon: "code",
    accent: "#4338CA",
    accentHover: "#3730A3",
    accentSoft: "rgba(67, 56, 202, 0.10)",
    capabilities: [
      {
        id: "microservices",
        title: "Microservices & Distributed Systems",
        detail:
          "Domain-driven services with clear service contracts, event streams, and fault isolation.",
        signalLabel: "Domain Mesh",
        signalMetric: "14 Services · Isolated",
      },
      {
        id: "api-esb",
        title: "Enterprise API & ESB Orchestration",
        detail:
          "Secure REST and GraphQL gateways connecting SAP, ERP, and third-party ecosystems.",
        signalLabel: "SAP + FHIR Bus",
        signalMetric: "12.4k req/sec",
      },
      {
        id: "modernization",
        title: "Legacy System Modernization",
        detail:
          "Incremental strangler-fig migrations from monoliths to cloud-native services with zero downtime.",
        signalLabel: "Strangler Cutover",
        signalMetric: "0s Downtime",
      },
      {
        id: "coe-testing",
        title: "Automated Testing & CoE Governance",
        detail:
          "Unit, integration, and regression test suites integrated into standardized CI/CD workflows.",
        signalLabel: "CI/CD Gate",
        signalMetric: "412 Suites Green",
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
    deliverySteps: [
      { phase: "01", title: "Architecture & Contracts", duration: "Wk 1–2" },
      { phase: "02", title: "Iterative Core Engineering", duration: "Wk 3–8" },
      { phase: "03", title: "Cutover & CoE Handover", duration: "Wk 9+" },
    ],
    industryCases: [
      { sector: "SAP & ERP", scenario: "High-throughput ESB adapters unifying finance & logistics." },
      { sector: "Healthcare FHIR", scenario: "Real-time HL7/FHIR clinical exchange across hospitals." },
      { sector: "Monolith Exit", scenario: "Phased strangler migration without halting operations." },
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
    code: "02",
    shortLabel: "AI Solutions",
    title: "AI Solutions",
    eyebrow: "LLM · Vision · MLOps",
    tagline: "Applied AI assistants, forecasting, and edge vision with strict privacy guardrails.",
    overview:
      "Our applied AI practice bridges data science and production software engineering. We build domain-tuned LLM assistants, clinical and enterprise document extraction pipelines, predictive forecasting models, and computer vision inspection systems with strict privacy guardrails.",
    milestone: "PoC to Production",
    engagementModel: "2–8 Week PoC Sprint or Production Rollout",
    ctaLabel: "Get AI Solutions",
    icon: "agent",
    accent: "#7C3AED",
    accentHover: "#6D28D9",
    accentSoft: "rgba(124, 58, 237, 0.10)",
    capabilities: [
      {
        id: "rag-copilot",
        title: "Enterprise RAG & Domain Copilots",
        detail:
          "Private, retrieval-augmented assistants grounded in your unstructured documents and knowledge bases.",
        signalLabel: "Private RAG",
        signalMetric: "99.1% Grounded",
      },
      {
        id: "predictive",
        title: "Predictive & Decision Intelligence",
        detail:
          "Forecasting, risk scoring, and anomaly models connected to live operational data.",
        signalLabel: "Risk Scoring",
        signalMetric: "14-Day Horizon",
      },
      {
        id: "vision",
        title: "Computer Vision & Sensor Fusion",
        detail:
          "Real-time defect and quality detection across edge devices and cloud pipelines.",
        signalLabel: "Edge Vision",
        signalMetric: "60fps Inspect",
      },
      {
        id: "mlops",
        title: "Model Evaluation & MLOps",
        detail:
          "Continuous drift monitoring, prompt regression testing, and full audit lineage across inference.",
        signalLabel: "Eval Harness",
        signalMetric: "<120ms Latency",
      },
    ],
    outcomes: [
      { value: "<120ms", label: "Inference latency" },
      { value: "Zero", label: "Data leakage by design" },
      { value: "2–8 wk", label: "PoC sprint to rollout path" },
    ],
    whatYouGet: [
      "Scoped proof of concept with agreed success metrics",
      "Assistant or model evaluated on your own data",
      "Evaluation harness and drift monitoring",
      "Production rollout plan with audit lineage",
    ],
    deliverySteps: [
      { phase: "01", title: "Corpus Audit & Eval Metrics", duration: "Wk 1" },
      { phase: "02", title: "PoC Model & Prompt Harness", duration: "Wk 2–4" },
      { phase: "03", title: "VPC Deployment & MLOps", duration: "Wk 5–8" },
    ],
    industryCases: [
      { sector: "Clinical Docs", scenario: "Automated discharge summary & lab triage extraction." },
      { sector: "Operations", scenario: "Demand forecasting and anomaly risk scoring in real time." },
      { sector: "Quality QA", scenario: "Sub-millimeter edge computer vision defect detection." },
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
    code: "03",
    shortLabel: "Cloud",
    title: "Cloud Services",
    eyebrow: "Multi-Cloud · Sovereign · K8s",
    tagline: "Sovereign, compliant, cost-disciplined foundations across Azure, AWS, and GCP.",
    overview:
      "We architect sovereign, compliant, and cost-efficient cloud foundations across Microsoft Azure, AWS, and Google Cloud. Whether migrating on-premise workloads or scaling multi-region Kubernetes clusters, we bake observability, automation, and security into every layer.",
    milestone: "Landing Zone & Migration",
    engagementModel: "Landing Zone Sprint, Migration, or 24/7 Managed SRE",
    ctaLabel: "Get Cloud",
    icon: "cloud",
    accent: "#0284C7",
    accentHover: "#0369A1",
    accentSoft: "rgba(2, 132, 199, 0.10)",
    capabilities: [
      {
        id: "sovereign",
        title: "Multi-Cloud & Sovereign Infrastructure",
        detail:
          "Landing zones engineered for data residency, compliance, disaster recovery, and high availability.",
        signalLabel: "MY / IN / EU",
        signalMetric: "Residency Locked",
      },
      {
        id: "kubernetes",
        title: "Kubernetes & Container Platforms",
        detail:
          "Production AKS, EKS, and GKE clusters with GitOps deployments and autoscaling.",
        signalLabel: "K8s GitOps",
        signalMetric: "3 Regions Active",
      },
      {
        id: "migration",
        title: "Zero-Downtime Workload Migration",
        detail:
          "Phased migration with replication, validation, and automated cutover plans.",
        signalLabel: "Live Replicate",
        signalMetric: "0s Cutover Gap",
      },
      {
        id: "finops",
        title: "FinOps & Reliability Engineering",
        detail:
          "Right-sizing, cost visibility, SLOs, and automated backup and recovery verification.",
        signalLabel: "24/7 SRE",
        signalMetric: "31% Cost Saved",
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
    deliverySteps: [
      { phase: "01", title: "Landing Zone & Policy IaC", duration: "Wk 1–2" },
      { phase: "02", title: "Replication & Cutover Drills", duration: "Wk 3–6" },
      { phase: "03", title: "24/7 SRE & FinOps Tuning", duration: "Ongoing" },
    ],
    industryCases: [
      { sector: "Data Residency", scenario: "In-country sovereign tenants meeting national PDPA rules." },
      { sector: "On-Prem Exit", scenario: "Phased database & ERP lift without customer disruption." },
      { sector: "Always-On SaaS", scenario: "Active-active regional failover with verified RTO/RPO." },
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
    code: "04",
    shortLabel: "Mobile",
    title: "Mobile App Development",
    eyebrow: "iOS · Android · Offline-first",
    tagline: "Fluid 60fps iOS & Android apps engineered for offline resilience and hardware sync.",
    overview:
      "We craft mobile products used daily by clinicians, field technicians, students, and enterprise customers. Every app is engineered for fast cold starts, smooth 60fps interactions, biometric authentication, and resilient offline synchronization in low-connectivity environments.",
    milestone: "iOS & Android Launch",
    engagementModel: "Full-Cycle App Build & Ongoing Release Management",
    ctaLabel: "Get Mobile",
    icon: "phone",
    accent: "#C2410C",
    accentHover: "#9A3412",
    accentSoft: "rgba(194, 65, 12, 0.10)",
    capabilities: [
      {
        id: "native-rn",
        title: "React Native & Native Engineering",
        detail:
          "Shared business logic with native hardware bridges for camera, NFC, and biometrics.",
        signalLabel: "Native Bridge",
        signalMetric: "60fps Locked",
      },
      {
        id: "offline-sync",
        title: "Offline-First Local Sync",
        detail:
          "Resilient local persistence with background sync when connectivity returns.",
        signalLabel: "Local Queue",
        signalMetric: "0 Data Drops",
      },
      {
        id: "iot-ble",
        title: "Connected IoT & Wearable Integration",
        detail:
          "Live device telemetry from BLE sensors, wearables, and field hardware.",
        signalLabel: "BLE / NFC",
        signalMetric: "Live Telemetry",
      },
      {
        id: "store-ops",
        title: "Store Release & Crash Monitoring",
        detail:
          "Automated App Store and Play releases with crash-free session monitoring.",
        signalLabel: "Crash-Free",
        signalMetric: "99.8% Sessions",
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
    deliverySteps: [
      { phase: "01", title: "Prototype & Offline Schema", duration: "Wk 1–2" },
      { phase: "02", title: "iOS / Android & Hardware", duration: "Wk 3–8" },
      { phase: "03", title: "Store QA & Telemetry", duration: "Wk 9–10" },
    ],
    industryCases: [
      { sector: "Field & Clinic", scenario: "Bedside & remote clinician workflows in low signal zones." },
      { sector: "Campus & Retail", scenario: "Fast student and customer apps with biometric login." },
      { sector: "Connected IoT", scenario: "Real-time BLE wearable and diagnostic sensor pairing." },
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
    code: "05",
    shortLabel: "Web",
    title: "Web Development",
    eyebrow: "SaaS · PWA · Real-time",
    tagline: "Browser-fast multi-tenant portals and real-time operational command dashboards.",
    overview:
      "From hospital command dashboards to citizen service portals and multi-tenant B2B SaaS platforms, we build accessible, browser-fast web applications backed by strict type safety, role-based access control, and real-time data synchronization.",
    milestone: "Production Portal",
    engagementModel: "Product Engineering Pod or Fixed Delivery Sprint",
    ctaLabel: "Get Web",
    icon: "browser",
    accent: "#0F766E",
    accentHover: "#115E59",
    accentSoft: "rgba(15, 118, 110, 0.10)",
    capabilities: [
      {
        id: "saas-portals",
        title: "Enterprise Portals & SaaS Platforms",
        detail:
          "Multi-tenant portals with SSO, granular RBAC, and audit logging.",
        signalLabel: "SSO · RBAC",
        signalMetric: "Multi-Tenant",
      },
      {
        id: "realtime-dash",
        title: "Real-Time Operational Dashboards",
        detail:
          "WebSocket and event-driven interfaces built to handle streams of live operational data.",
        signalLabel: "WebSocket Live",
        signalMetric: "Sub-50ms Tick",
      },
      {
        id: "wcag-perf",
        title: "Performance & Accessibility (WCAG)",
        detail:
          "Optimized bundles, code-splitting, responsive layouts, and WCAG 2.2 accessibility.",
        signalLabel: "Core Vitals",
        signalMetric: "<1.2s LCP",
      },
      {
        id: "payments",
        title: "Payment & Gateway Integrations",
        detail:
          "Payment gateways, billing systems, and webhook orchestration with secure integrations.",
        signalLabel: "Billing Engine",
        signalMetric: "Idempotent Webhooks",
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
    deliverySteps: [
      { phase: "01", title: "UX Architecture & Auth", duration: "Wk 1–2" },
      { phase: "02", title: "Type-Safe Frontend & APIs", duration: "Wk 3–7" },
      { phase: "03", title: "WCAG & Performance Audit", duration: "Wk 8" },
    ],
    industryCases: [
      { sector: "Command Centers", scenario: "Live hospital bed, triage, and fleet telemetry portals." },
      { sector: "Public Portals", scenario: "Accessible citizen digital portals handling peak traffic." },
      { sector: "B2B SaaS", scenario: "Tenant-isolated workspaces with custom billing & SSO." },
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
    code: "06",
    shortLabel: "UI/UX",
    title: "UI/UX Design",
    eyebrow: "Design Systems · Prototypes",
    tagline: "Research-backed journeys, Figma prototypes, and tokenized design systems.",
    overview:
      "We turn complex enterprise workflows into intuitive, low-friction interfaces. Working alongside stakeholders and domain specialists, our designers craft research-backed user journeys, interactive Figma prototypes, and tokenized design systems that engineering teams can ship immediately.",
    milestone: "Discovery to Design System",
    engagementModel: "2–4 Week Design Sprint or Embedded Product Design",
    ctaLabel: "Get UI/UX",
    icon: "pen",
    accent: "#BE185D",
    accentHover: "#9D174D",
    accentSoft: "rgba(190, 24, 93, 0.10)",
    capabilities: [
      {
        id: "ux-audit",
        title: "Workflow Discovery & UX Audits",
        detail:
          "Task analysis and heuristic reviews that surface friction in complex, multi-role workflows.",
        signalLabel: "Heuristic Audit",
        signalMetric: "-42% Clicks",
      },
      {
        id: "prototypes",
        title: "Interactive Prototypes",
        detail:
          "Clickable, high-fidelity Figma prototypes validated with real users before engineering begins.",
        signalLabel: "User Tested",
        signalMetric: "Clickable Flows",
      },
      {
        id: "design-systems",
        title: "Scalable Design Systems",
        detail:
          "Consistent typography, spacing, color, and component libraries across products.",
        signalLabel: "Design Tokens",
        signalMetric: "WCAG AA 7.8:1",
      },
      {
        id: "handoff",
        title: "Engineering Handoff",
        detail:
          "Developer-ready specs, states, tokens, and annotated documentation.",
        signalLabel: "Dev Specs",
        signalMetric: "100% Annotated",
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
    deliverySteps: [
      { phase: "01", title: "Workflow Discovery & Audit", duration: "Wk 1" },
      { phase: "02", title: "Prototypes & Usability Tests", duration: "Wk 2–3" },
      { phase: "03", title: "Token Library & Handoff", duration: "Wk 4" },
    ],
    industryCases: [
      { sector: "Complex SaaS", scenario: "Simplifying multi-role clinical and operations workflows." },
      { sector: "Product Suites", scenario: "Unifying 5+ products under one tokenized component system." },
      { sector: "3D & Motion", scenario: "Brand art direction, interactive motion, and 3D visual assets." },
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
    code: "07",
    shortLabel: "Security",
    title: "Cybersecurity",
    eyebrow: "Zero-Trust · TLS 1.3 · AES-256",
    tagline: "Zero-trust identity, penetration hardening, and ISO/HIPAA/GDPR technical readiness.",
    overview:
      "Security is engineered into every application, cloud tenant, and data pipeline we touch. We conduct vulnerability assessments, implement zero-trust network controls and end-to-end encryption, and align technical controls with HIPAA, GDPR, POPIA, and ISO 27001 readiness.",
    milestone: "Audit & Hardening",
    engagementModel: "Security Audit, Hardening Sprint, or Ongoing Support",
    ctaLabel: "Get Security",
    icon: "shield",
    accent: "#B91C1C",
    accentHover: "#991B1B",
    accentSoft: "rgba(185, 28, 28, 0.10)",
    capabilities: [
      {
        id: "pentest",
        title: "Vulnerability & Penetration Testing",
        detail:
          "OWASP Top 10 application reviews, API authorization audits, and cloud misconfiguration checks.",
        signalLabel: "OWASP Audit",
        signalMetric: "0 Critical Left",
      },
      {
        id: "zero-trust",
        title: "Zero-Trust Identity & Encryption",
        detail:
          "SSO, least-privilege RBAC, hardened secrets management, and TLS/mTLS everywhere.",
        signalLabel: "mTLS Vault",
        signalMetric: "AES-256 · TLS 1.3",
      },
      {
        id: "compliance",
        title: "Compliance Technical Readiness",
        detail:
          "Audit logging, data retention policies, and technical controls supporting ISO 27001, HIPAA, and POPIA.",
        signalLabel: "Audit Trail",
        signalMetric: "ISO · HIPAA · GDPR",
      },
      {
        id: "siem",
        title: "Security Monitoring & Hardening",
        detail:
          "Automated scanning, SIEM-ready logging, and incident-response runbooks.",
        signalLabel: "SIEM Watch",
        signalMetric: "24/7 Telemetry",
      },
    ],
    outcomes: [
      { value: "AES-256", label: "Encryption at rest" },
      { value: "TLS 1.3", label: "With mTLS in transit" },
      { value: "ISO · HIPAA", label: "Compliance-aligned controls" },
    ],
    whatYouGet: [
      "Vulnerability and penetration test report",
      "Prioritized remediation plan",
      "Hardened identity, secrets, and encryption",
      "Monitoring, logging, and incident runbooks",
    ],
    deliverySteps: [
      { phase: "01", title: "Threat Model & Pen-Test", duration: "Wk 1–2" },
      { phase: "02", title: "Zero-Trust & Vault Hardening", duration: "Wk 3–4" },
      { phase: "03", title: "SIEM & Compliance Sign-Off", duration: "Wk 5+" },
    ],
    industryCases: [
      { sector: "Audit Readiness", scenario: "Technical controls mapped directly to ISO 27001 & HIPAA." },
      { sector: "Clinical / PII", scenario: "End-to-end encryption and secrets rotation for sensitive data." },
      { sector: "Pre-Launch Gate", scenario: "Pen-testing and API authorization hardening before go-live." },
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
    code: "08",
    shortLabel: "Data",
    title: "Data Engineering",
    eyebrow: "ELT · Lakehouse · Governance",
    tagline: "Fault-tolerant pipelines and governed medallion lakehouses feeding BI and AI.",
    overview:
      "Clean, timely data is the foundation of every analytics dashboard and AI initiative. We design fault-tolerant ingestion pipelines, unified lakehouse architectures, and governed data models that consolidate siloed operational databases into a single trusted source of truth.",
    milestone: "Governed Lakehouse",
    engagementModel: "Data Platform Build or Pipeline Modernization",
    ctaLabel: "Get Data",
    icon: "chart",
    accent: "#0E7490",
    accentHover: "#155E75",
    accentSoft: "rgba(14, 116, 144, 0.10)",
    capabilities: [
      {
        id: "elt",
        title: "Automated ETL / ELT Pipelines",
        detail:
          "Idempotent batch and streaming ingestion with schema validation and retries.",
        signalLabel: "Bronze Ingest",
        signalMetric: "Idempotent Stream",
      },
      {
        id: "lakehouse",
        title: "Warehouse & Lakehouse Modeling",
        detail:
          "Dimensional and medallion models optimized for BI and ML feature workloads.",
        signalLabel: "Medallion",
        signalMetric: "Bronze · Silver · Gold",
      },
      {
        id: "governance",
        title: "Data Quality & Lineage Governance",
        detail:
          "Automated checks, PII masking, and column-level lineage across sources.",
        signalLabel: "PII Masking",
        signalMetric: "100% Column Lineage",
      },
      {
        id: "bi-semantic",
        title: "Executive & Clinical BI Integration",
        detail:
          "Governed semantic layers feeding operational dashboards and regulatory reporting.",
        signalLabel: "Gold Semantic",
        signalMetric: "Single Truth",
      },
    ],
    outcomes: [
      { value: "Single", label: "Trusted source of truth" },
      { value: "PII-masked", label: "Validated before use" },
      { value: "End to end", label: "Column-level lineage" },
    ],
    whatYouGet: [
      "Ingestion pipelines with validation and retries",
      "Lakehouse model: bronze, silver, gold",
      "Quality checks, PII masking, and lineage",
      "BI and AI-ready semantic layer",
    ],
    deliverySteps: [
      { phase: "01", title: "Source Audit & Schemas", duration: "Wk 1–2" },
      { phase: "02", title: "Medallion ELT & PII Rules", duration: "Wk 3–6" },
      { phase: "03", title: "Semantic Layer & BI Rollout", duration: "Wk 7–8" },
    ],
    industryCases: [
      { sector: "Silo Consolidation", scenario: "Merging fragmented ERP, EMR, and CRM databases cleanly." },
      { sector: "Regulatory BI", scenario: "Auditable executive & clinical compliance reporting layers." },
      { sector: "AI Readiness", scenario: "Clean feature tables with automated freshness & quality gates." },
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
