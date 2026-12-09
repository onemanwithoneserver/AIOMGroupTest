import type { Icon3DName } from "../components/ui/Icon3D";
import type { ServiceId } from "../components/store/useAppStore";
import type { TechLogoKey } from "../components/three/TechBrandLogos";

export interface ServiceDetailItem {
  id: ServiceId;
  indexLabel: string;
  shortLabel: string;
  title: string;
  tagline: string;
  summary: string;
  overview: string;
  icon: Icon3DName;
  color: string;
  accentLight: string;
  stageBadge: string;
  stageMetricValue: string;
  stageMetricLabel: string;
  bullets: string[];
  capabilities: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  techStack: {
    label: string;
    logo: TechLogoKey;
    brandColor: string;
  }[];
  engagementModel: string;
  timeline: string;
  idealFor: string;
  outcomes: string[];
}

export const serviceCatalog: ServiceDetailItem[] = [
  {
    id: "software",
    indexLabel: "01",
    shortLabel: "Software",
    title: "Software Development",
    tagline:
      "Scalable enterprise applications built on clean, maintainable architectures.",
    summary:
      "Custom enterprise applications built on modern architectures - highly scalable, impeccably secure, and easily maintainable for long-term growth.",
    overview:
      "We design and engineer mission-critical enterprise systems tailored to your operational workflows. From distributed microservices and legacy modernization to high-throughput API orchestration, our teams deliver clean, well-tested codebases built for multi-year longevity.",
    icon: "code",
    color: "#4F46E5",
    accentLight: "#818CF8",
    stageBadge: "Microservices · ESB · CoE",
    stageMetricValue: "99.9%",
    stageMetricLabel: "Production Uptime",
    bullets: [
      "Microservices Architecture",
      "API Integration",
      "Legacy Modernization",
    ],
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
    deliverables: [
      "System architecture blueprint & API specification",
      "Production-grade backend & frontend repositories",
      "Automated test suites & load benchmark reports",
      "Technical runbooks & handover documentation",
    ],
    techStack: [
      { label: "TypeScript", logo: "typescript", brandColor: "#3178C6" },
      { label: "Spring Boot", logo: "spring", brandColor: "#6DB33F" },
      { label: ".NET Core", logo: "dotnet", brandColor: "#512BD4" },
      { label: "SAP", logo: "sap", brandColor: "#0FAAFF" },
      { label: "PostgreSQL", logo: "postgresql", brandColor: "#336791" },
    ],
    engagementModel: "Dedicated CoE Squad or Fixed-Scope Milestones",
    timeline: "First Release",
    idealFor: "Enterprises replacing legacy monoliths or scaling mission-critical core systems",
    outcomes: [
      "Zero-downtime strangler-fig migrations off brittle legacy stacks",
      "Clean, documented repositories with full client IP handover",
    ],
  },
  {
    id: "ai",
    indexLabel: "02",
    shortLabel: "AI Solutions",
    title: "AI Solutions",
    tagline:
      "Applied machine learning, NLP assistants, and computer vision integrated into real workflows.",
    summary:
      "Machine learning, Natural Language Processing (NLP), computer vision, and generative AI deeply integrated into your core business workflows.",
    overview:
      "Our applied AI practice bridges data science and production software engineering. We build domain-tuned LLM assistants, clinical and enterprise document extraction pipelines, predictive forecasting models, and computer vision inspection systems with strict privacy guardrails.",
    icon: "agent",
    color: "#0D9488",
    accentLight: "#5EEAD4",
    stageBadge: "LLM · Vision · MLOps",
    stageMetricValue: "< 120ms",
    stageMetricLabel: "Inference Latency",
    bullets: [
      "Predictive Analytics",
      "Automated Decision Making",
      "Custom LLM Training",
    ],
    capabilities: [
      {
        title: "Enterprise RAG & Domain Copilots",
        detail:
          "Private retrieval-augmented assistants grounded in verified internal knowledge bases with citations.",
      },
      {
        title: "Predictive & Decision Intelligence",
        detail:
          "Demand forecasting, risk scoring, and operational anomaly models connected to live telemetry.",
      },
      {
        title: "Computer Vision & Sensor Fusion",
        detail:
          "Real-time thermal, optical, and document recognition pipelines deployed at edge or cloud.",
      },
      {
        title: "Model Evaluation & MLOps",
        detail:
          "Continuous drift monitoring, prompt regression harnesses, and role-based access controls.",
      },
    ],
    deliverables: [
      "Trained & benchmarked ML/LLM inference services",
      "Evaluation harness & accuracy baseline report",
      "Human-in-the-loop review interface",
      "Governance, latency & cost telemetry dashboard",
    ],
    techStack: [
      { label: "Python", logo: "python", brandColor: "#3776AB" },
      { label: "PyTorch", logo: "pytorch", brandColor: "#EE4C2C" },
      { label: "TensorFlow", logo: "tensorflow", brandColor: "#FF6F00" },
      { label: "GraphQL", logo: "graphql", brandColor: "#E10098" },
      { label: "PostgreSQL", logo: "postgresql", brandColor: "#336791" },
    ],
    engagementModel: "4-Week PoC Sprint to Production Rollout",
    timeline: "PoC to Production",
    idealFor: "Hospitals, banks, and operations teams automating document & decision workflows",
    outcomes: [
      "Private tenant-isolated inference with auditable source citations",
      "Continuous accuracy evaluation and drift guardrails in production",
    ],
  },
  {
    id: "cloud",
    indexLabel: "03",
    shortLabel: "Cloud",
    title: "Cloud Services",
    tagline:
      "Multi-cloud architecture, resilient Kubernetes operations, and zero-downtime migrations.",
    summary:
      "Comprehensive AWS, Azure, and GCP architecture, seamless cloud migration, resilient DevOps pipelines, and managed 24/7 cloud operations.",
    overview:
      "We architect sovereign, compliant, and cost-efficient cloud foundations across Microsoft Azure, AWS, and Google Cloud. Whether migrating on-premise workloads or scaling multi-region Kubernetes clusters, we bake observability, automation, and security into every layer.",
    icon: "cloud",
    color: "#0284C7",
    accentLight: "#38BDF8",
    stageBadge: "Multi-Cloud · Sovereign K8s",
    stageMetricValue: "24/7",
    stageMetricLabel: "Managed SRE Operations",
    bullets: ["Serverless Computing", "CI/CD Automation", "Cost Optimization"],
    capabilities: [
      {
        title: "Multi-Cloud & Sovereign Infrastructure",
        detail:
          "Landing zones engineered for regional data residency, disaster recovery, and high availability.",
      },
      {
        title: "Kubernetes & Container Platforming",
        detail:
          "Production AKS, EKS, and GKE clusters with GitOps deployments and automated autoscaling.",
      },
      {
        title: "Zero-Downtime Workload Migration",
        detail:
          "Phased database replication, cutover validation, and rollback playbooks.",
      },
      {
        title: "FinOps & Reliability Engineering",
        detail:
          "Right-sizing compute, SLA alerting, and automated backup verification.",
      },
    ],
    deliverables: [
      "Infrastructure-as-Code (IaC) templates",
      "Hardened CI/CD deployment pipelines",
      "Centralized logging, tracing & SLA dashboards",
      "Disaster recovery & failover test report",
    ],
    techStack: [
      { label: "Microsoft Azure", logo: "azure", brandColor: "#0078D4" },
      { label: "AWS", logo: "aws", brandColor: "#FF9900" },
      { label: "Google Cloud", logo: "gcp", brandColor: "#4285F4" },
      { label: "Kubernetes", logo: "kubernetes", brandColor: "#326CE5" },
      { label: "Docker", logo: "docker", brandColor: "#2496ED" },
    ],
    engagementModel: "Cloud Advisory, Migration, or 24/7 Managed SRE",
    timeline: "Landing Zone & Migration",
    idealFor: "Regulated organizations moving to sovereign multi-cloud or Kubernetes",
    outcomes: [
      "Reproducible Terraform infrastructure with automated failover drills",
      "Continuous cost optimization and real-time SLA observability",
    ],
  },
  {
    id: "mobile",
    indexLabel: "04",
    shortLabel: "Mobile",
    title: "Mobile App Development",
    tagline:
      "Responsive iOS, Android, and cross-platform apps built for offline reliability and speed.",
    summary:
      "High-performance native iOS, Android, and cross-platform React Native applications with polished UX and highly robust backend API integrations.",
    overview:
      "We craft mobile products used daily by clinicians, field technicians, students, and enterprise customers. Every app is engineered for fast cold starts, smooth 60fps interactions, biometric authentication, and resilient offline synchronization in low-connectivity environments.",
    icon: "phone",
    color: "#EA580C",
    accentLight: "#FB923C",
    stageBadge: "iOS · Android · Offline-First",
    stageMetricValue: "60fps",
    stageMetricLabel: "Native Fluidity",
    bullets: [
      "Cross-Platform Development",
      "Offline Synchronization",
      "IoT Connectivity",
    ],
    capabilities: [
      {
        title: "React Native & Native Engineering",
        detail:
          "Shared business logic with native hardware bridges for camera, BLE, NFC, and biometrics.",
      },
      {
        title: "Offline-First Local Sync",
        detail:
          "Encrypted local persistence with conflict-free background sync when connectivity returns.",
      },
      {
        title: "Connected IoT & Wearable Integration",
        detail:
          "Low-latency telemetry streaming with medical devices, scanners, and smart gate hardware.",
      },
      {
        title: "Store Release & Crash Monitoring",
        detail:
          "Automated App Store & Play Store pipelines with real-time crash diagnostics.",
      },
    ],
    deliverables: [
      "Signed iOS & Android builds ready for store release",
      "Offline sync engine & push notification service",
      "End-to-end device test matrix report",
      "App store deployment & telemetry setup",
    ],
    techStack: [
      { label: "React Native", logo: "react", brandColor: "#00D8FF" },
      { label: "TypeScript", logo: "typescript", brandColor: "#3178C6" },
      { label: "Node.js", logo: "nodejs", brandColor: "#539E43" },
      { label: "GraphQL", logo: "graphql", brandColor: "#E10098" },
      { label: "AWS", logo: "aws", brandColor: "#FF9900" },
    ],
    engagementModel: "Full-Cycle App Build & Ongoing Release Management",
    timeline: "iOS & Android Launch",
    idealFor: "Clinicians, patient ecosystems, and distributed enterprise field teams",
    outcomes: [
      "Encrypted offline-first workflows with automatic conflict-free sync",
      "Single maintainable codebase with native camera, BLE, and biometric bridges",
    ],
  },
  {
    id: "web",
    indexLabel: "05",
    shortLabel: "Web",
    title: "Web Development",
    tagline:
      "Fast, accessible enterprise portals, real-time dashboards, and multi-tenant SaaS products.",
    summary:
      "Performant web portals, dynamic dashboards, and enterprise SaaS products built with React, Next.js, and modern high-speed tech stacks.",
    overview:
      "From hospital command dashboards to citizen service portals and multi-tenant B2B SaaS platforms, we build accessible, browser-fast web applications backed by strict type safety, role-based access control, and real-time data synchronization.",
    icon: "browser",
    color: "#2563EB",
    accentLight: "#60A5FA",
    stageBadge: "SaaS · PWA · Real-Time",
    stageMetricValue: "< 1.2s",
    stageMetricLabel: "Interactive Load Time",
    bullets: [
      "Progressive Web Apps (PWA)",
      "Real-time Dashboards",
      "E-commerce Solutions",
    ],
    capabilities: [
      {
        title: "Enterprise Portals & SaaS Platforms",
        detail:
          "Multi-tenant web systems with SSO, granular RBAC, and audit-logged workflows.",
      },
      {
        title: "Real-Time Operational Dashboards",
        detail:
          "WebSocket and streaming interfaces built to handle dense clinical and financial datasets cleanly.",
      },
      {
        title: "Performance & Accessibility (WCAG)",
        detail:
          "Optimized bundle splitting, responsive layouts, keyboard navigation, and sub-second TTI.",
      },
      {
        title: "Payment & Gateway Integrations",
        detail:
          "Secure checkout flows, billing portals, and webhook reconciliation.",
      },
    ],
    deliverables: [
      "Responsive React / TypeScript frontend codebase",
      "Role-based auth & multi-tenant portal shell",
      "Lighthouse performance & accessibility audit",
      "Component documentation & deployment pipeline",
    ],
    techStack: [
      { label: "React", logo: "react", brandColor: "#00D8FF" },
      { label: "TypeScript", logo: "typescript", brandColor: "#3178C6" },
      { label: "Node.js", logo: "nodejs", brandColor: "#539E43" },
      { label: "PostgreSQL", logo: "postgresql", brandColor: "#336791" },
      { label: "Docker", logo: "docker", brandColor: "#2496ED" },
    ],
    engagementModel: "Product Engineering Pod or Co-Delivery Team",
    timeline: "Production Portal",
    idealFor: "B2B SaaS products, hospital command centers, and government citizen portals",
    outcomes: [
      "Fast initial loads with modular architecture and strict TypeScript safety",
      "Multi-tenant RBAC, SSO integration, and WCAG-accessible interfaces",
    ],
  },
  {
    id: "uiux",
    indexLabel: "06",
    shortLabel: "UI/UX",
    title: "UI/UX Design",
    tagline:
      "Clear, human-centered design systems and prototypes grounded in real user workflows.",
    summary:
      "Human-centered design systems, intricate low/high-fidelity wireframes, and highly interactive prototypes that boost conversion rates and user delight.",
    overview:
      "We turn complex enterprise workflows into intuitive, low-friction interfaces. Working alongside stakeholders and domain specialists, our designers craft research-backed user journeys, interactive Figma prototypes, and tokenized design systems that engineering teams can ship immediately.",
    icon: "pen",
    color: "#DB2777",
    accentLight: "#F472B6",
    stageBadge: "Design Systems · Prototypes",
    stageMetricValue: "WCAG AA",
    stageMetricLabel: "Accessibility Baseline",
    bullets: [
      "User Research & Testing",
      "Design Systems",
      "Interaction Design",
    ],
    capabilities: [
      {
        title: "Workflow Discovery & UX Audits",
        detail:
          "Task analysis and heuristic reviews to eliminate clicks, errors, and onboarding friction.",
      },
      {
        title: "Interactive Prototypes",
        detail:
          "Clickable high-fidelity flows validated with real users before engineering begins.",
      },
      {
        title: "Scalable Design Systems",
        detail:
          "Consistent typography, spacing, light/dark color tokens, and accessible component libraries.",
      },
      {
        title: "Engineering Handoff",
        detail:
          "Developer-ready specs, states (loading, empty, error), and responsive breakpoint rules.",
      },
    ],
    deliverables: [
      "User journey maps & information architecture",
      "Interactive high-fidelity UI prototype",
      "Documented component library & design tokens",
      "Usability test findings & UX QA review",
    ],
    techStack: [
      { label: "React", logo: "react", brandColor: "#00D8FF" },
      { label: "TypeScript", logo: "typescript", brandColor: "#3178C6" },
      { label: "Node.js", logo: "nodejs", brandColor: "#539E43" },
      { label: "GraphQL", logo: "graphql", brandColor: "#E10098" },
    ],
    engagementModel: "2–4 Week Design Sprint or Embedded Product Design",
    timeline: "Discovery to Design System",
    idealFor: "Teams modernizing dense enterprise software or launching flagship products",
    outcomes: [
      "Validated interactive prototypes before writing production code",
      "Tokenized light/dark component libraries ready for direct engineering handoff",
    ],
  },
  {
    id: "cybersecurity",
    indexLabel: "07",
    shortLabel: "Security",
    title: "Cybersecurity",
    tagline:
      "Proactive threat testing, zero-trust architecture, and compliance-ready engineering.",
    summary:
      "Proactive threat detection, rigorous penetration testing, and compliance-driven security frameworks to safeguard your digital assets against evolving threats.",
    overview:
      "Security is engineered into every application, cloud tenant, and clinical data pipeline we touch. We conduct vulnerability assessments, implement zero-trust network controls and end-to-end encryption, and align technical controls with HIPAA, GDPR, PDPA, and ISO 27001 readiness.",
    icon: "shield",
    color: "#E11D48",
    accentLight: "#FB7185",
    stageBadge: "Zero-Trust · TLS 1.3 · IAM",
    stageMetricValue: "AES-256",
    stageMetricLabel: "Encrypted Vault Standard",
    bullets: [
      "Vulnerability Assessments",
      "Data Encryption",
      "Incident Response",
    ],
    capabilities: [
      {
        title: "Vulnerability & Penetration Testing",
        detail:
          "OWASP Top 10 application reviews, API authorization audits, and cloud posture scanning.",
      },
      {
        title: "Zero-Trust Identity & Encryption",
        detail:
          "TLS 1.3 in transit, KMS-backed encryption at rest, mutual TLS, and least-privilege IAM.",
      },
      {
        title: "Compliance Technical Readiness",
        detail:
          "Audit logging, data retention policies, and access evidence supporting ISO 27001, SOC 2, HIPAA & PDPA.",
      },
      {
        title: "Security Monitoring & Hardening",
        detail:
          "Automated dependency scanning, secret detection, and incident response playbooks.",
      },
    ],
    deliverables: [
      "Prioritized vulnerability & remediation report",
      "Hardened IAM, network & secrets configuration",
      "Compliance control mapping matrix",
      "Incident response & key rotation runbooks",
    ],
    techStack: [
      { label: "Kubernetes", logo: "kubernetes", brandColor: "#326CE5" },
      { label: "Docker", logo: "docker", brandColor: "#2496ED" },
      { label: "Microsoft Azure", logo: "azure", brandColor: "#0078D4" },
      { label: "AWS", logo: "aws", brandColor: "#FF9900" },
      { label: "PyTorch", logo: "pytorch", brandColor: "#EE4C2C" },
    ],
    engagementModel: "Security Audit, Hardening Sprint, or Ongoing AppSec",
    timeline: "Audit & Hardening",
    idealFor: "Healthcare networks, fintechs, and public-sector workloads preparing for audits",
    outcomes: [
      "Prioritized remediation playbooks aligned with ISO 27001, HIPAA, and PDPA",
      "Automated CI/CD security scanning, KMS encryption, and least-privilege IAM",
    ],
  },
  {
    id: "data",
    indexLabel: "08",
    shortLabel: "Data",
    title: "Data Engineering",
    tagline:
      "Reliable ETL/ELT pipelines, governed warehouses, and real-time analytics foundations.",
    summary:
      "Building resilient data pipelines, scalable data lakes, and real-time warehousing solutions that turn raw data into actionable enterprise intelligence.",
    overview:
      "Clean, timely data is the foundation of every analytics dashboard and AI initiative. We design fault-tolerant ingestion pipelines, unified lakehouse architectures, and governed data models that consolidate siloed operational databases into a single trusted source of truth.",
    icon: "database",
    color: "#7C3AED",
    accentLight: "#A78BFA",
    stageBadge: "ELT · Lakehouse · Governance",
    stageMetricValue: "Real-Time",
    stageMetricLabel: "Governed Data Lineage",
    bullets: [
      "ETL / ELT Pipelines",
      "Big Data Processing",
      "Data Governance",
    ],
    capabilities: [
      {
        title: "Automated ETL / ELT Pipelines",
        detail:
          "Idempotent batch and streaming ingestion with schema validation and dead-letter recovery.",
      },
      {
        title: "Warehouse & Lakehouse Modeling",
        detail:
          "Curated silver and gold analytical layers optimized for fast BI and ML feature queries.",
      },
      {
        title: "Data Quality & Lineage Governance",
        detail:
          "Automated freshness checks, PII masking, and full audit lineage across transformations.",
      },
      {
        title: "Executive & Clinical BI Integration",
        detail:
          "Governed semantic metrics feeding operational dashboards and regulatory reporting.",
      },
    ],
    deliverables: [
      "Production ELT pipelines & orchestration workflows",
      "Documented analytical warehouse schema",
      "Automated data quality & alerting monitors",
      "Access governance & PII masking policies",
    ],
    techStack: [
      { label: "Python", logo: "python", brandColor: "#3776AB" },
      { label: "PostgreSQL", logo: "postgresql", brandColor: "#336791" },
      { label: "MongoDB", logo: "mongodb", brandColor: "#47A248" },
      { label: "Microsoft Azure", logo: "azure", brandColor: "#0078D4" },
      { label: "Google Cloud", logo: "gcp", brandColor: "#4285F4" },
    ],
    engagementModel: "Data Platform Build or Pipeline Modernization",
    timeline: "Governed Lakehouse",
    idealFor: "Organizations unifying siloed ERP, EMR, and telemetry data for BI and AI",
    outcomes: [
      "Automated data freshness monitoring, PII masking, and full lineage tracking",
      "Curated analytical gold tables feeding executive dashboards and ML models",
    ],
  },
];

export function getServiceById(id: ServiceId): ServiceDetailItem {
  return serviceCatalog.find((s) => s.id === id) ?? serviceCatalog[0];
}
