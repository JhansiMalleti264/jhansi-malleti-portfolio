"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useReducedMotion } from "@/lib/motion";

type Stage = {
  step: string;
  title: string;
  description: string;
  keywords: string[];
};

const EASE = [0.22, 1, 0.36, 1] as const;

const STAGES: Stage[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understanding the problem, target users, requirements, and project goals.",
    keywords: ["Problem framing", "Stakeholders", "Goals"],
  },
  {
    step: "02",
    title: "Research",
    description:
      "Exploring user needs, competitors, references, and opportunities.",
    keywords: ["User interviews", "Competitive analysis", "Insights"],
  },
  {
    step: "03",
    title: "Define",
    description:
      "Organizing insights, identifying user problems, and planning user flows and information architecture.",
    keywords: ["User flows", "IA", "Problem statement"],
  },
  {
    step: "04",
    title: "Design",
    description:
      "Creating wireframes, visual interfaces, design systems, and interactive prototypes in Figma.",
    keywords: ["Wireframes", "Prototypes", "Design system"],
  },
  {
    step: "05",
    title: "Refine",
    description:
      "Reviewing designs, gathering feedback, testing usability, and improving the overall experience.",
    keywords: ["Usability testing", "Feedback", "Iteration"],
  },
];

export function DesignProcess(): ReactNode {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="design-process" className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex flex-col items-center gap-4 pt-6 pb-10 text-center sm:pt-10 sm:pb-14"
        >
          <h2 className="font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
            Design process
          </h2>
          <p className="max-w-[36ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
            How I move from early discovery to refined, validated experiences.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="rounded-4xl border border-foreground/8 bg-foreground/2 p-4 dark:bg-foreground/4 sm:p-6"
        >
          <ol className="relative flex flex-col gap-2">
            {STAGES.map((stage, index) => {
              const isLast = index === STAGES.length - 1;
              return (
                <motion.li
                  key={stage.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: prefersReducedMotion ? 0 : 0.06 + index * 0.09,
                    ease: EASE,
                  }}
                  className="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 rounded-2xl p-3 transition-colors duration-300 ease-out hover:bg-background/85 sm:p-4"
                >
                  <div className="relative flex justify-center">
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scale: 0.84, opacity: 0 }
                      }
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.5,
                        delay: prefersReducedMotion ? 0 : 0.1 + index * 0.09,
                        ease: EASE,
                      }}
                      className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-background font-mono text-[12px] font-semibold text-foreground/65 transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background group-hover:shadow-sm"
                    >
                      {stage.step}
                    </motion.span>

                    {!isLast ? (
                      <motion.span
                        aria-hidden="true"
                        initial={
                          prefersReducedMotion
                            ? false
                            : { scaleY: 0, opacity: 0 }
                        }
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.55,
                          delay: prefersReducedMotion ? 0 : 0.18 + index * 0.09,
                          ease: EASE,
                        }}
                        style={{ transformOrigin: "top" }}
                        className="pointer-events-none absolute top-10 -bottom-8 left-1/2 w-px -translate-x-1/2 bg-foreground/12 transition-colors duration-300 ease-out group-hover:bg-foreground/30 sm:-bottom-10"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-serif text-[1.35rem] leading-tight font-medium tracking-tight text-foreground transition-transform duration-300 ease-out group-hover:translate-x-0.5 sm:text-[1.5rem]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.6] tracking-tight text-foreground/70 transition-colors duration-300 ease-out group-hover:text-foreground/85 sm:text-[15px]">
                      {stage.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {stage.keywords.map((keyword) => (
                        <li
                          key={keyword}
                          className="rounded-full border border-foreground/8 bg-background px-3 py-1 font-mono text-[11px] tracking-tight text-foreground/60 transition-colors duration-300 ease-out group-hover:border-foreground/15 group-hover:text-foreground/80"
                        >
                          {keyword}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
