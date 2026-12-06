import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Projects } from "@/components/projects/projects";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import { assetPath } from "@/lib/paths";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/tCEOIWD9Phm4lsUhPRZTge/VAYRO-Website?node-id=237-362&t=iWc7FqklioAPUTw7-1";

export const metadata: Metadata = createMetadata({
  title: "VAYRO – Premium Bags E-commerce Experience",
  description:
    "A UI/UX case study for VAYRO, a premium modern bags brand and e-commerce experience designed for everyday routines, work, travel, and adventure.",
  path: "/projects/vayro",
  image: "/VAYRO/project%20cover.webp",
});

type CaseStudyVisual = {
  title: string;
  image: string;
  alt: string;
  width: number;
  height: number;
};

const strategyVisuals: CaseStudyVisual[] = [
  {
    title: "Case Study Cover",
    image: "/VAYRO/CS%2000%20Cover.png",
    alt: "VAYRO UI/UX design case study cover from brand strategy to digital experience",
    width: 2880,
    height: 1634,
  },
  {
    title: "Brand Strategy",
    image: "/VAYRO/CS%2001%20Brand%20Strategy.png",
    alt: "VAYRO Phase 01 brand strategy presentation",
    width: 2880,
    height: 1800,
  },
];

const researchVisuals: CaseStudyVisual[] = [
  {
    title: "Audience & User Understanding",
    image: "/VAYRO/CS%2002%20Audience.png",
    alt: "VAYRO Phase 02 target audience personas and user understanding",
    width: 2880,
    height: 2882,
  },
  {
    title: "Competitor Research",
    image: "/VAYRO/CS%2003%20Competitor%20Research.png",
    alt: "VAYRO Phase 03 competitor research comparing seven bag brands",
    width: 2880,
    height: 3512,
  },
];

const identityVisuals: CaseStudyVisual[] = [
  {
    title: "Moodboard",
    image: "/VAYRO/CS%2004%20Moodboard.png",
    alt: "VAYRO Phase 04 moodboard with lifestyle, material textures, and color direction",
    width: 2880,
    height: 3434,
  },
  {
    title: "Brand Identity Direction",
    image: "/VAYRO/CS%2005%20Brand%20Identity.png",
    alt: "VAYRO Phase 05 brand identity direction, logo variations, typography, and colour palette",
    width: 2880,
    height: 4456,
  },
  {
    title: "Website Goals",
    image: "/VAYRO/CS%2006%20Website%20Goals.png",
    alt: "VAYRO Phase 06 business, user, and experience goals",
    width: 2880,
    height: 3040,
  },
];

const architectureVisuals: CaseStudyVisual[] = [
  {
    title: "Information Architecture",
    image: "/VAYRO/CS%2007%20Sitemap.png",
    alt: "VAYRO Phase 07 website sitemap and information architecture",
    width: 2880,
    height: 2096,
  },
  {
    title: "User Flows",
    image: "/VAYRO/CS%2008%20User%20Flows.png",
    alt: "VAYRO Phase 08 user flows across discovery, shopping, checkout, tracking, and returns",
    width: 2880,
    height: 4140,
  },
  {
    title: "Wireframes",
    image: "/VAYRO/CS%2009%20Wireframes.png",
    alt: "VAYRO Phase 09 low-fidelity wireframes and layout decisions",
    width: 2880,
    height: 5800,
  },
];

const uiVisuals: CaseStudyVisual[] = [
  {
    title: "Visual Direction",
    image: "/VAYRO/CS%2010%20Visual%20Direction.png",
    alt: "VAYRO Phase 10 visual direction and section treatments",
    width: 2880,
    height: 4014,
  },
  {
    title: "Final UI Screens",
    image: "/VAYRO/CS%2011%20UI%20Design.png",
    alt: "VAYRO Phase 11 high-fidelity desktop UI screens for shopping, product, commerce, and account flows",
    width: 2880,
    height: 8566,
  },
  {
    title: "Prototype & Testing",
    image: "/VAYRO/CS%2012%20Prototype%20&%20Testing.png",
    alt: "VAYRO Phase 12 connected interactive prototype overview and key interactions",
    width: 2880,
    height: 3332,
  },
];

