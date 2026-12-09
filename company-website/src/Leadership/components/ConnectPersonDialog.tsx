import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import CloseIcon from "@mui/icons-material/Close";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import type { PageView } from "../../components/store/useAppStore";
import type { TeamDirectoryMember } from "../03-OurTeam/data";

interface ConnectPersonDialogProps {
  member: TeamDirectoryMember | null;
  onClose: () => void;
  onNavigate?: (page: PageView, hash?: string) => void;
}

export default function ConnectPersonDialog({
  member,
  onClose,
  onNavigate,
}: ConnectPersonDialogProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [member, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {member && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-person-title"
          aria-describedby="connect-person-about"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#E1E9F5] bg-white shadow-[0_28px_70px_-16px_rgba(15,23,42,0.35)] dark:border-slate-700 dark:bg-slate-900"
          >
            <div
              aria-hidden="true"
              className="h-1.5 w-full"
              style={{
                background:
                  member.accent === "#1D4ED8"
                    ? "linear-gradient(90deg, #1D4ED8 0%, #38BDF8 100%)"
                    : "linear-gradient(90deg, #0F766E 0%, #2DD4BF 100%)",
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[#E1E9F5] bg-white text-[#475569] transition-colors hover:border-[#1D4ED8]/40 hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
            >
              <CloseIcon sx={{ fontSize: 18 }} aria-hidden="true" />
            </button>

            <div className="p-6 sm:p-7">
              <div className="flex items-start gap-4 pr-8">
                <div
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-[20px] font-extrabold text-white shadow-md ring-4 ring-[#F7FAFE] dark:ring-slate-800"
                  style={{
                    background:
                      member.accent === "#1D4ED8"
                        ? "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)"
                        : "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
                  }}
                >
                  {member.initials}
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <LocationOnOutlinedIcon
                      sx={{ fontSize: 12, color: member.accent }}
                      aria-hidden="true"
                    />
                    <span>{member.hub}</span>
                  </div>
                  <h3
                    id="connect-person-title"
                    className="mt-1.5 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F172A] dark:text-white"
                  >
                    {member.name}
                  </h3>
                  <div
                    className="mt-0.5 text-[14px] font-bold"
                    style={{ color: member.accent }}
                  >
                    {member.role}
                  </div>
                  <div className="mt-0.5 font-mono text-[12px] text-[#64748B] dark:text-slate-400">
                    {member.handle} · {member.department}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E1E9F5] pt-4 dark:border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
                  About {member.name.split(" ")[0]}
                </div>
                <p
                  id="connect-person-about"
                  className="mt-2 text-[14px] leading-[1.68] text-[#334155] dark:text-slate-200"
                >
                  {member.about}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#EEF3FD] px-2.5 py-1 text-[11.5px] font-semibold text-[#1E3A8A] dark:bg-slate-800 dark:text-sky-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E1E9F5] pt-5 dark:border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B] dark:text-slate-400">
                  Connect on Social
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={member.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-[#F7FAFE] px-4 py-3 text-[13.5px] font-bold text-[#0F172A] transition-all hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white dark:border-slate-700 dark:bg-slate-800/90 dark:text-white dark:hover:border-white dark:hover:bg-slate-950"
                  >
                    <span className="flex items-center gap-2.5">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span>GitHub</span>
                    </span>
                    <ArrowOutwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                  </a>

                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-[#F7FAFE] px-4 py-3 text-[13.5px] font-bold text-[#0F172A] transition-all hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:border-slate-700 dark:bg-slate-800/90 dark:text-white dark:hover:border-[#0A66C2] dark:hover:bg-[#0A66C2]"
                  >
                    <span className="flex items-center gap-2.5">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="text-[#0A66C2] transition-colors group-hover:text-white"
                        aria-hidden="true"
                      >
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                      <span>LinkedIn</span>
                    </span>
                    <ArrowOutwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                  </a>
                </div>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate("contact");
                    }}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E1E9F5] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1D4ED8] transition-colors hover:bg-[#F7FAFE] dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-slate-800"
                  >
                    <ForumOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                    <span>Message AIOM Team via Contact</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
