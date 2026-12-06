import { useEffect } from "react";
import { contactChannels } from "../../components/data/siteData";
import {
  contactOffices,
  type ContactOfficeLocation,
} from "../../ContactUs/03-LocationsMap/data";
import type { PageView } from "../../components/store/useAppStore";

export interface FloatingContactProps {
  onNavigate?: (page: PageView, hash?: string) => void;
}

export const floatingContactContent = {
  fabLabel: "Contact Us",
  fabAriaLabel: "Open Contact Us dialog with locations, map, and inquiry form",
  dialogBadge: "CONTACT AIOM GROUP",
  dialogTitle: "Connect With Our Global Team",
  dialogSubtitle:
    "Explore our regional offices & map, reach us directly, or send a quick message.",
  fullPageCta: "Full Contact Page",
  responseSla: "Response within 24 business hours · NDA-ready consultations",
};

export const quickDirectChannels = [
  {
    id: "email",
    label: "Email",
    value: contactChannels.email,
    href: `mailto:${contactChannels.email}`,
  },
  {
    id: "my",
    label: "Malaysia HQ",
    value: contactChannels.malaysiaPhone,
    href: `tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`,
  },
  {
    id: "in",
    label: "India Hub",
    value: contactChannels.indiaPhone,
    href: `tel:${contactChannels.indiaPhone.replace(/\s+/g, "")}`,
  },
];

export function useContactDialogLifecycle(
  open: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);
}

export { contactChannels, contactOffices };
export type { ContactOfficeLocation };