const conclusionVisual: CaseStudyVisual = {
  title: "Conclusion & Key Learnings",
  image: "/VAYRO/CS%2013%20Conclusion%20&%20Key%20Learnings.png",
  alt: "VAYRO Phase 13 conclusion and key learnings",
  width: 2880,
  height: 2088,
};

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
  eyebrow,
  title,
  visuals,
  children,
}: {
  eyebrow: string;
  title: string;
  visuals: CaseStudyVisual[];
  children?: ReactNode;
}): ReactNode {
  return (
    <section className="flex flex-col gap-8 sm:gap-10">
      <FadeIn className="flex flex-col gap-3">
        <p className="text-xs font-medium tracking-[0.16em] text-[#2C4B2E] uppercase dark:text-[#DDE5DC]/65">
          {eyebrow}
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
      {children}
    </section>
  );
}

function PrototypeButton(): ReactNode {
  return (
    <a
      href={PROTOTYPE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="focus-ring group inline-flex w-fit items-center gap-2 rounded-xl bg-[#172B20] px-5 py-3 text-sm font-medium text-[#F7F7F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2C4B2E] hover:shadow-md active:translate-y-0 dark:bg-[#DDE5DC] dark:text-[#172B20] dark:hover:bg-white"
    >
      View Prototype
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

export default function VayroCaseStudyPage(): ReactNode {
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
              {/* <div className="border-foreground/10 inline-flex w-fit items-center overflow-hidden rounded-xl border bg-black">
                <Image
                  src={assetPath("/VAYRO/vayro%20logo.png")}
                  alt="VAYRO logo"
                  width={624}
                  height={406}
                  className="h-12 w-auto sm:h-14"
                  priority
                />
              </div> */}
              <p className="text-xs font-medium tracking-[0.16em] text-[#2C4B2E] uppercase dark:text-[#DDE5DC]/65">
                UI/UX Design · Premium Bags E-commerce
              </p>
              <h1 className="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight sm:text-[3.5rem] lg:text-[4.25rem]">
                VAYRO — Premium Bags E-commerce Experience
              </h1>
              <p className="text-foreground/65 max-w-[62ch] text-base leading-relaxed tracking-tight sm:text-lg">
                VAYRO is a premium modern bags brand that brings together
                contemporary style and everyday functionality. The idea was to
                create an e-commerce experience that goes beyond traditional
                product browsing, helping customers discover bags through
                different lifestyles — from city routines and work to travel and
                adventure. The experience combines clean visuals, engaging
                product storytelling, and purposeful interactions.
              </p>
              <PrototypeButton />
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
                  Handled the end-to-end design process, including brand
                  direction, competitor research, user flows, information
                  architecture, and wireframing. Developed the visual design
                  system, designed the e-commerce screens, and worked on
                  interactions and prototyping to create a consistent shopping
                  experience.
                </p>
              </div>
            </div>

            <div className="bg-background overflow-hidden">
              <Image
                src={assetPath("/VAYRO/project%20cover.webp")}
                alt="VAYRO premium bags e-commerce experience cover"
                width={1672}
                height={941}
                sizes="(min-width: 1024px) 1120px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </FadeIn>

        <VisualSection
          eyebrow="VAYRO · Phase 00 – 01"
          title="Brand Strategy & Overview"
          visuals={strategyVisuals}
        />

        <VisualSection
          eyebrow="VAYRO · Phase 02 – 03"
          title="Audience & Competitor Research"
          visuals={researchVisuals}
        />

        <VisualSection
          eyebrow="VAYRO · Phase 04 – 06"
          title="Moodboard, Brand Identity & Website Goals"
          visuals={identityVisuals}
        />

        <VisualSection
          eyebrow="VAYRO · Phase 07 – 09"
          title="Information Architecture, User Flows & Wireframes"
          visuals={architectureVisuals}
        />

        <VisualSection
          eyebrow="VAYRO · Phase 10 – 12"
          title="Visual Direction, Final UI & Prototype"
          visuals={uiVisuals}
        >
          <PrototypeButton />
        </VisualSection>

        <VisualSection
          eyebrow="VAYRO · Phase 13"
          title="Conclusion & Key Learnings"
          visuals={[conclusionVisual]}
        />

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
        excludeProjectId="vayro"
        sectionTitle="More projects"
      />
    </main>
  );
}
