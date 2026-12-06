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
  title: "NetMirror",
  description:
    "A UI/UX case study for NetMirror, an OTT streaming platform design concept.",
  path: "/projects/netmirror",
  image: "/netmirror/cover.jpg",
});

const visuals = [
  { name: "1.png", width: 2828, height: 1880 },
  { name: "2.png", width: 2840, height: 1400 },
  { name: "3.png", width: 2828, height: 1992 },
  { name: "4.png", width: 2828, height: 6444 },
  { name: "5.png", width: 2828, height: 3640 },
  { name: "6.png", width: 2840, height: 5462 },
  { name: "7.png", width: 2828, height: 2724 },
  { name: "8.png", width: 2832, height: 6608 },
  { name: "9.png", width: 2824, height: 1982 },
  { name: "10.png", width: 2840, height: 1354 },
];

export default function NetMirrorCaseStudyPage(): ReactNode {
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
                UI/UX Design · OTT Platform
              </p>
              <h1 className="text-foreground font-serif text-[2.75rem] leading-[1.05] font-medium tracking-tight sm:text-[3.5rem] lg:text-[4.25rem]">
                NetMirror
              </h1>
              <p className="text-foreground/65 max-w-[62ch] text-base leading-relaxed tracking-tight sm:text-lg">
                An OTT streaming platform UI/UX concept that brings movies and
                entertainment content together in a unified digital experience,
                with a focus on intuitive discovery and immersive browsing.
              </p>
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
                  Designed the platform interface, visual direction, screen
                  layouts, navigation, and content discovery experience.
                </p>
              </div>
            </div>
            <div className="bg-background overflow-hidden">
              <Image
                src={assetPath("/netmirror/cover.jpg")}
                alt="NetMirror OTT platform project cover"
                width={1200}
                height={675}
                sizes="(min-width: 1024px) 1120px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </FadeIn>

        <section className="flex flex-col gap-8 sm:gap-10">
          <FadeIn className="flex flex-col gap-3">
            <p className="text-foreground/45 text-xs font-medium tracking-[0.16em] uppercase">
              NetMirror · OTT Platform
            </p>
            <h2 className="text-foreground font-serif text-[2rem] leading-tight font-medium tracking-tight sm:text-[2.5rem]">
              Final UI Screens
            </h2>
          </FadeIn>
          <div className="flex flex-col gap-0">
            {visuals.map((visual, index) => (
              <div key={visual.name} className="overflow-hidden">
                <Image
                  src={assetPath(`/netmirror/${visual.name}`)}
                  alt={`NetMirror project design visual ${index + 1}`}
                  width={visual.width}
                  height={visual.height}
                  sizes="(min-width: 1024px) 1120px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
          <a
            href="https://www.figma.com/proto/9hnKjCoTrSQUfKlaDXxOk4/netmirror?node-id=1-2&t=5NgZhZ7Xcz88JQkz-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2"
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
        excludeProjectId="netmirror"
        sectionTitle="More projects"
      />
    </main>
  );
}
