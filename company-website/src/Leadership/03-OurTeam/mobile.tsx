import { useMemo, useState } from "react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ConnectPersonDialog from "../components/ConnectPersonDialog";
import {
  TEAM_DEPARTMENTS,
  ourTeamHeader,
  ourTeamMembers,
  type OurTeamSectionProps,
  type TeamDepartment,
  type TeamDirectoryMember,
} from "./data";

function TeamDirectoryMobileCard({
  member,
  onSelect,
}: {
  member: TeamDirectoryMember;
  onSelect: (member: TeamDirectoryMember) => void;
}) {
  return (
    <article
      onClick={() => onSelect(member)}
      className="flex cursor-pointer flex-col rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[14px] font-extrabold text-white"
            style={{
              background:
                member.accent === "#1D4ED8"
                  ? "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)"
                  : "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
            }}
          >
            {member.initials}
          </div>
          <div>
            <h3 className="font-display text-[15.5px] font-bold leading-snug text-[#0F172A] dark:text-white">
              {member.name}
            </h3>
            <div
              className="text-[12.5px] font-semibold"
              style={{ color: member.accent }}
            >
              {member.role}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(member);
          }}
          aria-label={`Connect with ${member.name}`}
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border border-[#E1E9F5] text-[#475569] dark:border-slate-700 dark:text-slate-300"
        >
          <ArrowOutwardIcon sx={{ fontSize: 13 }} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2.5 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
        {member.specialty}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E1E9F5]/80 pt-2.5 dark:border-slate-800">
        <div className="flex flex-wrap gap-1">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#EEF3FD] px-2 py-0.5 text-[10.5px] font-semibold text-[#1E3A8A] dark:bg-slate-800 dark:text-sky-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
          <LocationOnOutlinedIcon
            sx={{ fontSize: 12, color: member.accent }}
            aria-hidden="true"
          />
          <span>{member.hub}</span>
        </span>
      </div>
    </article>
  );
}

export default function OurTeamMobile({ onNavigate }: OurTeamSectionProps) {
  const [selectedDept, setSelectedDept] = useState<TeamDepartment>("All");
  const [query, setQuery] = useState("");
  const [selectedMember, setSelectedMember] =
    useState<TeamDirectoryMember | null>(null);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ourTeamMembers.filter((m) => {
      const deptMatch =
        selectedDept === "All" || m.department === selectedDept;
      if (!deptMatch) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.handle.toLowerCase().includes(q) ||
        m.hub.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedDept, query]);

  return (
    <section
      id="our-team"
      className="relative border-t border-[#E1E9F5] bg-white py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto px-5">
        <ScrollReveal>
          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {ourTeamHeader.badge}
          </div>
          <h2 className="mt-1.5 font-display text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {ourTeamHeader.titlePrefix}{" "}
            <span className="text-[#1D4ED8] dark:text-sky-400">
              {ourTeamHeader.titleHighlight}
            </span>
          </h2>
        </ScrollReveal>

        <div className="relative mt-5">
          <SearchOutlinedIcon
            sx={{ fontSize: 17 }}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people, role, or hub..."
            aria-label="Search team directory"
            className="h-10 w-full rounded-full border border-[#CBD5E1] bg-[#F7FAFE] pr-3 pl-9 text-[13.5px] text-[#0F172A] outline-none focus:border-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-2">
          {TEAM_DEPARTMENTS.map((dept) => {
            const active = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${
                  active
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5">
          {filteredMembers.map((member) => (
            <TeamDirectoryMobileCard
              key={member.id}
              member={member}
              onSelect={setSelectedMember}
            />
          ))}
        </div>

        <ConnectPersonDialog
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}
