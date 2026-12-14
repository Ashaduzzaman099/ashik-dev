
"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Download,
  Workflow,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { AnimatedText } from "@/components/ui/animated-text";
import { Reveal } from "@/components/ui/reveal";

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Google Apps Script",
];

const focusAreas = [
  {
    number: "01",
    title: "Backend Engineering",
    description: "APIs, databases & server-side systems",
    icon: Database,
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description: "Modern web applications",
    icon: Code2,
  },
  {
    number: "03",
    title: "Business Automation",
    description: "Practical workflow solutions",
    icon: Workflow,
  },
];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <Reveal>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-32"
      >
        <Container size="xl">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            {/* Professional Identity */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              className="flex flex-col items-start"
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-xs font-medium tracking-wide text-secondary">
                  SOFTWARE ENGINEERING & IT SYSTEMS
                </span>
              </div>

              <p className="mb-4 text-sm font-medium tracking-wide text-accent">
                {"HELLO, I'M MD ASHADUZZAMAN ASHIK"}
              </p>


              <h1
                id="hero-heading"
                className="max-w-3xl font-heading text-4xl font-bold leading-[1.12] tracking-tight text-primary sm:text-5xl lg:text-6xl"
              >
                <AnimatedText text="Building Digital Solutions." />{" "}
                <span className="text-accent">
                  <AnimatedText text="Solving Real Problems." />
                </span>
              </h1>


              <p className="mt-6 max-w-xl text-base leading-8 text-secondary sm:text-lg">
                Software Developer
                <span className="mx-2 text-accent">|</span>
                Backend Engineer
                <span className="mx-2 text-accent">|</span>
                IT Systems Problem Solver
              </p>

              <p className="mt-5 max-w-xl text-base leading-8 text-secondary">
                I build practical digital solutions, reliable backend systems,
                and software that solves real-world problems.
              </p>

              {/* CTA */}
              <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/#projects"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-[#0B1118] transition-colors hover:bg-accent/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Explore My Work
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  href="/assets/resume.pdf"
                  download="Md-Ashaduzzaman-Ashik-Resume.pdf"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <Download size={17} aria-hidden="true" />
                  Download Resume
                </Link>


                <Link
                  href="/#contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {"Let's Connect"}
                  <ArrowDownRight size={17} aria-hidden="true" />
                </Link>
              </div>

              <p id="resume-note" className="mt-2 text-xs text-secondary">
                Resume download will be enabled when the PDF is available.
              </p>
            </motion.div>

            {/* Developer Command Center */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              transition={{ delay: shouldReduceMotion ? 0 : 0.15 }}
              className="relative"
            >
              <div className="rounded-2xl border border-border bg-surface p-4 shadow-2xl shadow-black/10 sm:p-6">
                {/* Panel Header */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <Braces className="text-accent" size={19} />
                    <span className="text-sm font-semibold text-primary">
                      Engineering Overview
                    </span>
                  </div>

                  <span className="font-mono text-xs text-secondary">
                    PROFILE / 001
                  </span>
                </div>

                {/* Identity */}
                <div className="py-7">
                  <p className="font-mono text-xs text-accent">
                    &gt; professional_identity
                  </p>

                  <h2 className="mt-3 font-heading text-2xl font-semibold text-primary">
                    Software Engineer
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-secondary">
                    Building reliable systems and practical software solutions.
                  </p>
                </div>

                {/* Focus Areas */}
                <div className="space-y-3">
                  <p className="mb-3 font-mono text-xs text-secondary">
                    {"// TECHNICAL FOCUS"}
                  </p>

                  {focusAreas.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.number}
                        className="flex items-center gap-4 rounded-xl border border-border bg-background/50 p-4 transition-colors hover:border-accent/50"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                          <Icon size={19} aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-accent">
                              {item.number}
                            </span>

                            <h3 className="text-sm font-medium text-primary">
                              {item.title}
                            </h3>
                          </div>

                          <p className="mt-1 text-xs text-secondary">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Technology Indicators */}
                <div className="mt-7 border-t border-border pt-5">
                  <p className="mb-4 font-mono text-xs text-secondary">
                    {"// TECHNOLOGY INDICATORS"}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-secondary transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center font-mono text-[10px] tracking-[0.2em] text-secondary">
                THINK · BUILD · SOLVE
              </p>
            </motion.div>
          </div>

          {/* Bottom Technical Indicators */}
          <div className="mt-20 border-t border-border pt-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold tracking-[0.15em] text-secondary">
                AREAS OF ENGINEERING FOCUS
              </p>

              <div className="flex flex-wrap gap-x-7 gap-y-3">
                {[
                  "Backend Systems",
                  "Full-Stack Development",
                  "Business Automation",
                  "IT Solutions",
                ].map((item) => (
                  <span
                    key={item}
                    className="text-sm text-secondary transition-colors hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Reveal>
  );
}
