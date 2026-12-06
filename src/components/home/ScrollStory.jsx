"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Annotation from "@/components/ui/Annotation";
import Blueprint from "@/components/ui/Blueprint";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";
import { cn } from "@/lib/utils";

/**
 * 04 / The architectural study.
 *
 * A restrained, native-scroll sequence. On wide screens the drawing stays with
 * the reader while the five chapters move past it; on small screens every
 * chapter carries its own study so nothing depends on the observer. No
 * scroll-jacking, no pinned wheel handling, and all copy is present with
 * JavaScript disabled. Reduced-motion visitors simply see the finished state.
 */

const PHOTOS = [
  "/images/apartment-altbau.jpg",
  "/images/facade-balconies.jpg",
  "/images/hero.jpg",
];

const STUDY_VARIANTS = ["elevation", "detail", "plan", "detail", "elevation"];

function DossierStudy({ dict, compact = false }) {
  const study = dict.story.study;
  const rows = [
    [study.type, "—"],
    [study.location, "—"],
    [study.livingArea, "—"],
    [study.yearBuilt, "—"],
  ];

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between border border-ivory/20 bg-forest-deep/70 p-5",
        compact ? "min-h-[15rem]" : "min-h-[25rem] p-7",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="spec text-ivory/45">Huurbaken / Dossier</span>
        <span className="spec text-terracotta">{study.live}</span>
      </div>
      <div>
        <p className="font-serif text-2xl leading-tight text-ivory">
          {study.titleA}
          <br />
          {study.titleB}
        </p>
        <dl className="mt-5 border-t border-ivory/15">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 border-b border-ivory/10 py-2.5"
            >
              <dt className="spec text-ivory/40">{label}</dt>
              <dd className="text-sm text-ivory/65">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex items-center justify-between border-t border-ivory/15 pt-3">
        <span className="spec text-ivory/40">{study.reference}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
      </div>
    </div>
  );
}

function StoryVisual({ dict, active, chapter, compact = false }) {
  const hasPhoto = active < PHOTOS.length;
  const isDossier = active === 3;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden border border-ivory/20 bg-forest-deep",
        compact ? "aspect-[4/3]" : "h-full min-h-[32rem]",
      )}
    >
      {hasPhoto && (
        <>
          {PHOTOS.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes={compact ? "100vw" : "(max-width: 1024px) 40vw, 38vw"}
              className={cn(
                "object-cover transition-opacity duration-700 ease-out",
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
          <div className="absolute inset-0 bg-forest-deep/30" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-forest-deep/45" />
        </>
      )}

      {isDossier && (
        <div className="absolute inset-0 p-4 sm:p-6">
          <DossierStudy dict={dict} compact={compact} />
        </div>
      )}

      {!hasPhoto && !isDossier && (
        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="spec text-ivory/45">
              {dict.story.study.studyCode}
            </span>
            <span className="spec text-ivory/35">
              {dict.story.study.nextChapter}
            </span>
          </div>
          <div className="my-6 w-full text-ivory/40">
            <Blueprint variant="elevation" strokeWidth={0.9} />
          </div>
          <div className="flex items-end justify-between gap-4 border-t border-ivory/15 pt-3">
            <span className="spec text-ivory/40">
              {dict.story.study.noObligation}
            </span>
            <span className="font-serif text-4xl leading-none text-ivory/25">
              05
            </span>
          </div>
        </div>
      )}

      {hasPhoto && (
        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="bg-forest-deep/80 px-2 py-1">
              <Annotation
                tone="light"
                code={`${dict.story.figure} ${chapter.code}`}
                label={chapter.annotation}
              />
            </span>
            <span className="spec bg-forest-deep/80 px-2 py-1 text-ivory/45">
              {dict.story.study.visuals[STUDY_VARIANTS[active]]}
            </span>
          </div>

          <div className="relative h-24 text-ivory/50 sm:h-32">
            <Blueprint
              key={`${active}-${compact ? "m" : "d"}`}
              variant={STUDY_VARIANTS[active]}
              strokeWidth={0.8}
              className="h-full w-full"
            />
          </div>
        </div>
      )}

      {/* Survey corners, kept outside the image so they read as drawing marks. */}
      <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-ivory/55" />
      <span className="absolute right-2 top-2 h-3 w-3 border-r border-t border-ivory/55" />
      <span className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-ivory/55" />
      <span className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-ivory/55" />

    </div>
  );
}

export default function ScrollStory({ dict }) {
  const story = dict.story;
  const chapters = story.chapters;
  const [active, setActive] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean);
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            if (!Number.isNaN(index)) setActive(index);
          }
        });
      },
      { rootMargin: "-36% 0px -48% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      data-header-tone="light"
      className="relative border-y border-ivory/15 bg-forest py-20 text-ivory lg:py-28"
    >
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-20"
      />

      <Container className="relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIndex
            index="04"
            label={story.label}
            title={story.title}
            text={story.text}
            tone="light"
            className="lg:max-w-3xl"
          />
          <Annotation
            code={dict.annotations.codes.sections}
            label={story.eyebrow}
            tone="light"
            className="hidden shrink-0 xl:inline-flex xl:pb-1"
          />
        </div>

        {/* Mobile chapter rail. Anchors, not scroll interception. */}
        <nav aria-label={story.label} className="mt-10 lg:hidden">
          <ol className="grid grid-cols-5 border-y border-ivory/15">
            {chapters.map((chapter, index) => (
              <li key={chapter.code}>
                <a
                  href={`#story-${chapter.code}`}
                  aria-current={active === index ? "true" : undefined}
                  className={cn(
                    "flex h-11 items-center justify-center border-r border-ivory/10 text-[0.6rem] font-semibold tracking-[0.18em] transition-colors last:border-r-0",
                    active === index
                      ? "bg-ivory/10 text-terracotta"
                      : "text-ivory/45",
                  )}
                >
                  {chapter.code}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 h-[calc(100vh-9rem)] max-h-[44rem] min-h-[31rem]">
              <StoryVisual
                  dict={dict}
                  active={active}
                  chapter={chapters[active]}
                />
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-ivory/20 pt-3">
                <span className="spec text-ivory/45">
                  {story.chapterLabel} {chapters[active].code} / 05
                </span>
                <span className="spec text-ivory/35">
                  {chapters[active].label}
                </span>
              </div>
              <div className="mt-2 h-px w-full bg-ivory/10">
                <div
                  className="h-px bg-terracotta transition-[width] duration-500 ease-out"
                  style={{ width: `${((active + 1) / chapters.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {chapters.map((chapter, index) => (
              <article
                key={chapter.code}
                id={`story-${chapter.code}`}
                data-index={index}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                className="scroll-mt-28 border-t border-ivory/15 py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center lg:py-16 lg:first:border-t lg:first:pt-16"
              >
                <div className="mb-7 lg:hidden">
                  <StoryVisual
                  dict={dict}
                  active={index}
                  chapter={chapter}
                  compact
                />
                </div>

                <Reveal>
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-3xl leading-none text-terracotta">
                      {chapter.code}
                    </span>
                    <span className="spec text-ivory/45">
                      / {chapter.label}
                    </span>
                  </div>
                  <h3 className="mt-5 max-w-xl font-serif text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.6rem]">
                    {chapter.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/65 sm:text-base">
                    {chapter.text}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-px w-12 bg-terracotta/70"
                    />
                    <span className="spec text-ivory/40">
                      {chapter.annotation}
                    </span>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-8 border-t border-ivory/15 pt-4 text-xs text-ivory/40">
          {story.note}
        </p>
      </Container>
    </section>
  );
}
