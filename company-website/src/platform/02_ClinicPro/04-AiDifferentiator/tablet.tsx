import { ClinicProIcon } from "../shared";
import { aiDifferentiatorData } from "./data";

export default function AiDifferentiatorTablet() {
  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {aiDifferentiatorData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {aiDifferentiatorData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {aiDifferentiatorData.titleAccent}
          </span>
        </h2>
        <p className="mt-2 text-[14.5px] text-[#475569] dark:text-slate-300">
          {aiDifferentiatorData.subtitle}
        </p>

        <div className="mt-7 grid grid-cols-3 gap-4">
          {aiDifferentiatorData.capabilities.map((cap) => (
            <div
              key={cap.id}
              className="rounded-2xl border border-[#E1E9F5] bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-xl text-white"
                style={{ backgroundColor: cap.accent }}
              >
                <ClinicProIcon name={cap.icon} size={20} />
              </span>
              <h3 className="mt-3 font-display text-[15.5px] font-extrabold text-[#0F172A] dark:text-white">
                {cap.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#475569] dark:text-slate-300">
                {cap.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[12px] text-[#64748B] dark:text-slate-400">
          {aiDifferentiatorData.disclaimer}
        </p>
      </div>
    </section>
  );
}
