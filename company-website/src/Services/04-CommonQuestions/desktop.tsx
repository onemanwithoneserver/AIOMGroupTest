import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { commonQuestionsHeader, commonQuestionsList } from "./data";

export default function CommonQuestionsDesktop() {
  const [openId, setOpenId] = useState<string | null>(
    commonQuestionsList[0].id
  );
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="common-questions"
      className="bg-white py-20 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[780px] px-6">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(28px,2.8vw,36px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {commonQuestionsHeader.title}
          </h2>
        </ScrollReveal>

        <div className="mt-8 divide-y divide-[#E1E9F5] border-y border-[#E1E9F5] dark:divide-slate-800 dark:border-slate-800">
          {commonQuestionsList.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full cursor-pointer items-center gap-3 py-5 text-left transition-colors hover:text-[#1D4ED8] dark:hover:text-sky-400"
                >
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="inline-flex shrink-0 text-[#1D4ED8] dark:text-sky-400"
                    aria-hidden="true"
                  >
                    <ArrowRightIcon sx={{ fontSize: 20 }} />
                  </motion.span>
                  <span className="font-display text-[16px] font-semibold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-400">
                    {item.question}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-8 text-[14.5px] leading-[1.7] text-[#475569] dark:text-slate-300">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
