import { useState } from "react";
import { motion } from "motion/react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { commonQuestionsList } from "./data";

export default function CommonQuestionAccordion() {
  const [openId, setOpenId] = useState<string | null>(
    commonQuestionsList[0].id
  );
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? "show" : "hidden"}
      animate={reducedMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ amount: 0.2 }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className="liquid-glass-card relative rounded-[14px] p-2 sm:p-3"
    >
      {commonQuestionsList.map((item, index) => {
        const isOpen = openId === item.id;
        const answerId = `service-faq-answer-${item.id}`;
        const questionId = `service-faq-question-${item.id}`;

        return (
          <motion.article
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className={`relative rounded-[10px] transition-colors duration-300 ${isOpen ? "bg-[#1D4ED8]/[0.05] dark:bg-sky-400/[0.07]" : ""
              } ${index < commonQuestionsList.length - 1
                ? "border-b border-[#CBD5E1]/60 dark:border-slate-700/70"
                : ""
              }`}
          >
            {isOpen && (
              <motion.span
                layoutId="faq-active-bar"
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#3B82F6,#14B8A6)]"
              />
            )}
            <button
              id={questionId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={`group flex w-full cursor-pointer items-center gap-3 rounded-[10px] px-3 py-4 text-left transition-all duration-300 sm:px-4 ${isOpen
                ? "text-[#1D4ED8] dark:text-sky-300"
                : "text-[#0F172A] hover:translate-x-1 hover:text-[#1D4ED8] dark:text-white dark:hover:text-sky-300"
                }`}
            >
              <motion.span
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="inline-flex shrink-0 text-[#1D4ED8] dark:text-sky-400"
                aria-hidden="true"
              >
                <ArrowRightIcon sx={{ fontSize: 20 }} />
              </motion.span>
              <span className="font-display text-[14.5px] font-semibold sm:text-[16px]">
                {item.question}
              </span>
            </button>

            <motion.div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
              initial={false}
              animate={
                isOpen
                  ? { opacity: 1, height: "auto" }
                  : { opacity: 0, height: 0 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.28,
                ease: "easeOut",
              }}
              className="overflow-hidden"
            >
              <motion.p
                initial={false}
                animate={isOpen ? { y: 0 } : { y: -8 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.28,
                  delay: isOpen && !reducedMotion ? 0.05 : 0,
                }}
                className="px-3 pb-4 pl-10 text-[13px] leading-[1.65] text-[#334155] sm:px-4 sm:pl-12 sm:text-[14px] dark:text-slate-300"
              >
                {item.answer}
              </motion.p>
            </motion.div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
