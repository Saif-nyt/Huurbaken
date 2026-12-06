"use client";

import { useState } from "react";
import Blueprint from "@/components/ui/Blueprint";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";
import { cn } from "@/lib/utils";

/**
 * 03 / The acquisition journey — an interactive timeline. Selecting a step
 * updates the technical panel on the right; on small screens the selected
 * step's text expands in place, so the whole journey stays readable.
 *
 * Third numbered section: 01 property type, 02 the approach, 03 the process,
 * 04 architectural study, and so on up to 09 the next chapter.
 */
export default function Journey({ dict }) {
  const process = dict.process;
  const [active, setActive] = useState(0);
  const current = process.steps[active];

  return (
    <section className="relative overflow-hidden bg-forest py-20 text-ivory lg:py-28">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-25"
      />

      <Container className="relative">
        <SectionIndex
          index="03"
          label={dict.sections.journey}
          title={process.title}
          text={process.text}
          tone="light"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal as="ol" className="border-t border-ivory/15 lg:col-span-7">
            {process.steps.map((step, index) => {
              const isActive = index === active;
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-expanded={isActive}
                    className="group grid w-full grid-cols-[2.5rem_1fr_1.5rem] items-center gap-4 border-b border-ivory/15 py-5 text-left sm:grid-cols-[3.5rem_1fr_2rem]"
                  >
                    <span
                      className={cn(
                        "font-serif text-lg leading-none transition-colors duration-300",
                        isActive ? "text-terracotta" : "text-ivory/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-xl leading-tight transition-colors duration-300 sm:text-2xl",
                        isActive
                          ? "text-ivory"
                          : "text-ivory/70 group-hover:text-ivory",
                      )}
                    >
                      {step.title}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "justify-self-end text-lg leading-none transition-transform duration-300",
                        isActive
                          ? "rotate-45 text-terracotta"
                          : "text-ivory/40",
                      )}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out lg:hidden",
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <p className="overflow-hidden pb-5 pl-10 pr-4 text-sm leading-relaxed text-ivory/65 sm:pl-14">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </Reveal>

          <div className="mx-auto mt-4 w-full max-w-[17rem] lg:hidden">
            <Blueprint
              variant="plan"
              strokeWidth={0.9}
              className="h-auto w-full text-ivory/25"
            />
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <span className="spec text-ivory/35">{dict.sections.journey}</span>
              <span className="spec text-ivory/25">Plan / 1 : 100</span>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="border border-ivory/15 p-6 lg:sticky lg:top-28 lg:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-5xl leading-none text-terracotta sm:text-6xl">
                  {String(active + 1).padStart(2, "0")}
                </span>
                <span className="spec text-ivory/45">
                  {dict.common.step} {active + 1} / {process.steps.length}
                </span>
              </div>

              <h3 className="display-3 mt-6 text-ivory">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">
                {current.text}
              </p>

              <Blueprint
                variant="plan"
                strokeWidth={0.9}
                className="mt-8 h-auto w-full text-ivory/30"
              />

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <span className="spec text-ivory/35">
                  {dict.sections.journey}
                </span>
                <span className="spec text-ivory/25">Plan / 1 : 100</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-ivory/15 pt-5 text-xs leading-relaxed text-ivory/50">
          {process.note}
        </p>
      </Container>
    </section>
  );
}
