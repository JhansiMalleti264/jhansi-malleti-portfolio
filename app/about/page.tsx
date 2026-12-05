import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "About Jhansi Malleti, UI/UX Designer education, experience, and skills.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">

      {/* ── Hero intro ───────────────────────────────────── */}
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-14 sm:px-10 sm:pt-56 sm:pb-20">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_1.4fr] md:gap-14">

          {/* Left: name + role + accent detail */}
          <FadeIn className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[12px] uppercase tracking-widest text-foreground/40">
                UI/UX Designer
              </span>
              <h1 className="font-serif text-[3rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-[3.5rem]">
                Jhansi<br />Malleti
              </h1>
            </div>

          </FadeIn>

          {/* Right: bio paragraphs */}
          <ScaleUnblur className="flex flex-col justify-center gap-6 text-[17px] leading-[1.7] tracking-tight text-foreground/70 sm:text-[18px]">
            <p>
              I&rsquo;m a <strong className="font-semibold text-foreground">UI/UX Designer</strong> with a{" "}
              <strong className="font-semibold text-foreground">Computer Science background</strong> and an interest in understanding how people use digital products. I mainly work with{" "}
              <strong className="font-semibold text-foreground">Figma,</strong> where I create wireframes, user flows, prototypes, and interface designs for web and mobile applications. I enjoy working on layouts, exploring different design ideas, and paying attention to the details that make an interface clear and easy to use.
            </p>
            <p>
              I&rsquo;m someone who likes to keep learning and improving. I enjoy exploring new design tools, understanding different design approaches, and finding better ways to solve design problems. I believe good design comes from understanding the purpose behind every screen and making thoughtful choices throughout the design process.
            </p>
          </ScaleUnblur>
        </div>
      </section>

      {/* ── Experience and Education ─────────────────────── */}
      <section className="mx-auto w-full max-w-275 px-6 pb-14 sm:px-10 sm:pb-20">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-8">
            <Experience />
            <Education />
          </div>
        </FadeIn>
      </section>

      {/* ── Skills ───────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-275 px-6 pb-14 sm:px-10 sm:pb-20">
        <FadeIn delay={0.1}>
          <Skills />
        </FadeIn>
      </section>

      {/* ── Stack (physics chips) ────────────────────────── */}
      <section className="mx-auto w-full max-w-275 px-6 pb-16 sm:px-10 sm:pb-24">
        <FadeIn delay={0.1}>
          <Stack />
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
