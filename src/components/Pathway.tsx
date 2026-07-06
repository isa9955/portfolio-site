"use client";

import { useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { pathwayStones } from "@/lib/site";

const SIZE_CLASS: Record<string, string> = {
  lg: "max-w-[min(46vw,420px)] text-[clamp(20px,2.6vw,38px)] leading-[1.2]",
  md: "max-w-[min(46vw,420px)] text-[clamp(18px,2.2vw,32px)] leading-[1.25]",
  sm: "max-w-[min(52vw,480px)] text-[clamp(16px,1.9vw,27px)] leading-[1.32]",
};

/**
 * "Who I am" — the garden-path image fills the whole section edge to
 * edge; scrolling pans down the path and one label per stepping stone
 * fades/blurs in as its stone reaches eye level. Pan is translate3d-only.
 *
 * The image is exactly 3× as tall as it is wide (724×2172), so a
 * full-width pan needs 300vw of section height for a 1:1 scroll ratio.
 */
export default function Pathway({ imageSrc }: { imageSrc: string }) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const apply = (progress: number) => {
    const frame = frameRef.current;
    const wrap = wrapRef.current;
    if (!frame || !wrap) return;
    const travel = Math.max(0, wrap.offsetHeight - frame.clientHeight);
    const shift = progress * travel;
    wrap.style.transform = `translate3d(0, ${-shift}px, 0)`;

    const fh = frame.clientHeight;
    const fadeStart = fh;
    const fadeEnd = fh * 0.5;
    for (const el of labelRefs.current) {
      if (!el) continue;
      const screenY = el.offsetTop - shift;
      const vis = Math.min(
        Math.max((fadeStart - screenY) / (fadeStart - fadeEnd), 0),
        1,
      );
      el.style.opacity = String(vis);
      el.style.filter = `blur(${(1 - vis) * 6}px)`;
      el.style.transform = `translate(-50%, ${(1 - vis) * 16}px)`;
    }
  };

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduced) apply(p);
  });

  useEffect(() => {
    if (reduced) {
      // Reduced motion: no pan, every label legible immediately.
      for (const el of labelRefs.current) {
        if (!el) continue;
        el.style.opacity = "1";
        el.style.filter = "none";
        el.style.transform = "translate(-50%, 0)";
      }
      return;
    }
    apply(scrollYProgress.get());
    const onResize = () => apply(scrollYProgress.get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-canvas"
      style={{ height: reduced ? "auto" : "300vw" }}
    >
      <div
        className={
          reduced
            ? "relative w-full"
            : "sticky top-0 h-screen w-full overflow-hidden"
        }
      >
        <div
          ref={frameRef}
          className={`relative w-full overflow-hidden ${reduced ? "" : "h-full"}`}
        >
          <div
            ref={wrapRef}
            className={
              reduced
                ? "relative w-full"
                : "absolute left-0 top-0 w-full will-change-transform"
            }
            style={{ aspectRatio: "724/2172" }}
          >
            {/* Full-bleed pan image: sized by the aspect-ratio wrapper,
                panned by scroll — plain <img>, next/image adds nothing
                for a local full-width decorative asset. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt="Stepping-stone garden path at golden hour"
              className="block h-full w-full object-cover"
            />
            {pathwayStones.map((stone, i) => (
              <div
                key={stone.text}
                ref={(el) => {
                  labelRefs.current[i] = el;
                }}
                className={`absolute text-center font-display italic text-[#fbf4e6] ${SIZE_CLASS[stone.size]}`}
                style={{
                  top: `${stone.top}%`,
                  left: `${stone.left}%`,
                  transform: "translate(-50%, 16px)",
                  opacity: 0,
                  filter: "blur(6px)",
                  textShadow:
                    "0 2px 16px rgba(40,24,10,.65),0 0 30px rgba(40,24,10,.4)",
                }}
              >
                {stone.text}
              </div>
            ))}
          </div>

          {/* Section kicker pinned over the image */}
          <div
            className="pointer-events-none absolute left-[7vw] top-[5vh] z-10 font-mono text-xs tracking-[.3em] text-[#fbf4e6]"
            style={{ textShadow: "0 2px 14px rgba(40,24,10,.75)" }}
          >
            (01) — WHO I AM
          </div>
        </div>
      </div>
    </section>
  );
}
