"use client";

import {
  Figma,
  Grid2x2,
  Layers,
  MousePointer2,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";

import { DottedPattern } from "@/components/ui/dotted-pattern";

const EASE = [0.22, 1, 0.36, 1] as const;

const FLOW_NODES = [
  { step: "01", label: "User Flow", detail: "Entry → Task → Goal" },
  { step: "02", label: "Wireframe", detail: "Low-fi Hierarchy" },
  { step: "03", label: "Prototype", detail: "Interactive Motion" },
];

const SWATCHES = [
  { name: "Ink", hex: "#0A0A0A", light: false },
  { name: "Slate", hex: "#737373", light: false },
  { name: "Mist", hex: "#E5E5E5", light: true },
  { name: "Paper", hex: "#FFFFFF", light: true },
];

export function DesignCanvas(): ReactNode {
  const [activeFrame, setActiveFrame] = useState<"flow" | "ui" | "tokens">("ui");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="rounded-4xl border border-foreground/8 bg-background p-2 shadow-sm"
    >
      <div className="relative overflow-hidden rounded-[1.6rem] border border-foreground/6 bg-foreground/2 p-4 sm:p-7 dark:bg-foreground/4">
        <DottedPattern className="pointer-events-none absolute inset-0 h-full w-full opacity-55" />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Minimal Figma-style workspace bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/8 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-foreground/10 bg-background text-foreground">
                <Figma className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-[12px] tracking-tight text-foreground/80">
                  jhansi-malleti / design-system.fig
                </span>
                <span className="text-[11px] tracking-tight text-foreground/45">
                  UI/UX Architecture · Web &amp; Mobile
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background px-3 py-1 font-mono text-[11px] text-foreground/65">
                <Grid2x2 className="h-3 w-3" aria-hidden="true" />
                8px Grid
              </span>
              <span className="hidden items-center gap-1.5 rounded-full border border-foreground/10 bg-background px-3 py-1 font-mono text-[11px] text-foreground/65 sm:inline-flex">
                Auto Layout
              </span>
            </div>
          </div>

          {/* 3-frame UI/UX workspace composition */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Frame 01: User Flow & Architecture */}
            <motion.div
              onHoverStart={() => setActiveFrame("flow")}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
              className={`group relative rounded-3xl border bg-background p-4 transition-all duration-300 lg:col-span-4 ${
                activeFrame === "flow"
                  ? "border-foreground/25 shadow-sm"
                  : "border-foreground/8 hover:border-foreground/20"
              }`}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-tight text-foreground/50">
                  Frame 01 · Architecture
                </span>
                <Layers className="h-3.5 w-3.5 text-foreground/45" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-2.5">
                {FLOW_NODES.map((node, i) => (
                  <div key={node.step} className="relative flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/3 font-mono text-[11px] font-medium text-foreground/80">
                      {node.step}
                    </div>
                    <div className="flex min-w-0 flex-1 items-center justify-between rounded-2xl border border-foreground/6 bg-foreground/2 px-3 py-2">
                      <span className="text-[13px] font-medium tracking-tight text-foreground">
                        {node.label}
                      </span>
                      <span className="font-mono text-[11px] text-foreground/45">
                        {node.detail}
                      </span>
                    </div>
                    {i < FLOW_NODES.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-8 h-2.5 w-px bg-foreground/15"
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Frame 02: Responsive UI Component Artboard */}
            <motion.div
              onHoverStart={() => setActiveFrame("ui")}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className={`group relative rounded-3xl border bg-background p-4 transition-all duration-300 lg:col-span-5 ${
                activeFrame === "ui"
                  ? "border-foreground/25 shadow-sm"
                  : "border-foreground/8 hover:border-foreground/20"
              }`}
            >
              {/* Figma selection corners */}
              <span
                aria-hidden="true"
                className={`absolute -top-1 -left-1 h-2 w-2 rounded-[2px] border border-foreground bg-background transition-opacity duration-300 ${
                  activeFrame === "ui" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute -top-1 -right-1 h-2 w-2 rounded-[2px] border border-foreground bg-background transition-opacity duration-300 ${
                  activeFrame === "ui" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] border border-foreground bg-background transition-opacity duration-300 ${
                  activeFrame === "ui" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] border border-foreground bg-background transition-opacity duration-300 ${
                  activeFrame === "ui" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />

              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-tight text-foreground/50">
                  Frame 02 · Interface Preview
                </span>
                <div className="flex items-center gap-1.5 text-foreground/45">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-mono text-[11px]">Responsive</span>
                </div>
              </div>

              <div className="rounded-2xl border border-foreground/8 bg-foreground/2 p-3.5">
                <div className="flex items-center justify-between border-b border-foreground/6 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/80" />
                    <span className="h-2 w-16 rounded-full bg-foreground/20" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-medium text-background">
                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                    Prototype
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="col-span-2 rounded-xl border border-foreground/6 bg-background p-2.5">
                    <p className="font-serif text-[14px] font-medium tracking-tight text-foreground">
                      Human-Centered Clarity
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-foreground/55">
                      Turning complex flows into calm, intuitive interactions.
                    </p>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl border border-foreground/6 bg-background p-2.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-foreground/60" aria-hidden="true" />
                    <div className="space-y-1">
                      <span className="block h-1.5 w-full rounded-full bg-foreground/15" />
                      <span className="block h-1.5 w-2/3 rounded-full bg-foreground/35" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Designer cursor indicator */}
              <div className="mt-3 flex items-center justify-end gap-1.5">
                <MousePointer2 className="h-3.5 w-3.5 text-foreground/70" aria-hidden="true" />
                <span className="rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[10px] font-medium text-background">
                  Jhansi
                </span>
              </div>
            </motion.div>

            {/* Frame 03: Typography & Design Tokens */}
            <motion.div
              onHoverStart={() => setActiveFrame("tokens")}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
              className={`group relative rounded-3xl border bg-background p-4 transition-all duration-300 lg:col-span-3 ${
                activeFrame === "tokens"
                  ? "border-foreground/25 shadow-sm"
                  : "border-foreground/8 hover:border-foreground/20"
              }`}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-tight text-foreground/50">
                  Frame 03 · Tokens
                </span>
                <span className="font-mono text-[11px] text-foreground/45">v1.0</span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-2xl border border-foreground/6 bg-foreground/2 px-3 py-2.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-[26px] leading-none font-medium text-foreground">
                      Aa
                    </span>
                    <span className="font-mono text-[10px] text-foreground/50">
                      Fraunces / Geist
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {SWATCHES.map((swatch) => (
                    <div key={swatch.name} className="flex flex-col items-center gap-1">
                      <span
                        className="h-7 w-full rounded-lg border border-foreground/12"
                        style={{ backgroundColor: swatch.hex }}
                        title={`${swatch.name} ${swatch.hex}`}
                      />
                      <span className="font-mono text-[9px] text-foreground/50">
                        {swatch.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
