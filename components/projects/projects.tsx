import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  ShoppingBag,
  Tv,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { DottedPattern } from "@/components/ui/dotted-pattern";
import { FadeIn } from "@/components/ui/motion-primitives";
import { assetPath } from "@/lib/paths";

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image?: string;
  imageAlt: string;
  href?: string;
};

const PROJECTS: Project[] = [
  {
    id: "vayro",
    icon: ShoppingBag,
    iconLabel: "VAYRO",
    title: "Premium Bags E-commerce Experience",
    description:
      "Designed an end-to-end luxury bags e-commerce experience helping customers discover bags through city, work, travel, and adventure lifestyles.",
    meta: "UI/UX Design & Branding",
    imageRatio: 1672 / 941,
    image: "/VAYRO/project%20cover.webp",
    imageAlt: "VAYRO premium bags e-commerce and branding case study cover",
    href: "/projects/vayro",
  },
  {
    id: "eduprova",
    icon: GraduationCap,
    iconLabel: "Eduprova",
    title: "Job Board",
    description:
      "Designed the Job Board experience to help users discover and explore career opportunities as part of Eduprova’s learning-to-earning platform.",
    meta: "UI/UX Design",
    imageRatio: 1672 / 941,
    image: "/eduprova/case%20study%20img1.png",
    imageAlt: "Eduprova Job Board project cover",
    href: "/projects/eduprova",
  },
  {
    id: "netmirror",
    icon: Tv,
    iconLabel: "NetMirror",
    title: "OTT Platform UI/UX Design",
    description:
      "Designed a modern OTT streaming platform interface inspired by popular streaming services, focusing on content discovery, browsing, and viewing experiences.",
    meta: "UI/UX Design",
    imageRatio: 1200 / 675,
    image: "/netmirror/cover.jpg",
    imageAlt: "NetMirror OTT platform UI/UX design preview",
    href: "/projects/netmirror",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
  excludeProjectId?: string;
  sectionTitle?: string;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
  excludeProjectId,
  sectionTitle,
}: ProjectsProps): ReactNode {
  const items = PROJECTS.filter((project) => project.id !== excludeProjectId);

  return (
    <section id="projects" className="relative w-full">
      <div
        className={`mx-auto w-full max-w-275 px-6 sm:px-10 ${sectionTitle ? "pb-24 sm:pb-32" : ""
          }`}
      >
        {withHeadline ? (
          <FadeIn
            className={`flex flex-col items-center text-center ${sectionTitle
              ? "gap-5 pt-4 pb-6 sm:pt-6 sm:pb-8"
              : "gap-5 pt-12 pb-10 sm:pt-20 sm:pb-14"
              }`}
          >
            <h2 className="text-foreground font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight md:text-[3rem] lg:text-[3.5rem]">
              {sectionTitle ?? "My projects"}
            </h2>
            {!sectionTitle ? (
              <p className="text-foreground/65 max-w-[46ch] text-[18px] leading-[1.45] tracking-tight sm:text-[20px]">
                A collection of my design projects where I turn ideas into simple, thoughtful, and user-friendly experiences.
              </p>
            ) : null}
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border-foreground/8 focus-ring group bg-background text-foreground hover:bg-foreground/5 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  const card = (
    <article
      className={`project-card border-foreground/8 bg-background flex h-full flex-col gap-4 rounded-3xl border p-3 sm:p-3.5 ${project.href ? "cursor-pointer" : ""
        }`}
    >
      <header className="flex items-center gap-2.5 px-1 pt-2">
        <span className="border-foreground/10 bg-background inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border">
          <Icon className="text-foreground h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="text-foreground text-sm font-medium tracking-tight">
          {project.iconLabel}
        </span>
      </header>

      <div
        className="project-card__image ring-foreground/5 bg-foreground/5 relative w-full overflow-hidden rounded-2xl ring-1"
        style={{ aspectRatio: project.imageRatio }}
      >
        <div className="project-card__image-inner">
          {project.image ? (
            <Image
              src={assetPath(project.image)}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          ) : (
            <div
              aria-label={project.imageAlt}
              className="bg-foreground/3 text-foreground/45 relative flex h-full w-full items-center justify-center text-[13px] tracking-tight"
            >
              <DottedPattern className="absolute inset-0 h-full w-full opacity-60" />
              <span className="border-foreground/8 bg-background/85 relative rounded-full border px-3.5 py-1.5">
                Project preview coming soon
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 px-1 pb-1">
        <h3 className="text-foreground text-[20px] leading-[1.2] font-medium tracking-tight sm:text-[22px]">
          {project.title}
        </h3>
        <p className="text-foreground/65 text-[14px] leading-normal tracking-tight sm:text-[15px]">
          {project.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between px-1 pb-2">
        <p className="text-foreground/50 text-[12px] tracking-tight">
          {project.meta}
        </p>
        {project.href ? (
          <span className="text-foreground group-hover:text-foreground/65 inline-flex items-center gap-1 text-[12px] font-medium transition-colors">
            View Case Study
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        ) : null}
      </div>
    </article>
  );

  return (
    <FadeIn delay={Math.min(index * 0.06, 0.3)} className="h-full">
      {project.href ? (
        <Link
          href={project.href}
          aria-label={`View ${project.iconLabel} case study`}
          className="focus-ring group block h-full rounded-3xl"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </FadeIn>
  );
}
