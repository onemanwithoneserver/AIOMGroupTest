import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import SectionEyebrow from "../components/SectionEyebrow";
import { deliveryProcessHeader, deliverySteps } from "./data";

// Seconds the rail takes to travel from one badge to the next.
const STEP_GAP = 0.4;

export default function DeliveryProcessDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="delivery-process"
      className="hero-surface relative overflow-hidden py-20"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-[#2DD4BF]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.6 }}
          transition={{ duration: 0.45 }}
        >
          <SectionEyebrow className="text-[11.5px] tracking-[0.14em]">
            A clear path from idea to impact
          </SectionEyebrow>
          <h2 className="mt-2 font-display text-[clamp(30px,3vw,40px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {deliveryProcessHeader.title}
          </h2>
        </motion.div>

        <motion.div
          initial={reducedMotion ? "show" : "hidden"}
          animate={reducedMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={{ amount: 0.35 }}
          className="relative mt-11"
        >
          {/* Rail runs between the centres of the first and last badges (12.5% / 87.5% of a 4-column grid). */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-[12.5%] left-[12.5%] h-[2px] -translate-y-1/2 rounded-full bg-[#CBD5E1]/60 dark:bg-slate-700/70"
          >
            <motion.div
              variants={{
                hidden: { scaleX: 0 },
                show: {
                  scaleX: 1,
                  transition: {
                    duration: STEP_GAP * (deliverySteps.length - 1),
                    delay: 0.15,
                    ease: "linear",
                  },
                },
              }}
              className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#3B82F6,#14B8A6)]"
            />
          </div>

          <div className="grid grid-cols-4 gap-5">
            {deliverySteps.map((step, index) => {
              const delay = 0.15 + index * STEP_GAP;

              return (
                <motion.article
                  key={step.number}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, delay: delay + 0.1 },
                    },
                  }}
                  className="group relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 grid h-12 w-12 place-items-center">
                    <motion.span
                      aria-hidden="true"
                      variants={{
                        hidden: { scale: 1, opacity: 0 },
                        show: {
                          scale: [1, 1.9],
                          opacity: [0.45, 0],
                          transition: { duration: 0.9, delay },
                        },
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: step.accent }}
                    />
                    <motion.div
                      variants={{
                        hidden: { scale: 0 },
                        show: {
                          scale: 1,
                          transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 18,
                            delay,
                          },
                        },
                      }}
                      className="grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-white shadow-md transition-transform duration-300 group-hover:scale-110 dark:border-slate-950 dark:bg-slate-900"
                    >
                      <span
                        className="grid h-8 w-8 place-items-center rounded-full font-display text-[13px] font-extrabold"
                        style={{
                          color: step.accent,
                          backgroundColor: `${step.accent}18`,
                        }}
                      >
                        {step.number}
                      </span>
                    </motion.div>
                  </div>
                  <div className="liquid-glass-card relative mt-4 min-h-[128px] w-full rounded-[12px] p-5 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_44px_-14px_rgba(29,78,216,0.28)]">
                    <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                      {step.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mx-auto mt-2 block h-[2px] w-8 rounded-full transition-all duration-300 group-hover:w-14"
                      style={{ backgroundColor: step.accent }}
                    />
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#334155] dark:text-slate-300">
                      {step.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
