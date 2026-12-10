import type { Icon3DName } from "../../components/ui/Icon3D";
import type { PulseNeXEcosystemApp } from "./data";

interface AppPreviewFrameProps {
  app: PulseNeXEcosystemApp;
  iconName: Icon3DName;
}

function WindowBar({ title, accent }: { title: string; accent: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/8 px-2.5 py-1.5">
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
      </div>
      <span
        className="text-[8px] font-bold tracking-[0.1em] uppercase"
        style={{ color: accent }}
      >
        {title}
      </span>
    </div>
  );
}

function ClinicProPreview() {
  const accent = "#A3E635";
  const columns = [
    { title: "Waiting", count: 7, items: ["A-102 · Fever", "A-105 · Follow-up", "A-109 · Skin"] },
    { title: "In Consult", count: 3, items: ["A-098 · Cardio", "A-101 · ENT"] },
    { title: "Billing", count: 4, items: ["A-091 · Claim ✓", "A-093 · Pending"] },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-[linear-gradient(160deg,#0A1405_0%,#101C08_60%,#0B1606_100%)] text-white select-none">
      <WindowBar title="ClinicPro · OPD Board" accent={accent} />
      <div className="grid flex-1 grid-cols-[1fr_1fr_1fr_0.8fr] gap-1.5 p-2">
        {columns.map((col) => (
          <div
            key={col.title}
            className="flex flex-col gap-1 rounded-[4px] border border-lime-300/12 bg-lime-200/[0.03] p-1.5"
          >
            <div className="flex items-center justify-between text-[7.5px] font-bold text-lime-100">
              <span>{col.title}</span>
              <span
                className="rounded-full px-1.5 text-[7px] text-[#0A1405]"
                style={{ backgroundColor: accent }}
              >
                {col.count}
              </span>
            </div>
            {col.items.map((item) => (
              <div
                key={item}
                className="truncate rounded-[3px] border-l-2 bg-white/[0.05] px-1.5 py-1 text-[7px] text-slate-200"
                style={{ borderColor: accent }}
              >
                {item}
              </div>
            ))}
          </div>
        ))}
        <div className="flex flex-col items-center justify-center gap-1 rounded-[4px] border border-lime-300/12 bg-lime-200/[0.03] p-1.5">
          <div
            className="grid h-11 w-11 place-items-center rounded-full"
            style={{
              background: `conic-gradient(${accent} 0 78%, rgba(255,255,255,0.08) 78% 100%)`,
            }}
          >
            <div className="grid h-8 w-8 place-items-center rounded-full bg-[#0D1807] font-display text-[9px] font-bold text-white">
              78%
            </div>
          </div>
          <span className="text-[7px] text-slate-300">Slots Filled</span>
        </div>
      </div>
    </div>
  );
}

function OrganestPreview() {
  const accent = "#FACC15";
  const children = ["Finance", "Operations", "People", "Legal"];

  return (
    <div className="flex h-full w-full flex-col bg-[linear-gradient(160deg,#171205_0%,#1F1808_60%,#140F04_100%)] text-white select-none">
      <WindowBar title="Organest · Org Map" accent={accent} />
      <div className="relative flex flex-1 flex-col items-center justify-center gap-0 px-3 py-2">
        <div
          className="rounded-[4px] border px-3 py-1 text-[8.5px] font-bold text-[#171205]"
          style={{ backgroundColor: accent, borderColor: accent }}
        >
          Group HQ
        </div>
        <div className="h-2 w-px bg-yellow-300/50" aria-hidden="true" />
        <div className="h-px w-[78%] bg-yellow-300/50" aria-hidden="true" />
        <div className="grid w-full grid-cols-4 gap-1.5 pt-0">
          {children.map((name, idx) => (
            <div key={name} className="flex flex-col items-center">
              <div className="h-2 w-px bg-yellow-300/50" aria-hidden="true" />
              <div className="w-full rounded-[4px] border border-yellow-300/25 bg-yellow-200/[0.06] px-1 py-1 text-center">
                <div className="truncate text-[7.5px] font-bold text-yellow-50">
                  {name}
                </div>
                <div className="mt-0.5 text-[6.5px] text-yellow-200/70">
                  {[12, 28, 9, 6][idx]} units
                </div>
                <div className="mx-auto mt-1 h-0.5 w-4/5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${[88, 72, 94, 65][idx]}%`,
                      backgroundColor: accent,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex w-full items-center justify-between rounded-[4px] border border-yellow-300/15 bg-white/[0.04] px-2 py-1 text-[7px] text-yellow-100/80">
          <span>Pending approvals</span>
          <span className="font-bold" style={{ color: accent }}>
            14
          </span>
        </div>
      </div>
    </div>
  );
}

function EmplosPreview() {
  const accent = "#FB7185";
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const rows = [
    [3, 3, 2, 3, 3, 1, 0],
    [2, 3, 3, 2, 3, 0, 1],
    [3, 2, 3, 3, 2, 1, 1],
    [1, 3, 3, 3, 3, 2, 0],
  ];
  const shade = (v: number) =>
    v === 0
      ? "rgba(255,255,255,0.05)"
      : `rgba(251,113,133,${0.22 + v * 0.22})`;

  return (
    <div className="flex h-full w-full flex-col bg-[linear-gradient(160deg,#16070C_0%,#1F0A12_60%,#12060A_100%)] text-white select-none">
      <WindowBar title="Emplos · Weekly Roster" accent={accent} />
      <div className="grid flex-1 grid-cols-[1.5fr_0.7fr] gap-2 p-2">
        <div className="flex flex-col justify-center gap-1">
          <div className="grid grid-cols-7 gap-1 pl-0 text-center text-[7px] text-rose-200/70">
            {days.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          {rows.map((row, r) => (
            <div key={r} className="grid grid-cols-7 gap-1">
              {row.map((v, c) => (
                <div
                  key={c}
                  className="h-3.5 rounded-[3px]"
                  style={{ backgroundColor: shade(v) }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-[4px] border border-rose-300/15 bg-rose-200/[0.04] p-1.5">
          <div
            className="grid h-12 w-12 place-items-center rounded-full"
            style={{
              background: `conic-gradient(${accent} 0 93%, rgba(255,255,255,0.08) 93% 100%)`,
            }}
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#16070C] font-display text-[9px] font-bold text-white">
              93%
            </div>
          </div>
          <span className="text-[7px] text-rose-100/80">Attendance</span>
          <span
            className="rounded-full px-1.5 py-0.5 text-[6.5px] font-bold text-[#16070C]"
            style={{ backgroundColor: accent }}
          >
            Payroll Ready
          </span>
        </div>
      </div>
    </div>
  );
}

export function AppPreviewFrame({ app }: AppPreviewFrameProps) {
  if (app.name === "ClinicPro") return <ClinicProPreview />;
  if (app.name === "Organest") return <OrganestPreview />;
  return <EmplosPreview />;
}
