import { ClinicProIcon } from "../shared";
import { aiDifferentiatorData } from "./data";

export default function AiDifferentiatorMobile() {
  return (
    <section
      id="clinicpro-ai"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {aiDifferentiatorData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[25px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
          {aiDifferentiatorData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {aiDifferentiatorData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 space-y-3">
          {aiDifferentiatorData.capabilities.map((cap) => (
            <div
              key={cap.id}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                style={{ backgroundColor: cap.accent }}
              >
                <ClinicProIcon name={cap.icon} size={18} />
              </span>
              <div>
                <div className="font-display text-[14.5px] font-extrabold text-[#0F172A] dark:text-white">
                  {cap.title}
                </div>
                <p className="mt-1 text-[12px] leading-[1.55] text-[#475569] dark:text-slate-300">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[11.5px] text-[#64748B] dark:text-slate-400">
          {aiDifferentiatorData.disclaimer}
        </p>
      </div>
    </section>
  );
}
