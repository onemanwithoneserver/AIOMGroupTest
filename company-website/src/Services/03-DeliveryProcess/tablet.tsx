import ScrollReveal from "../../components/animations/ScrollReveal";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessTablet() {
  return (
    <section
      id="delivery-process"
      className="border-t border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[1040px] px-7">
        <ScrollReveal className="max-w-[640px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-400">
            {deliveryProcessHeader.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {deliveryProcessHeader.headlineLead}{" "}
            <span className="text-[#1D4ED8] dark:text-sky-400">
              {deliveryProcessHeader.headlineAccent}
            </span>
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.68] text-[#475569] dark:text-slate-300">
            {deliveryProcessHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {deliverySteps.map((step) => (
            <article
              key={step.number}
              className="rounded-[8px] border border-[#E1E9F5] bg-[#F7FAFE] p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="font-display text-[12.5px] font-bold text-[#1D4ED8] dark:text-sky-400">
                {step.number}
              </div>
              <h3 className="mt-2 font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
