"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible single-open accordion. The first item starts open so the
 * section never looks empty on load.
 */
export default function Accordion({ items, idPrefix = "faq" }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border-y border-forest/15">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-panel-${index}`;
        const buttonId = `${idPrefix}-button-${index}`;

        return (
          <div key={item.q} className="border-t border-forest/15 first:border-t-0">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="flex gap-4">
                  <span
                    className={cn(
                      "mt-1 font-sans text-[0.65rem] font-semibold tracking-[0.18em] transition-colors",
                      isOpen ? "text-terracotta-ink" : "text-muted/70",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-xl leading-snug text-forest sm:text-2xl">
                    {item.q}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative mt-1 block h-4 w-4 shrink-0 text-terracotta transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                >
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current" />
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen ? true : undefined}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pl-9 text-[0.95rem] leading-relaxed text-muted">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
