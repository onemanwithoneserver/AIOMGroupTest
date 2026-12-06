import ScrollReveal from "../../components/animations/ScrollReveal";
import { leadershipTeam, leaderCardStyles, teamHeader } from "./data";

export function TeamTablet() {
  return (
    <section
      id="team"
      className="py-20 bg-[#FFFFFF]"
      style={{ borderTop: "1px solid #E1E9F5" }}
    >
      <div className="max-w-[1312px] mx-auto px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="text-center max-w-[680px] mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F8FD] border border-[#E1E9F5] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#0F766E]" />
            <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[#0F766E]">
              {teamHeader.badge}
            </span>
          </div>

          <h2 className="text-[clamp(1.85rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-[#111827] leading-[1.15] mb-4">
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

          <p className="text-[16px] text-[#4B5563] leading-[1.6]">
            {teamHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-6">
          {leadershipTeam.map((leader, idx) => {
            const style = leaderCardStyles[leader.accent];

            return (
              <ScrollReveal key={leader.name} delay={idx * 0.08}>
                <div className="h-full rounded-[28px] bg-[#F7FAFE] border border-[#E1E9F5] p-7 flex flex-col items-center text-center transition-colors hover:border-[#BFD3EE]">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center text-white text-[24px] font-bold tracking-[-0.02em] mb-5 ring-4 ring-white shadow-sm"
                    style={{ background: style.avatarBg }}
                  >
                    {leader.initials}
                  </div>

                  <h3 className="text-[19px] font-bold text-[#111827] tracking-[-0.015em] mb-2">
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

                  <p className="text-[14.5px] text-[#4B5563] leading-[1.65]">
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
