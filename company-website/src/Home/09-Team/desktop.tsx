import { motion } from "motion/react";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import StarIcon from "@mui/icons-material/Star";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CodeIcon from "@mui/icons-material/Code";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { teamHeader, teamMembers, type TeamLeaderItem } from "./data";

function BadgeSymbol({
  icon,
  color,
}: {
  icon: TeamLeaderItem["badgeIcon"];
  color: string;
}) {
  const sx = { fontSize: 16, color };
  switch (icon) {
    case "star":
      return (
        <StarIcon
          sx={sx}
          className="transition-transform duration-300 group-hover:rotate-[36deg] group-hover:scale-115"
          aria-hidden="true"
        />
      );
    case "rocket":
      return (
        <RocketLaunchIcon
          sx={sx}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-12 group-hover:scale-115"
          aria-hidden="true"
        />
      );
    case "code":
      return (
        <CodeIcon
          sx={sx}
          className="transition-transform duration-300 group-hover:scale-120"
          aria-hidden="true"
        />
      );
  }
}

export function TeamSocialButtons() {
  return (
    <div className="mt-auto flex items-center justify-center gap-3 pt-8">
      <a
        href="#contact"
        aria-label="LinkedIn"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0a66c2] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-[0_8px_24px_rgba(10,102,194,0.5)] dark:border-white/15 dark:bg-slate-800"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>

      <a
        href="#contact"
        aria-label="X (Twitter)"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0f172a] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-black hover:bg-black hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:border-white/15 dark:bg-slate-800 dark:text-slate-100"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      <a
        href="#contact"
        aria-label="GitHub"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#181717] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-[#24292e] hover:bg-[#24292e] hover:text-white hover:shadow-[0_8px_24px_rgba(36,41,46,0.5)] dark:border-white/15 dark:bg-slate-800 dark:text-slate-100"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      </a>
    </div>
  );
}

export function TeamDesktop() {
  return (
    <section
      id="team"
      className="border-t border-[#E1E9F5] bg-[#FFFFFF] py-24 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-12 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full bg-[rgba(37,99,235,0.1)] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#2563EB] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_4px_14px_rgba(37,99,235,0.25)]">
            <GroupOutlinedIcon sx={{ fontSize: 17 }} aria-hidden="true" />
            <span>{teamHeader.badge}</span>
          </div>

          <h2 className="mb-4 flex items-center justify-center gap-[15px] font-display text-[3rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <motion.span
              animate={{
                scale: [1, 1.35, 1],
                rotate: [0, 18, 0],
                opacity: [0.55, 1, 0.55],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block text-[1.5rem]"
            >
              ✨
            </motion.span>
            <span>
              {teamHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {teamHeader.titleHighlight}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-x-0 bottom-0 h-[6px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                    backgroundSize: "200% 100%",
                  }}
                />
              </span>
            </span>
            <motion.span
              animate={{
                scale: [1, 1.35, 1],
                rotate: [0, 18, 0],
                opacity: [0.55, 1, 0.55],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.4,
              }}
              className="inline-block text-[1.5rem]"
            >
              ✨
            </motion.span>
          </h2>

          <p className="mx-auto max-w-[660px] text-[17px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {teamHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-7">
          {teamMembers.map((member, idx) => (
            <ScrollReveal key={member.id} delay={idx * 0.1}>
              <motion.article
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  boxShadow: member.hoverShadow,
                }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-[8px] border border-slate-200/85 bg-white px-8 pt-10 pb-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#111827] dark:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
                style={{
                  borderTopWidth: "2px",
                  borderTopColor: member.borderTopColor,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-center scale-x-0 rounded-t-[8px] opacity-0 transition-all duration-400 group-hover:scale-x-100 group-hover:opacity-100"
                  style={{ background: member.topBeamGradient }}
                />

                <div className="relative mx-auto mb-6 h-[110px] w-[110px]">
                  <div
                    className="flex h-full w-full items-center justify-center rounded-full border-4 border-white text-[2.2rem] font-extrabold shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-transform duration-400 group-hover:scale-[1.08] dark:border-[#1f2937]"
                    style={{
                      background: member.avatarBg,
                      color: member.avatarColor,
                    }}
                  >
                    {member.initials}
                  </div>

                  <div className="absolute right-0 bottom-0 flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-transform duration-400 group-hover:scale-120 group-hover:rotate-10 dark:border-[#1f2937] dark:bg-[#1f2937]">
                    <BadgeSymbol icon={member.badgeIcon} color={member.avatarColor} />
                  </div>
                </div>

                <h4 className="mb-2 font-display text-[1.4rem] font-extrabold tracking-[-0.015em] text-[#111827] dark:text-[var(--text)]">
                  {member.name}
                </h4>

                <div
                  className="mb-5 inline-block text-[0.95rem] font-bold transition-all duration-300 group-hover:-translate-y-0.5 group-hover:tracking-[0.04em]"
                  style={{ color: member.avatarColor }}
                >
                  {member.role}
                </div>

                <p className="px-2 text-[0.9rem] leading-[1.65] text-[#4B5563] transition-colors duration-300 group-hover:text-[#111827] dark:text-[var(--text-muted)] dark:group-hover:text-slate-200">
                  {member.bio}
                </p>

                <TeamSocialButtons />
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
