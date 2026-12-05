import { Code2, Layers, PenTool, Sparkles } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

type SkillGroup = {
  title: string;
  subtitle: string;
  icon: ComponentType<{ className?: string }>;
  colSpanClass: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Design Tools",
    subtitle: "Wireframing, visual craft & interactive prototyping",
    icon: PenTool,
    colSpanClass: "lg:col-span-6",
    items: [
      "Figma",
      "FigJam",
      "Figma Make",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Canva",
    ],
  },
  {
    title: "Design Skills",
    subtitle: "End-to-end UX structure & interface systems",
    icon: Layers,
    colSpanClass: "lg:col-span-6",
    items: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "User Research",
      "User Flows",
      "Design Systems",
      "Responsive Design",
    ],
  },
  {
    title: "Development Knowledge",
    subtitle: "Translating design systems into responsive web code",
    icon: Code2,
    colSpanClass: "lg:col-span-8",
    items: ["HTML", "CSS", "Bootstrap", "WordPress"],
  },
  {
    title: "AI Tools",
    subtitle: "Accelerating ideation & UX exploration",
    icon: Sparkles,
    colSpanClass: "lg:col-span-4",
    items: ["Claude", "Lovable", "Google AI Studio"],
  },
];

export type SkillsProps = {
  withHeadline?: boolean;
};

export function Skills({ withHeadline = false }: SkillsProps): ReactNode {
  const content = (
    <div className="rounded-4xl border border-foreground/5 bg-foreground/2 p-3 sm:p-4 dark:bg-foreground/5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = group.icon;
          return (
            <FadeIn
              key={group.title}
              delay={Math.min(index * 0.06, 0.24)}
              className={group.colSpanClass}
            >
              <div className="group flex h-full flex-col justify-between rounded-3xl border border-foreground/8 bg-background p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-sm sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/2 transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-[16px] font-semibold tracking-tight text-foreground sm:text-[17px]">
                          {group.title}
                        </h3>
                        <p className="text-[13px] tracking-tight text-foreground/55">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[12px] text-foreground/40">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-full border border-foreground/8 bg-foreground/2 px-3.5 py-1.5 text-[14px] tracking-tight text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-background hover:text-foreground dark:bg-foreground/4"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-foreground/35 transition-colors duration-300 group-hover:bg-foreground/65"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );

  if (withHeadline) {
    return (
      <section id="skills" className="relative w-full">
        <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
          <FadeIn className="flex flex-col items-center gap-5 pt-6 pb-10 text-center sm:pt-10 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              Skills &amp; toolkit
            </h2>
            <p className="max-w-[40ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              The skills and tools that shape my design process and help bring ideas to life.
            </p>
          </FadeIn>
          {content}
        </div>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        Skills &amp; toolkit
      </h3>
      {content}
    </div>
  );
}
