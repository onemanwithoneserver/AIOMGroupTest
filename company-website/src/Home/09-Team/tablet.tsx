import { motion } from "motion/react";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import StarIcon from "@mui/icons-material/Star";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CodeIcon from "@mui/icons-material/Code";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { teamHeader, teamMembers, type TeamLeaderItem } from "./data";
import { TeamSocialButtons } from "./desktop";

function BadgeSymbol({
  icon,
  color,
}: {
  icon: TeamLeaderItem["badgeIcon"];
  color: string;
}) {
  const sx = { fontSize: 15, color };
  switch (icon) {
    case "star":
      return <StarIcon sx={sx} aria-hidden="true" />;
    case "rocket":
      return <RocketLaunchIcon sx={sx} aria-hidden="true" />;
    case "code":
      return <CodeIcon sx={sx} aria-hidden="true" />;
  }
}

export function TeamTablet() {
  return (
    <section
      id="team"
      className="border-t border-[#E1E9F5] bg-[#FFFFFF] py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-12 text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-[rgba(37,99,235,0.1)] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#2563EB]">
            <GroupOutlinedIcon sx={{ fontSize: 17 }} aria-hidden="true" />
            <span>{teamHeader.badge}</span>
          </div>

          <h2 className="mb-4 flex items-center justify-center gap-3 font-display text-[2.4rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <span className="text-[1.35rem]">✨</span>
            <span>
              {teamHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {teamHeader.titleHighlight}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[5px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                  }}
                />
              </span>
            </span>
            <span className="text-[1.35rem]">✨</span>
          </h2>

          <p className="mx-auto max-w-[600px] text-[16px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {teamHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-6">
          {teamMembers.map((member, idx) => (
            <ScrollReveal key={member.id} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-[8px] border border-slate-200/85 bg-white px-7 pt-9 pb-7 text-center shadow-[0_10px_30px_rgba(0,0,0,0.04)] dark:border-white/10 dark:bg-[#111827]"
                style={{
                  borderTopWidth: "2px",
                  borderTopColor: member.borderTopColor,
                }}
              >
                <div className="relative mx-auto mb-5 h-[100px] w-[100px]">
                  <div
                    className="flex h-full w-full items-center justify-center rounded-full border-4 border-white text-[2rem] font-extrabold shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:border-[#1f2937]"
                    style={{
                      background: member.avatarBg,
                      color: member.avatarColor,
                    }}
                  >
                    {member.initials}
                  </div>
                  <div className="absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)] dark:border-[#1f2937] dark:bg-[#1f2937]">
                    <BadgeSymbol icon={member.badgeIcon} color={member.avatarColor} />
                  </div>
                </div>

                <h4 className="mb-1.5 font-display text-[1.3rem] font-extrabold tracking-[-0.015em] text-[#111827] dark:text-[var(--text)]">
                  {member.name}
                </h4>

                <div
                  className="mb-4 inline-block text-[0.9rem] font-bold"
                  style={{ color: member.avatarColor }}
                >
                  {member.role}
                </div>

                <p className="text-[0.9rem] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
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
