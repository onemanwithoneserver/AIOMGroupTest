import { ClinicProIcon } from "../shared";
import { multiBranchData } from "./data";

export default function MultiBranchArchitectureTablet() {
  return (
    <section
      id="clinicpro-multibranch"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {multiBranchData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {multiBranchData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {multiBranchData.titleAccent}
          </span>
        </h2>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {multiBranchData.hierarchy.map((tier) => (
            <div
              key={tier.label}
              className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-white"
              style={{ backgroundColor: tier.color }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/18">
                <ClinicProIcon name={tier.icon} size={16} />
              </span>
              <span className="font-display text-[13px] font-bold">
                {tier.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          {multiBranchData.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-xl text-white"
                style={{ backgroundColor: pillar.accent }}
              >
                <ClinicProIcon name={pillar.icon} size={18} />
              </span>
              <div className="mt-3 font-display text-[15px] font-extrabold text-[#0F172A] dark:text-white">
                {pillar.title}
              </div>
              <p className="mt-1 text-[12.5px] text-[#475569] dark:text-slate-300">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
