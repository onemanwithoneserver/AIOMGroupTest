import { useState } from "react";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

export default function EcosystemTablet() {
  const [role, setRole] = useState<"farmers" | "consumers">("farmers");
  const list =
    role === "farmers"
      ? ecosystemData.farmerCapabilities
      : ecosystemData.consumerCapabilities;
  const accent = role === "farmers" ? "#0F766E" : "#1D4ED8";

  return (
    <section
      id="organnest-ecosystem"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full max-w-[960px] px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[540px]">
            <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
              {ecosystemData.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
              {ecosystemData.titleStart}
              <span className="text-[#1D4ED8]">{ecosystemData.titleAccent}</span>
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
            <button
              type="button"
              onClick={() => setRole("farmers")}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${
                role === "farmers"
                  ? "bg-[#0F766E] text-white"
                  : "text-[#475569] dark:text-[var(--text-muted)]"
              }`}
            >
              For Farmers
            </button>
            <button
              type="button"
              onClick={() => setRole("consumers")}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold ${
                role === "consumers"
                  ? "bg-[#1D4ED8] text-white"
                  : "text-[#475569] dark:text-[var(--text-muted)]"
              }`}
            >
              For Consumers
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          {list.map((cap) => (
            <div
              key={cap.title}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: accent }}
              >
                <OrganNestIcon name={cap.icon} size={18} />
              </span>
              <div>
                <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {cap.title}
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] dark:text-[var(--text-muted)]">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
