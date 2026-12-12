import {
  TechBrandLogo,
  type TechLogoKey,
} from "../../components/three/TechBrandLogos";

export type ShowcaseLogoKey =
  | TechLogoKey
  | "blender"
  | "xd"
  | "illustrator"
  | "photoshop"
  | "aftereffects"
  | "sketch"
  | "framer";

interface ShowcaseTechLogoProps {
  id: ShowcaseLogoKey;
  className?: string;
}

export function ShowcaseTechLogo({
  id,
  className = "h-4 w-4",
}: ShowcaseTechLogoProps) {
  switch (id) {
    case "blender":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path
            d="M27.4 10.6 19.6 4.8a2.3 2.3 0 0 0-3.2.5 2.2 2.2 0 0 0 .5 3.1l5.2 3.8H9.2a2.2 2.2 0 0 0 0 4.4h11l-12.5 9.2a2.3 2.3 0 0 0-.5 3.2 2.3 2.3 0 0 0 3.2.5l6.6-4.8A12.8 12.8 0 0 0 29.6 38c7 0 12.6-5.4 12.6-12.1 0-4.2-2.2-8-5.6-10.2l-9.2-5.1z"
            fill="#F5792A"
          />
          <circle cx="29.6" cy="25.9" r="7.4" fill="#FFFFFF" />
          <circle cx="29.6" cy="25.9" r="4.5" fill="#265787" />
        </svg>
      );

    case "xd":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#470137" />
          <path
            d="M12.5 32.5 18 23.4 12.8 15h4l3.2 5.7 3.2-5.7h3.8l-5.2 8.4 5.5 9.1h-4l-3.5-6.1-3.5 6.1h-3.8zm23.4-18.3v18.3h-3.2v-1.7c-.8 1.2-2.2 2-4 2-3.2 0-5.6-2.5-5.6-6.2 0-3.8 2.4-6.3 5.7-6.3 1.7 0 3 .7 3.7 1.7v-7.8h3.4zm-3.4 12.4c0-2-1.2-3.4-3-3.4s-3 1.4-3 3.4 1.2 3.4 3 3.4 3-1.4 3-3.4z"
            fill="#FF61F6"
          />
        </svg>
      );

    case "illustrator":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#330000" />
          <path
            d="M18.6 15h3.9l6.3 17.5h-3.7l-1.3-3.9h-6.6l-1.3 3.9h-3.6L18.6 15zm-.4 10.6h4.6l-2.3-6.8-2.3 6.8zm13.4-10.7a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zm-1.8 6h3.5v11.6h-3.5V20.9z"
            fill="#FF9A00"
          />
        </svg>
      );

    case "photoshop":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#001E36" />
          <path
            d="M13 15h6.7c4 0 6.5 2.1 6.5 5.6 0 3.6-2.6 5.7-6.6 5.7h-3.1v6.2H13V15zm3.5 8.4h2.9c2 0 3.2-.9 3.2-2.8s-1.2-2.7-3.2-2.7h-2.9v5.5zm10.6 6.2c1.1.7 2.5 1.1 3.9 1.1 1.4 0 2.2-.5 2.2-1.3 0-.8-.7-1.2-2.4-1.7-2.6-.8-4.1-2-4.1-4.1 0-2.4 2-4.1 5.1-4.1 1.7 0 3.1.4 4.1 1l-.9 2.5c-.8-.4-1.9-.8-3-.8-1.3 0-2 .5-2 1.2s.7 1.1 2.4 1.6c2.7.8 4.2 2 4.2 4.2 0 2.5-2 4.2-5.4 4.2-1.8 0-3.6-.5-4.8-1.3l.7-2.5z"
            fill="#31A8FF"
          />
        </svg>
      );

    case "aftereffects":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" rx="9" fill="#00005B" />
          <path
            d="M16.2 15h3.9l6 17.5h-3.6l-1.2-3.9h-6.3l-1.3 3.9H10L16.2 15zm-.3 10.6h4.4l-2.2-6.8-2.2 6.8zm10.7 1.1c0-3.8 2.6-6.4 6.2-6.4 3.5 0 5.8 2.3 5.8 5.9 0 .6-.1 1.2-.2 1.6h-8.5c.3 1.7 1.6 2.6 3.5 2.6 1.4 0 2.6-.4 3.6-1l.9 2.3c-1.2.8-2.8 1.3-4.8 1.3-4.1 0-6.5-2.5-6.5-6.3zm8.8-1.3c-.1-1.5-1-2.6-2.6-2.6s-2.6 1.1-2.9 2.6h5.5z"
            fill="#9999FF"
          />
        </svg>
      );

    case "sketch":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <polygon points="24,6 12,10 6,19 24,42 42,19 36,10" fill="#FDB300" />
          <polygon points="6,19 24,42 15,19" fill="#EA6C00" />
          <polygon points="42,19 24,42 33,19" fill="#EA6C00" />
          <polygon points="15,19 33,19 24,42" fill="#FDAD00" />
          <polygon points="24,6 15,19 33,19" fill="#FDD231" />
          <polygon points="24,6 12,10 15,19" fill="#FEEEB7" />
          <polygon points="24,6 36,10 33,19" fill="#FEEEB7" />
        </svg>
      );

    case "framer":
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M11 6h26v12H24L11 6z" fill="#67E8F9" />
          <path d="M11 18h13l13 12H11V18z" fill="#0099FF" />
          <path d="M11 30h13v12L11 30z" fill="#0055FF" />
        </svg>
      );

    default:
      return <TechBrandLogo id={id} className={className} />;
  }
}
