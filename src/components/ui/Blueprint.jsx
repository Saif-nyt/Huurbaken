"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Architectural linework — an elevation, a floor plan and a dimension detail.
 *
 * The paths use pathLength="1" so a single dash unit drives the draw-on
 * animation defined in globals.css. The wrapper flips `.in-view` when it
 * scrolls into the viewport; reduced-motion visitors get the finished drawing
 * immediately because the transition is neutralised globally.
 */
export default function Blueprint({
  variant = "elevation",
  className,
  strokeWidth = 1,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("in-view");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const paths =
    variant === "plan" ? planPaths : variant === "detail" ? detailPaths : elevationPaths;

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 400 300"
      fill="none"
      className={cn("blueprint", className)}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      {paths.map((d, index) => (
        <path
          key={index}
          d={d}
          pathLength="1"
          className="blueprint-path"
          data-delay={index % 4}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

// A restrained street elevation: pitched roof, regular window bays, a ground
// line and dimension ticks. Kept as plain path data so it can draw per segment.
const elevationPaths = [
  // ground line + dimension rule
  "M12 262 H388",
  "M12 272 H388 M12 268 V276 M388 268 V276",
  // building body
  "M64 262 V128 H336 V262",
  // roof
  "M52 132 L200 58 L348 132",
  // eaves
  "M52 132 H348",
  // window bays — upper
  "M96 132 V108 H132 V132 M164 132 V108 H200 V132 M232 132 V108 H268 V132 M300 132 V108 H318 V132",
  // window bays — middle
  "M84 168 V208 H124 V168 Z M152 168 V208 H192 V168 Z M220 168 V208 H260 V168 Z M288 168 V208 H328 V168 Z",
  // door + steps
  "M176 262 V222 H224 V262 M176 240 H224",
  "M168 262 H232",
  // vertical dimension
  "M40 128 V262 M36 128 H44 M36 262 H44",
  // horizontal dimension
  "M64 286 H336 M64 282 V290 M336 282 V290",
  // datum marks
  "M12 150 H24 M376 150 H388",
];

// A simple residential floor plan: outer wall, partitions, door swings and a
// dimension string. Reads as a technical drawing rather than decoration.
const planPaths = [
  // outer wall
  "M56 56 H344 V244 H56 Z",
  // inner partitions
  "M56 150 H210 M210 150 V244",
  "M210 56 V120 M210 120 H344",
  // door openings + swings
  "M150 150 A34 34 0 0 1 184 116",
  "M210 190 A30 30 0 0 1 240 220",
  "M300 120 A26 26 0 0 0 274 146",
  // window ticks
  "M120 56 V44 M160 56 V44 M250 56 V44",
  "M344 96 H356 M344 176 H356",
  // dimension strings
  "M56 272 H344 M56 268 V276 M344 268 V276",
  "M32 56 V244 M28 56 H36 M28 244 H36",
  // north arrow
  "M320 276 L320 292 M314 282 L320 274 L326 282",
  // room labels as tiny crosses
  "M96 96 H112 M104 88 V104",
  "M270 78 H286 M278 70 V86",
];

// A window detail with dimension ticks — used as a quiet corner motif.
const detailPaths = [
  "M80 60 H320 V240 H80 Z",
  "M80 150 H320 M200 60 V240",
  "M104 84 H176 V126 H104 Z",
  "M224 84 H296 V126 H224 Z",
  "M104 174 H176 V216 H104 Z",
  "M224 174 H296 V216 H224 Z",
  // dimension ticks
  "M80 264 H320 M80 260 V268 M320 260 V268",
  "M48 60 V240 M44 60 H52 M44 240 H52",
  // section marks
  "M60 40 H76 M68 32 V48",
  "M340 40 H356 M348 32 V48",
];
