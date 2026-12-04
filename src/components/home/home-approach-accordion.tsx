"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type ApproachStep = {
  number: string;
  title: string;
  description: string;
};

type HomeApproachAccordionProps = {
  steps: ApproachStep[];
};

export function HomeApproachAccordion({ steps }: HomeApproachAccordionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <div className="mt-12 rounded-[1.25rem] bg-[#f0f0e8] p-2 sm:mt-16">
      <ol aria-label="Tahapan pendekatan Pion Digital" className="flex flex-col gap-2 md:flex-row">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          const panelId = `home-approach-step-${step.number}`;

          return (
            <motion.li
              key={step.number}
              layout
              className={`relative flex min-w-0 list-none overflow-hidden rounded-[1rem] md:h-[400px] ${
                isActive ? "min-h-[230px] md:min-h-0" : "min-h-[76px] md:min-h-0"
              }`}
              style={{ flexBasis: 0, flexGrow: isActive ? 3 : 1 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 180, damping: 26 }
              }
            >
              <button
                type="button"
                aria-label={`Phase ${step.number}: ${step.title}. ${step.description}`}
                aria-expanded={isActive}
                aria-controls={isActive ? panelId : undefined}
                onPointerEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`flex w-full flex-1 flex-col px-5 py-5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ed1c2e] md:px-7 md:py-6 ${
                  isActive
                    ? "bg-[#17181d] text-white"
                    : "bg-[#f8f8f2] text-[#101114] hover:bg-white"
                }`}
              >
                <span className="flex w-full items-center justify-between gap-4">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      isActive ? "text-white/70" : "md:hidden"
                    }`}
                  >
                    Phase {step.number}
                  </span>
                  {isActive && (
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      {steps.map((dotStep, dotIndex) => (
                        <span
                          key={dotStep.number}
                          className={`size-1.5 rounded-full ${
                            dotIndex === index ? "bg-[#ed1c2e]" : "bg-white/30"
                          }`}
                        />
                      ))}
                    </span>
                  )}
                </span>

                {!isActive && (
                  <>
                    <span className="mt-2 block text-base font-semibold tracking-[-0.03em] md:hidden">
                      {step.title}
                    </span>
                    <span
                      className="absolute left-1/2 top-[20%] hidden -translate-x-1/2 text-2xl font-semibold tabular-nums tracking-[-0.05em] text-black/65 md:block"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                  </>
                )}

                <AnimatePresence mode="wait" initial={false}>
                  {isActive && (
                    <motion.span
                      key={step.number}
                      id={panelId}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                      transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
                      className="mt-auto block w-full pt-10 text-left"
                    >
                      <span className="flex items-center gap-3">
                        <ArrowRight size={16} aria-hidden="true" />
                        <span className="text-lg font-semibold tracking-[-0.04em] sm:text-xl">
                          {step.title}
                        </span>
                      </span>
                      <span className="mt-3 block max-w-[28rem] text-xs leading-5 text-white/70 sm:text-sm sm:leading-6">
                        {step.description}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
