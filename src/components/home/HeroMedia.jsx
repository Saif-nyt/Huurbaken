"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Hero photography with an extremely restrained parallax drift. The wrapper is
 * over-sized so the translation never reveals an edge, and the whole effect is
 * skipped when the visitor prefers reduced motion.
 */
export default function HeroMedia({ src, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = Math.min(window.scrollY, window.innerHeight) * 0.1;
      element.style.transform = `translate3d(0, ${offset}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">
      <div ref={ref} className="hero-clip absolute -inset-y-[14%] inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="hero-media object-cover object-[62%_center]"
        />
      </div>
    </div>
  );
}
