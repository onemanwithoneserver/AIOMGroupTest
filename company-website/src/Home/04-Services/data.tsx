import {
  serviceOfferings,
  type ServiceOffering,
} from "../../components/data/siteData";

export { serviceOfferings };

export const servicesHeader = {
  badge: "OUR SERVICES",
  headlineLead: "End-to-End",
  headlineAccent: "Technology Services",
  subtitle:
    "From initial concept and architectural design to global deployment and maintenance, we cover every dimension of enterprise technology.",
};

export function handleServiceInquiry(
  e: React.MouseEvent<HTMLAnchorElement>,
  serviceTitle: string
) {
  e.preventDefault();
  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
    contactEl.setAttribute("data-selected-service", serviceTitle);
  }
}

export function ServiceOutlineIcon({
  icon,
  color,
}: {
  icon: ServiceOffering["icon"];
  color: string;
}) {
  const shared = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "code":
      return (
        <svg {...shared}>
          <path d="M8 9l-4 3 4 3" />
          <path d="M16 9l4 3-4 3" />
          <path d="M13.5 6l-3 12" />
        </svg>
      );
    case "spark":
      return (
        <svg {...shared}>
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
          <path d="M19 3v3M20.5 4.5h-3M5 17v2.5M6.25 18.25h-2.5" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...shared}>
          <path d="M7.5 18h9.2a4.3 4.3 0 0 0 .8-8.5A5.5 5.5 0 0 0 6.8 11 3.6 3.6 0 0 0 7.5 18z" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M10.5 18h3" />
        </svg>
      );
    case "browser":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18" />
          <path d="M7 6.5h.01M10 6.5h.01" />
        </svg>
      );
    case "pen":
      return (
        <svg {...shared}>
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.6 7.6" />
          <circle cx="11" cy="11" r="1.5" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.7-3.8" />
        </svg>
      );
    case "database":
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      );
  }
}
