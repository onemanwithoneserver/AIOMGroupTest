import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import SectionEyebrow from "../components/SectionEyebrow";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessTablet() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="delivery-process"
      className="hero-surface relative overflow-hidden py-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1040px] px-7">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.6 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow>A clear path from idea to impact</SectionEyebrow>
          <h2 className="mt-2 font-display text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {deliveryProcessHeader.title}
          </h2>
        </motion.div>

        <motion.div
          initial={reducedMotion ? "show" : "hidden"}
          animate={reducedMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ amount: 0.15 }}
          className="mt-8 grid grid-cols-2 gap-4"
        >
          {deliverySteps.map((step, index) => (
            <motion.article
              key={step.number}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, delay: index * 0.12 },
                },
              }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="liquid-glass-card relative rounded-[12px] p-5"
            >
              <div className="flex items-center gap-3">
                <motion.span
                  variants={{
                    hidden: { scale: 0 },
                    show: {
                      scale: 1,
                      transition: {
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: index * 0.12 + 0.1,
                      },
                    },
                  }}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-[13px] font-extrabold"
                  style={{
                    color: step.accent,
                    backgroundColor: `${step.accent}18`,
                  }}
                >
                  {step.number}
                </motion.span>
                <h3 className="font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.65] text-[#334155] dark:text-slate-300">
                {step.desc}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
