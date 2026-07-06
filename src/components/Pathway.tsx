"use client";

import { useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import { pathwayStones } from "@/lib/site";

const SIZE_CLASS: Record<string, string> = {
  lg: "max-w-[260px] text-[clamp(19px,2vw,26px)] leading-[1.2]",
  md: "max-w-[260px] text-[clamp(17px,1.8vw,22px)] leading-[1.25]",
  sm: "max-w-[300px] text-[clamp(15px,1.5vw,19px)] leading-[1.32]",
};

/**
 * "Who I am" — a tall garden-path image pinned in a frame and panned by
 * scroll; one label per stepping stone fades/blurs in as its stone
 * reaches eye level. Pan is translate3d-only.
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
    <>
      <section id="about" className="relative bg-canvas px-[7vw] pb-[8vh] pt-[16vh]">
        <Reveal>
          <div className="mb-6 font-mono text-xs tracking-[.3em] text-accent-ink">
            (01) — WHO I AM
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="m-0 max-w-[640px] font-display text-[clamp(22px,3vw,32px)] italic leading-[1.25] text-[#2b251f]">
            Scroll to walk the path — one stone for every thing I am.
          </p>
        </Reveal>
      </section>

      <section
        ref={sectionRef}
        className="relative bg-canvas"
        style={{ height: reduced ? "auto" : "calc(100vh + 1300px)" }}
      >
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <div
            ref={frameRef}
            className="relative h-[min(82vh,760px)] w-[min(70vw,560px)] overflow-hidden rounded-[32px]"
            style={{
              boxShadow:
                "0 50px 130px rgba(58,48,36,.35), 0 0 0 1px rgba(58,48,36,.08)",
            }}
          >
            <div
              ref={wrapRef}
              className="absolute left-0 top-0 w-full will-change-transform"
              style={{ aspectRatio: "724/2172" }}
            >
              {/* Tall pan image: sized by the aspect-ratio wrapper, panned by
                  scroll — plain <img>, next/image adds nothing for a local
                  full-width decorative asset. */}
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
          </div>
        </div>
      </section>
    </>
  );
}
