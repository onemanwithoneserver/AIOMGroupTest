import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import SectionEyebrow from "../components/SectionEyebrow";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessMobile() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="delivery-process"
      className="hero-surface relative overflow-hidden py-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full px-5">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.6 }}
          transition={{ duration: 0.4 }}
        >
          <SectionEyebrow className="text-[10.5px] tracking-[0.13em]">
            A clear path from idea to impact
          </SectionEyebrow>
          <h2 className="mt-2 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {deliveryProcessHeader.title}
          </h2>
        </motion.div>

        <motion.div
          initial={reducedMotion ? "show" : "hidden"}
          animate={reducedMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ amount: 0.15 }}
          className="relative mt-7 space-y-3"
        >
          {/* Rail is centred on the badges: card ml-3 (12px) + badge left -8px + half badge (16px) = 20px. */}
          <motion.div
            aria-hidden="true"
            variants={{
              hidden: { scaleY: 0 },
              show: {
                scaleY: 1,
                transition: { duration: 1.1, ease: "easeInOut" },
              },
            }}
            className="absolute top-5 bottom-5 left-[19px] w-[2px] origin-top rounded-full bg-[linear-gradient(180deg,#3B82F6,#14B8A6)]"
          />
          {deliverySteps.map((step, index) => (
            <motion.article
              key={step.number}
              variants={{
                hidden: { opacity: 0, x: 16 },
                show: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.42, delay: 0.1 + index * 0.22 },
                },
              }}
              className="liquid-glass-card relative ml-3 rounded-[12px] p-4 pl-8"
            >
              <motion.span
                variants={{
                  hidden: { scale: 0 },
                  show: {
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 320,
                      damping: 18,
                      delay: 0.1 + index * 0.22,
                    },
                  },
                }}
                className="absolute top-4 left-[-8px] grid h-8 w-8 place-items-center rounded-full border-[3px] border-white font-display text-[11px] font-extrabold shadow-sm dark:border-slate-950"
                style={{
                  color: step.accent,
                  backgroundColor: `${step.accent}18`,
                }}
              >
                {step.number}
              </motion.span>
              <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[#334155] dark:text-slate-300">
                {step.desc}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
