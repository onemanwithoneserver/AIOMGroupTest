import ScrollReveal from "../../components/animations/ScrollReveal";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessDesktop() {
  return (
    <section
      id="delivery-process"
      className="border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="max-w-[680px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-400">
            {deliveryProcessHeader.eyebrow}
          </p>
          <h2 className="mt-2.5 font-display text-[clamp(32px,3.3vw,44px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {deliveryProcessHeader.headlineLead}{" "}
            <span className="text-[#1D4ED8] dark:text-sky-400">
              {deliveryProcessHeader.headlineAccent}
            </span>
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#475569] dark:text-slate-300">
            {deliveryProcessHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-4 gap-5">
          {deliverySteps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.06}>
              <article className="h-full rounded-[8px] border border-[#E1E9F5] bg-[#F7FAFE] p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="font-display text-[13px] font-bold text-[#1D4ED8] dark:text-sky-400">
                  {step.number}
                </div>
                <h3 className="mt-3 font-display text-[18px] font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#475569] dark:text-slate-300">
                  {step.desc}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
