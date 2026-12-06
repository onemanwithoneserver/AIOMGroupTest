import ScrollReveal from "../../components/animations/ScrollReveal";
import { leadershipTeam, leaderCardStyles, teamHeader } from "./data";

export function TeamMobile() {
  return (
    <section
      id="team"
      className="py-16 bg-[#FFFFFF]"
      style={{ borderTop: "1px solid #E1E9F5" }}
    >
      <div className="max-w-[1312px] mx-auto px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="text-center max-w-[680px] mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F8FD] border border-[#E1E9F5] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#0F766E]" />
            <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0F766E]">
              {teamHeader.badge}
            </span>
          </div>

          <h2 className="text-[clamp(1.75rem,7vw,2.25rem)] font-bold tracking-[-0.02em] text-[#111827] leading-[1.15] mb-3">
            {teamHeader.titlePrefix}
            <span
              style={{
                background: "linear-gradient(90deg, #1D4ED8, #0D9488)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {teamHeader.titleHighlight}
            </span>
          </h2>

          <p className="text-[15.5px] text-[#4B5563] leading-[1.6]">
            {teamHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5">
          {leadershipTeam.map((leader, idx) => {
            const style = leaderCardStyles[leader.accent];

            return (
              <ScrollReveal key={leader.name} delay={idx * 0.08}>
                <div className="rounded-[24px] bg-[#F7FAFE] border border-[#E1E9F5] p-6 flex flex-col items-center text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white text-[22px] font-bold tracking-[-0.02em] mb-4 ring-4 ring-white shadow-sm"
                    style={{ background: style.avatarBg }}
                  >
                    {leader.initials}
                  </div>

                  <h3 className="text-[18px] font-bold text-[#111827] tracking-[-0.015em] mb-2">
                    {leader.name}
                  </h3>

                  <span
                    className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold mb-4"
                    style={{
                      backgroundColor: style.pillBg,
                      color: style.pillText,
                    }}
                  >
                    {leader.role}
                  </span>

                  <p className="text-[14px] text-[#4B5563] leading-[1.6]">
                    {leader.bio}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
