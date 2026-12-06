export interface PulseNeXModuleItem {
  label: string;
  color: string;
  icon: "hospital" | "ehr" | "video" | "ai" | "pharmacy" | "lims";
}

export interface PulseNeXEcosystemApp {
  name: string;
  tag: string;
  desc: string;
  image: string;
  imageAlt: string;
  fullWidth?: boolean;
  borderColor: string;
  topBarGradient: string;
  iconBgGradient: string;
  icon: "clinic" | "doc" | "network" | "lock" | "chart";
}

export const pulsenexData = {
  badge: "Flagship Healthcare Platform",
  titlePrefix: "PulseNeX",
  titleGradient: "Healthcare",
  titleSuffix: "Ecosystem",
  subtitle:
    "A fully integrated, HIPAA-compliant, AI-powered digital health platform engineered for hospitals, clinics, and healthcare networks - built to redefine the future of clinical operations and patient care.",
  ctaLabel: "Request a Demo",
  ctaHref: "#contact",
  ecosystemHeading:
    "An ecosystem integrating multiple specialized applications",
  modules: [
    {
      label: "Complete Hospital Management",
      color: "#60A5FA",
      icon: "hospital",
    },
    {
      label: "Next-Gen EHR / EMR",
      color: "#2DD4BF",
      icon: "ehr",
    },
    {
      label: "Integrated Telemedicine",
      color: "#A78BFA",
      icon: "video",
    },
    {
      label: "AI Healthcare Analytics",
      color: "#FB923C",
      icon: "ai",
    },
    {
      label: "Smart Pharmacy Integration",
      color: "#F472B6",
      icon: "pharmacy",
    },
    {
      label: "LIMS & Radiology Sync",
      color: "#FBBF24",
      icon: "lims",
    },
  ] satisfies PulseNeXModuleItem[],
  apps: [
    {
      name: "Medisys",
      tag: "Hospital OS",
      desc: "Comprehensive practice & hospital management - dynamic scheduling, automated billing, and real-time multi-site synchronization.",
      image: "/images/products/medisys.png",
      imageAlt: "Medisys hospital operations dashboard showing multi-site scheduling and billing sync",
      borderColor: "rgba(59, 130, 246, 0.34)",
      topBarGradient:
        "linear-gradient(90deg, #2563eb, #38bdf8, #60a5fa, #2563eb)",
      iconBgGradient: "linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)",
      icon: "clinic",
    },
    {
      name: "EasyDoc",
      tag: "Clinic EMR",
      desc: "Lightweight, intuitive EMR for clinics featuring fast e-prescription capabilities and immediate teleconsultation hooks.",
      image: "/images/products/easydoc.png",
      imageAlt: "EasyDoc clinic EMR workspace with patient vitals, e-prescription, and live teleconsultation",
      borderColor: "rgba(45, 212, 191, 0.34)",
      topBarGradient:
        "linear-gradient(90deg, #0d9488, #2dd4bf, #14b8a6, #0d9488)",
      iconBgGradient: "linear-gradient(135deg, #0d9488 0%, #2dd4bf 100%)",
      icon: "doc",
    },
    {
      name: "LATA Connect",
      tag: "Claims Gateway",
      desc: "Direct insurance gateway integration providing seamless end-to-end medical claim processing and verification.",
      image: "/images/products/lata-connect.png",
      imageAlt: "LATA Connect insurance claims verification pipeline and automated throughput dashboard",
      borderColor: "rgba(167, 139, 250, 0.34)",
      topBarGradient:
        "linear-gradient(90deg, #7c3aed, #c084fc, #a855f7, #7c3aed)",
      iconBgGradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
      icon: "network",
    },
    {
      name: "Medi Vault",
      tag: "Encrypted Vault",
      desc: "Bank-grade secure patient record vaulting with military-level encryption, dynamic consent management, and strict audit trails.",
      image: "/images/products/medi-vault.png",
      imageAlt: "Medi Vault zero-knowledge patient record encryption and dynamic consent controls",
      borderColor: "rgba(251, 146, 60, 0.34)",
      topBarGradient:
        "linear-gradient(90deg, #ea580c, #fb923c, #f97316, #ea580c)",
      iconBgGradient: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
      icon: "lock",
    },
    {
      name: "Insight Health",
      tag: "Predictive BI",
      desc: "Advanced data analytics & population-health insights, customizable clinical dashboards, and AI-driven predictive modeling for better patient outcomes.",
      image: "/images/products/insight-health.png",
      imageAlt: "Insight Health population health analytics dashboard with predictive outcome trends and AI insights",
      fullWidth: true,
      borderColor: "rgba(244, 114, 182, 0.34)",
      topBarGradient:
        "linear-gradient(90deg, #db2777, #f472b6, #ec4899, #db2777)",
      iconBgGradient: "linear-gradient(135deg, #db2777 0%, #ec4899 100%)",
      icon: "chart",
    },
  ] satisfies PulseNeXEcosystemApp[],
};
