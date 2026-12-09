export type TechLogoKey =
  | "react"
  | "typescript"
  | "javascript"
  | "python"
  | "java"
  | "go"
  | "rust"
  | "swift"
  | "flutter"
  | "nextjs"
  | "nodejs"
  | "spring"
  | "dotnet"
  | "sap"
  | "azure"
  | "aws"
  | "gcp"
  | "kubernetes"
  | "docker"
  | "terraform"
  | "git"
  | "tensorflow"
  | "pytorch"
  | "postgresql"
  | "redis"
  | "graphql"
  | "mongodb"
  | "figma";

interface TechBrandLogoProps {
  id: TechLogoKey;
  className?: string;
}

export function TechBrandLogo({ id, className = "h-6 w-6" }: TechBrandLogoProps) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="4" fill="#00D8FF" />
          <g fill="none" stroke="#00D8FF" strokeWidth="2.4">
            <ellipse cx="24" cy="24" rx="19" ry="7.4" />
            <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(120 24 24)" />
          </g>
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="7" fill="#3178C6" />
          <path
            d="M12.5 23.5h12.8v3.2h-4.6v12.8h-3.7V26.7h-4.5v-3.2zm14.8 11.7c1 .7 2.4 1.2 4 1.2 1.7 0 2.6-.7 2.6-1.7 0-.9-.7-1.4-2.8-2.1-3-.9-4.5-2.3-4.5-4.6 0-2.7 2.2-4.7 5.7-4.7 1.8 0 3.2.4 4.2.9l-.9 3c-.8-.4-1.9-.8-3.3-.8-1.5 0-2.3.7-2.3 1.5 0 .9.8 1.4 2.9 2.1 2.9 1 4.4 2.4 4.4 4.7 0 2.7-2.1 4.8-6.1 4.8-1.9 0-3.7-.5-4.7-1.2l.8-3.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "python":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M23.8 5c-9.2 0-8.6 4-8.6 4v4.1h8.8v1.2H11.8S6 13.7 6 22.9s5.1 8.8 5.1 8.8h3v-4.2s-.2-5.1 5-5.1h8.6s4.8.1 4.8-4.7V9.9S33.2 5 23.8 5zm-4.8 2.8a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"
            fill="#3776AB"
          />
          <path
            d="M24.2 43c9.2 0 8.6-4 8.6-4v-4.1H24v-1.2h12.2s5.8.6 5.8-8.6-5.1-8.8-5.1-8.8h-3v4.2s.2 5.1-5 5.1h-8.6s-4.8-.1-4.8 4.7v7.8S14.8 43 24.2 43zm4.8-2.8a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M24 4 6.5 14v20L24 44l17.5-10V14L24 4z"
            fill="#539E43"
          />
          <path
            d="M20.2 31.6c-2.6 0-4.2-1.1-4.9-3.1l2.5-1.4c.5 1.1 1.2 1.6 2.3 1.6 1.3 0 1.9-.6 1.9-2V17h3.1v9.7c0 3.1-1.9 4.9-4.9 4.9zm11.6 0c-2.9 0-4.8-1.3-5.4-3.4l2.5-1.5c.6 1.2 1.4 2 2.9 2 1.3 0 2.1-.6 2.1-1.5 0-1-.8-1.4-2.4-2l-.9-.4c-2.4-1-3.8-2.2-3.8-4.5 0-2.3 1.8-4 4.7-4 2 0 3.5.7 4.5 2.4l-2.4 1.5c-.5-.9-1.1-1.3-2.1-1.3-1 0-1.6.6-1.6 1.3 0 .9.6 1.3 2.1 1.9l.9.4c2.8 1.2 4.3 2.3 4.3 4.8 0 2.8-2.2 4.3-5.4 4.3z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "spring":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="#6DB33F" />
          <path
            d="M36.3 13.7c-1.5 2.4-3.6 3.7-6.4 4-4.2.5-8.5 1.3-11.6 4.4-2.8 2.8-3.4 6.7-2 10.3-.5-.4-.9-.8-1.3-1.3-2.3-2.9-2.2-7.5.8-10.7 3.4-3.6 8.3-4.3 12.8-4.8 3.2-.4 5.9-1.1 7.7-1.9zm-2.3 4.8c1 5.6-1.4 12.2-7.2 15.2-4.1 2.1-9.3 1.6-12.5-1.6 2.6-.9 5.5-2.8 8.3-5.6 2.5-2.5 4.4-5.2 6.2-7.4-2.4 2.1-5.1 4.6-8.1 6.7-2.5 1.8-4.8 3-7 3.6 1.6-2.9 4.5-5.7 8.4-6.9 4.1-1.3 8.1-1.9 11.9-4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "dotnet":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="8" fill="#512BD4" />
          <path
            d="M11.8 29.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zm4.3-.3V18.4h2.5l5.1 7.4v-7.4h2.4v11.1h-2.5l-5.1-7.4v7.4h-2.4zm12.3 0V18.4h7.1v2.2h-4.6v2.2h4v2.1h-4v2.4h4.7v2.2h-7.2zm10.6 0v-8.9h-2.9v-2.2h8.4v2.2h-2.9v8.9H39z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "sap":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="4,13 44,13 28,35 4,35" fill="#0FAAFF" />
          <path
            d="M9.6 29.2c-1 0-2-.3-2.7-.7l.7-1.9c.7.4 1.4.6 2 .6.9 0 1.3-.3 1.3-.8 0-.4-.3-.7-1.4-1-1.6-.5-2.5-1.2-2.5-2.6 0-1.6 1.3-2.7 3.2-2.7.9 0 1.8.2 2.4.5l-.6 1.9c-.6-.3-1.2-.4-1.7-.4-.8 0-1.2.3-1.2.7 0 .5.4.7 1.5 1 1.6.5 2.4 1.3 2.4 2.6 0 1.6-1.3 2.8-3.4 2.8zm8.6 0-.5-1.6h-2.7l-.5 1.6H12l2.9-8.9h2.9l2.9 8.9h-2.5zm-1.8-6.4-.8 2.8h1.7l-.9-2.8zm4.9 6.4v-8.9h3.4c2.1 0 3.3 1.1 3.3 3 0 1.9-1.2 3-3.3 3h-1.1v2.9h-2.3zm2.3-4.9h1c.8 0 1.2-.4 1.2-1.1s-.4-1.1-1.2-1.1h-1v2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "azure":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M21 7 8 36h9.2l11-29H21z" fill="#0089D6" />
          <path d="M27.3 14.5 21.5 31l10.3 6.2L41 36 27.3 14.5z" fill="#005BA1" />
          <path d="M16.5 36h24.5l-13.6-5.2-10.9 5.2z" fill="#0078D4" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <text
            x="24"
            y="25.5"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="-0.5"
            className="fill-[#232F3E] dark:fill-white"
          >
            aws
          </text>
          <path
            d="M8.5 30.8c8.8 6.4 20.6 6.7 28.6 1.2"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M34.2 29.4c2.8-.2 4.8.2 5.4.9.6.8-.2 2.9-1.6 5.1-.3-2.1-1.3-4.1-3.8-6z"
            fill="#FF9900"
          />
        </svg>
      );

    case "gcp":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M30.5 16.8A10.2 10.2 0 0 0 14 19.6l4.6 4.6a4.4 4.4 0 0 1 7.6-1.9l4.3-5.5z" fill="#EA4335" />
          <path d="M30.5 16.8l-4.3 5.5A4.4 4.4 0 0 1 28 29h6.8a6.8 6.8 0 0 0-4.3-12.2z" fill="#4285F4" />
          <path d="M14 19.6a7.5 7.5 0 0 0 1.5 14.9h12.5v-5.5H15.5a2 2 0 0 1-.4-4l-1.1-5.4z" fill="#FBBC05" />
          <path d="M22.5 34.5H34.8A6.8 6.8 0 0 0 41.2 26H35a4 4 0 0 1-3.8 3H22.5v5.5z" fill="#34A853" />
          <circle cx="24" cy="24" r="4.2" fill="#FFFFFF" />
        </svg>
      );

    case "kubernetes":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon
            points="24,4 39.5,11.5 43.3,28.4 32.7,42 15.3,42 4.7,28.4 8.5,11.5"
            fill="#326CE5"
          />
          <circle cx="24" cy="24" r="9.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
          <circle cx="24" cy="24" r="3.4" fill="#FFFFFF" />
          <g stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round">
            <line x1="24" y1="10.5" x2="24" y2="20" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(51.4 24 24)" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(102.8 24 24)" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(154.2 24 24)" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(205.7 24 24)" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(257.1 24 24)" />
            <line x1="24" y1="10.5" x2="24" y2="20" transform="rotate(308.5 24 24)" />
          </g>
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <g fill="#2496ED">
            <rect x="21" y="10" width="5" height="4.5" rx="0.6" />
            <rect x="15" y="15.5" width="5" height="4.5" rx="0.6" />
            <rect x="21" y="15.5" width="5" height="4.5" rx="0.6" />
            <rect x="27" y="15.5" width="5" height="4.5" rx="0.6" />
            <rect x="9" y="21" width="5" height="4.5" rx="0.6" />
            <rect x="15" y="21" width="5" height="4.5" rx="0.6" />
            <rect x="21" y="21" width="5" height="4.5" rx="0.6" />
            <rect x="27" y="21" width="5" height="4.5" rx="0.6" />
            <path d="M43 24.4c-1.1-.8-3.6-1-4.8-.6-.3-2.3-2.2-3.9-2.3-4l-.5-.4-.4.5c-.8 1-1.1 2.7-.8 4.2-.8.4-2.1.6-2.9.6H6.2l-.1.6c-.4 3 .5 6.8 3.2 9.4 2.7 2.6 6.7 3.8 11.4 3.8 10.6 0 17.9-4.7 21.1-13.4 1.3 0 2.7 0 3.7-.7l.4-.3-.3-.4c-.4-.4-1.5-.8-2.6-.3z" />
          </g>
          <circle cx="15" cy="31" r="1.3" fill="#FFFFFF" />
        </svg>
      );

    case "tensorflow":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="24,6 7,15.5 7,23.5 19,16.8 19,39 24,42 24,13.5 41,23.2 41,15.5" fill="#FF6F00" />
          <polygon points="24,13.5 24,42 29,39 29,28.5 34.5,31.6 34.5,25.5 29,22.4 29,16.5" fill="#FFA800" />
        </svg>
      );

    case "pytorch":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M35.2 15.8 31.6 19.4a10.8 10.8 0 1 1-15.2 0l7.6-7.6V5L12.7 16.3a16 16 0 1 0 22.5-.5z"
            fill="#EE4C2C"
          />
          <circle cx="30" cy="11.8" r="2.6" fill="#EE4C2C" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M32.2 10.2c-2.8-2.6-6.2-3.3-8.2-2.6-2-.7-5.4 0-8.2 2.6-3.7 3.4-5.4 9.7-3.4 15.6 1.3 3.9 3.6 5.9 5.3 6.2.8.2 1.7-.1 2.2-.8.3 2.5.1 5.6-1 8.4-.4 1 .4 2 1.4 2 1.7 0 3.2-1 4.1-2.5.9-1.6 1.3-3.6 1.4-5.7 1.4.3 2.7 0 3.8-.8 1.5 1.8 3 3.5 4.8 3.5 2.1 0 3.2-1.8 2.8-3.8-.5-2.3-2.5-3.9-4.1-5.4 2.7-5 2-12.5-.9-16.7z"
            fill="#336791"
          />
          <circle cx="19" cy="21" r="1.6" fill="#FFFFFF" />
          <circle cx="29" cy="21" r="1.6" fill="#FFFFFF" />
        </svg>
      );

    case "graphql":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <g fill="none" stroke="#E10098" strokeWidth="2.3">
            <polygon points="24,8 37.9,16 37.9,32 24,40 10.1,32 10.1,16" />
            <polygon points="24,8 37.9,32 10.1,32" />
          </g>
          <g fill="#E10098">
            <circle cx="24" cy="8" r="3" />
            <circle cx="37.9" cy="16" r="3" />
            <circle cx="37.9" cy="32" r="3" />
            <circle cx="24" cy="40" r="3" />
            <circle cx="10.1" cy="32" r="3" />
            <circle cx="10.1" cy="16" r="3" />
          </g>
        </svg>
      );

    case "mongodb":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 5c-.7 2.8-10 9.6-10 20.4 0 7.6 5.8 12.6 9.3 14.3l.7 3.3V5z" fill="#599636" />
          <path d="M24 5v38l.8-3.3c3.4-1.7 9.2-6.7 9.2-14.3C34 14.6 24.7 7.8 24 5z" fill="#6CAC48" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="7" fill="#F7DF1E" />
          <path
            d="M21.2 35.4c0 3-1.8 4.4-4.5 4.4-2.4 0-3.8-1.2-4.6-2.8l2.5-1.5c.5.9 1 1.6 2 1.6 1 0 1.6-.4 1.6-2V23h3v12.4zm7.4 4.4c-3.1 0-5.1-1.5-6-3.4l2.5-1.4c.7 1.1 1.6 1.9 3.2 1.9 1.3 0 2.2-.7 2.2-1.6 0-1.1-.9-1.5-2.4-2.2l-.8-.3c-2.4-1-4-2.3-4-5 0-2.5 1.9-4.4 4.9-4.4 2.1 0 3.7.7 4.8 2.7l-2.6 1.7c-.6-1-1.2-1.4-2.2-1.4-1 0-1.6.6-1.6 1.4 0 1 .6 1.4 2.1 2l.8.4c2.8 1.2 4.4 2.5 4.4 5.2 0 3-2.4 4.4-5.3 4.4z"
            fill="#111827"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M22 19c-2-2.6 3.5-4.4 1.5-8.2M27.5 18c-1.8-2.2 2.8-3.8 1-7"
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M14 23h16v6.5a8 8 0 0 1-16 0V23z"
            fill="#5382A1"
          />
          <path
            d="M30 24.5h3.2a3.3 3.3 0 0 1 0 6.6H30"
            fill="none"
            stroke="#5382A1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M11 39.5c7.5 2 18.5 2 26 0"
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "go":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M5 19h8M7 24h6M4 29h8"
            stroke="#00ADD8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <text
            x="28"
            y="30"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, Inter, system-ui, sans-serif"
            fontWeight="900"
            fontSize="18"
            letterSpacing="-0.8"
            fill="#00ADD8"
          >
            GO
          </text>
        </svg>
      );

    case "rust":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="16.5"
            fill="none"
            stroke="#CE422B"
            strokeWidth="3.5"
            strokeDasharray="5 3.6"
          />
          <circle cx="24" cy="24" r="12.5" fill="#1E293B" />
          <text
            x="24"
            y="29.5"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans, Inter, system-ui, sans-serif"
            fontWeight="900"
            fontSize="17"
            fill="#FFFFFF"
          >
            R
          </text>
        </svg>
      );

    case "swift":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="10" fill="#F05138" />
          <path
            d="M36.5 32.8c-5.4 3.4-12.5 3.4-18.3-.6-2.5-1.7-4.5-3.8-5.9-6.2 3.2 2.2 6.8 3 10.3 2.3-4.6-3.7-7.7-8.7-8.8-13.6 3.5 3.6 7.8 6.4 12.1 7.9-2.8-3.4-4.7-7.3-5.2-11.2 4.1 4.4 8.9 7.8 14.3 9.7 1.3-3.1 1-6.9-.7-10.3 4.8 4.4 6.7 11.4 4.2 17.5 1.1 1.4 1.8 2.9 1.8 4.5-1.4-.5-2.6-.4-3.8 0z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="27,6 9,24 14.8,29.8 38.6,6" fill="#47C5FB" />
          <polygon points="27,22.2 17.7,31.5 23.5,37.3 38.6,22.2" fill="#47C5FB" />
          <polygon points="23.5,37.3 27,40.8 38.6,40.8 29.3,31.5" fill="#00569E" />
          <polygon points="17.7,31.5 23.5,25.7 29.3,31.5 23.5,37.3" fill="#00B5F8" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="#0F172A" />
          <path
            d="M17.5 32V16l17.5 21.5M30.5 16v11"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "redis":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="24,39 7,31.5 24,24 41,31.5" fill="#A41E11" />
          <polygon points="24,32.5 7,25 24,17.5 41,25" fill="#D82C20" />
          <polygon points="24,26 7,18.5 24,11 41,18.5" fill="#EF4444" />
          <circle cx="20" cy="18" r="2.2" fill="#FFFFFF" />
          <polygon points="29,15.5 32,17.5 29,19.5 26,17.5" fill="#FFFFFF" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect
            x="10.5"
            y="10.5"
            width="27"
            height="27"
            rx="4.5"
            transform="rotate(45 24 24)"
            fill="#F05032"
          />
          <path
            d="M19.5 12.5 24 17v14M24 17l6.5 6.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="17" r="2.6" fill="#FFFFFF" />
          <circle cx="24" cy="31" r="2.6" fill="#FFFFFF" />
          <circle cx="30.5" cy="23.5" r="2.6" fill="#FFFFFF" />
        </svg>
      );

    case "terraform":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="8,11 18,16.8 18,28.4 8,22.6" fill="#7B42BC" />
          <polygon points="19.5,17.6 29.5,23.4 29.5,35 19.5,29.2" fill="#7B42BC" />
          <polygon points="19.5,31 29.5,36.8 29.5,43 19.5,37.2" fill="#7B42BC" />
          <polygon points="31,17.6 41,11.8 41,23.4 31,29.2" fill="#5C4EE5" />
        </svg>
      );

    case "figma":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M17.5 8h6.5v10.5h-6.5a5.25 5.25 0 0 1 0-10.5z" fill="#F24E1E" />
          <path d="M24 8h6.5a5.25 5.25 0 0 1 0 10.5H24V8z" fill="#FF7262" />
          <path d="M17.5 18.5H24V29h-6.5a5.25 5.25 0 0 1 0-10.5z" fill="#A259FF" />
          <circle cx="29.25" cy="23.75" r="5.25" fill="#1ABCFE" />
          <path d="M17.5 29H24v5.25a5.25 5.25 0 1 1-6.5-5.25z" fill="#0ACF83" />
        </svg>
      );
  }
}
