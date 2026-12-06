import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";
import { FadeIn } from "@/components/ui/motion-primitives";
import { Projects } from "@/components/projects/projects";

export const metadata: Metadata = createMetadata({
  title: "Eduprova – Job Board",
  description:
    "A UI/UX case study for the Eduprova Job Board experience, designed to help users discover and explore career opportunities.",
  path: "/projects/eduprova",
  // image: "/eduprova/cover%20image.png",
});

type CaseStudyVisual = {
  title: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

const researchVisuals: CaseStudyVisual[] = [
  {
    title: "Survey",
    image: "/eduprova/survey%20img5.png",
    alt: "Eduprova Job Board survey research",
    width: 2880,
    height: 4220,
  },
  {
    title: "Competitor Analysis",
    image: "/eduprova/competetior%20analysis%20img4.png",
    alt: "Eduprova Job Board competitor analysis",
    width: 2880,
    height: 2882,
  },
  {
    title: "User Personas",
    image: "/eduprova/User%20Personas%20img6.png",
    alt: "Eduprova Job Board user personas",
    width: 2880,
    height: 4724,
  },
  {
    title: "User Pain Points",
    image: "/eduprova/User%20Painpoints%20img7.png",
    alt: "Eduprova Job Board user pain points",
    width: 2880,
    height: 2406,
  },
  {
    title: "Empathy Map",
    image: "/eduprova/Empathy%20Map%20img9.png",
    alt: "Eduprova Job Board empathy map",
    width: 2880,
    height: 3314,
  },
  {
    title: "Key Takeaways",
    image: "/eduprova/Key%20Takeaways%20img14.png",
    alt: "Eduprova Job Board research key takeaways",
    width: 2880,
    height: 2858,
  },
];

const processVisuals: CaseStudyVisual[] = [
  {
    title: "User Flow",
    image: "/eduprova/user%20flow%20img10.png",
    alt: "Eduprova Job Board user flow",
    width: 2880,
    height: 2514,
  },
  {
    title: "Low-fidelity Wireframes",
    image: "/eduprova/Low-fidelity%20img12.png",
    alt: "Eduprova Job Board low-fidelity wireframes",
    width: 2880,
    height: 4422,
  },
  {
    title: "Style Guide",
    image: "/eduprova/Style%20Guide%20img11.png",
    alt: "Eduprova Job Board style guide",
    width: 2880,
    height: 3778,
  },
];

function CaseStudyImage({
  visual,
  priority = false,
}: {
  visual: CaseStudyVisual;
  priority?: boolean;
}): ReactNode {
  return (
    <div className="bg-background overflow-hidden">
      <Image
        src={assetPath(visual.image)}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        sizes="(min-width: 1024px) 1120px, 100vw"
        className="h-auto w-full"
        priority={priority}
      />
    </div>
  );
}

function VisualSection({
  title,
  visuals,
}: {
  title: string;
  visuals: CaseStudyVisual[];
}): ReactNode {
  return (
    <section className="flex flex-col gap-8 sm:gap-10">
      <FadeIn className="flex flex-col gap-3">
        <p className="text-foreground/45 text-xs font-medium tracking-[0.16em] uppercase">
          Eduprova · Job Board
        </p>
        <h2 className="text-foreground font-serif text-[2rem] leading-tight font-medium tracking-tight sm:text-[2.5rem]">
          {title}
        </h2>
      </FadeIn>
      <div className="flex flex-col gap-0">
        {visuals.map((visual) => (
          <CaseStudyImage key={visual.image} visual={visual} />
        ))}
      </div>
    </section>
  );
}

export default function EduprovaCaseStudyPage(): ReactNode {
  const cover: CaseStudyVisual = {
    title: "Eduprova Job Board cover",
    image: "/eduprova/cover%20image.png",
    alt: "Eduprova Job Board cover showing the job search experience",
    width: 1672,
    height: 941,
  };
  const overview: CaseStudyVisual = {
    title: "Project Overview",
    image: "/eduprova/Project%20Overview%20img2.png",
    alt: "Eduprova Job Board project overview",
    width: 2952,
    height: 4220,
  };
  const problem: CaseStudyVisual = {
    title: "Problem Statement",
    image: "/eduprova/Problem%20Statement%20img8.png",
    alt: "Eduprova Job Board problem statement",
    width: 2880,
    height: 1480,
  };
  const caseStudySnapshot: CaseStudyVisual = {
    title: "Job Board Case Study",
    image: "/eduprova/case%20study%20img1.png",
    alt: "Eduprova Job Board case study visual",
    width: 2880,
    height: 1644,
  };
  const timeline: CaseStudyVisual = {
    title: "Project Timeline",
    image: "/eduprova/Project%20Timeline%20img3.png",
    alt: "Eduprova Job Board project timeline",
    width: 2880,
    height: 1562,
  };
  const finalScreens: CaseStudyVisual = {
    title: "Job Board UI Screens",
    image: "/eduprova/ui%20screens%20img13.png",
    alt: "Eduprova Job Board final user interface screens",
    width: 2880,
    height: 17664,
  };
  const footer: CaseStudyVisual = {
    title: "Thank you",
    image: "/eduprova/footer%20img15.png",
    alt: "Eduprova case study thank-you and contact details",
    width: 2880,
    height: 1204,
  };

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto flex w-full max-w-275 flex-col gap-16 px-6 pt-36 pb-0 sm:gap-24 sm:px-10 sm:pt-44">
        <FadeIn className="flex flex-col gap-8">
          <Link
            href="/projects#projects"
            className="focus-ring group text-foreground/65 hover:text-foreground inline-flex w-fit items-center gap-2 rounded-full text-sm font-medium transition-colors"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to Projects
          </Link>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-foreground/45 text-xs font-medium tracking-[0.16em] uppercase">
                UI/UX Design · Job Board
              </p>
              <h1 className="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight sm:text-[3.5rem] lg:text-[4.25rem]">
                Eduprova – Job Board
              </h1>
              <p className="text-foreground/65 max-w-[62ch] text-base leading-relaxed tracking-tight sm:text-lg">
                Eduprova is an AI-powered learning and career development
                platform designed to help students and early professionals build
                skills, explore career opportunities, and move from learning to
                earning through an integrated digital experience.
              </p>
              <a
                href="https://www.figma.com/proto/ePWPHFckYg9EHOsI0luLRy/Job-board?node-id=580-925&t=xMYt9ZjgomKSZWVt-1"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring group bg-foreground text-background inline-flex w-fit items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
              >
                View Prototype
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
            <div className="border-foreground/8 grid gap-4 border-y py-5 sm:grid-cols-2">
              <div>
                <p className="text-foreground/45 text-xs tracking-tight">
                  My role
                </p>
                <p className="text-foreground mt-1 text-sm font-medium">
                  UI/UX Designer
                </p>
              </div>
              <div>
                <p className="text-foreground/45 text-xs tracking-tight">
                  Contribution
                </p>
                <p className="text-foreground/75 mt-1 text-sm leading-relaxed">
                  Designed the Job Board experience to help users discover and
                  explore career opportunities.
                </p>
              </div>
            </div>
            <CaseStudyImage visual={cover} priority />
          </div>
        </FadeIn>

        <section className="flex flex-col gap-8 sm:gap-10">
          {/* <FadeIn className="flex flex-col gap-3">
            <p className="text-foreground/45 text-xs font-medium tracking-[0.16em] uppercase">
              Eduprova · Job Board
            </p>
            <h2 className="text-foreground font-serif text-[2rem] leading-tight font-medium tracking-tight sm:text-[2.5rem]">
              Project Overview
            </h2>
          </FadeIn> */}
          <div className="flex flex-col gap-0">
            <CaseStudyImage visual={caseStudySnapshot} />
            <CaseStudyImage visual={overview} />
            <CaseStudyImage visual={problem} />
            <CaseStudyImage visual={timeline} />
          </div>
        </section>

        <VisualSection
          title="Research & User Understanding"
          visuals={researchVisuals}
        />
        <VisualSection
          title="User Flow, Wireframes & Visual Design"
          visuals={processVisuals}
        />

        <section className="flex flex-col gap-8 sm:gap-10">
          <FadeIn className="flex flex-col gap-3">
            <p className="text-foreground/45 text-xs font-medium tracking-[0.16em] uppercase">
              Eduprova · Job Board
            </p>
            <h2 className="text-foreground font-serif text-[2rem] leading-tight font-medium tracking-tight sm:text-[2.5rem]">
              Final UI Designs
            </h2>
          </FadeIn>
          <FadeIn>
            <CaseStudyImage visual={finalScreens} />
          </FadeIn>
          <a
            href="https://www.figma.com/proto/ePWPHFckYg9EHOsI0luLRy/Job-board?node-id=580-925&t=xMYt9ZjgomKSZWVt-1"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group bg-foreground text-background inline-flex w-fit items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5"
          >
            View Prototype
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <CaseStudyImage visual={footer} />
        </section>

        <div className="border-foreground/8 border-t pt-8">
          <Link
            href="/projects#projects"
            className="focus-ring group text-foreground/65 hover:text-foreground inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to Projects
          </Link>
        </div>
      </article>
      <Projects
        withHeadline
        excludeProjectId="eduprova"
        sectionTitle="More projects"
      />
    </main>
  );
}
