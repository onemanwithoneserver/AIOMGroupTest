import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { commonQuestionsHeader, commonQuestionsList } from "./data";

export default function CommonQuestionsTablet() {
  const [openId, setOpenId] = useState<string | null>(
    commonQuestionsList[0].id
  );

  return (
    <section
      id="common-questions"
      className="bg-white py-16 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full max-w-[740px] px-7">
        <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {commonQuestionsHeader.title}
        </h2>

        <div className="mt-7 divide-y divide-[#E1E9F5] border-y border-[#E1E9F5] dark:divide-slate-800 dark:border-slate-800">
          {commonQuestionsList.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full cursor-pointer items-center gap-2.5 py-4.5 text-left"
                >
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="inline-flex shrink-0 text-[#1D4ED8] dark:text-sky-400"
                    aria-hidden="true"
                  >
                    <ArrowRightIcon sx={{ fontSize: 19 }} />
                  </motion.span>
                  <span className="font-display text-[15.5px] font-semibold text-[#0F172A] dark:text-white">
                    {item.question}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pl-7 text-[14px] leading-[1.68] text-[#475569] dark:text-slate-300">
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
