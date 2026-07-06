"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { site } from "@/lib/site";
import Magnetic from "@/components/Magnetic";

const LETTERS = "Isabella".split("");

/**
 * Full-viewport video hero. The wordmark letters rise in on load, lean
 * toward the cursor (fine pointers only), and the whole inner layer
 * parallaxes/fades as you scroll. Transform + opacity only.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  const innerY = useTransform(scrollY, (v) => (reduced ? 0 : v * 0.32));
  const innerScale = useTransform(scrollY, (v) => {
    if (reduced || typeof window === "undefined") return 1;
    return 1 - Math.min(v / (window.innerHeight * 0.85), 1) * 0.08;
  });
  const innerOpacity = useTransform(scrollY, (v) => {
    if (reduced || typeof window === "undefined") return 1;
    return Math.max(0, 1 - (v / (window.innerHeight * 0.85)) * 1.15);
  });

  // Kinetic letters: lean toward the cursor, strongest when it is close.
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const el of letterRefs.current) {
          if (!el) continue;
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const f = Math.max(0, 1 - Math.hypot(dx, dy) / 520);
          el.style.transform = `translate(${dx * 0.11 * f}px, ${dy * 0.11 * f}px)`;
        }
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [reduced]);

  return (
    <section className="relative h-screen min-h-[680px] bg-night p-3">
      <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-night">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
          src="/hero.mp4"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Film grain */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "170px 170px",
          }}
        />
        {/* Legibility gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 52%, rgba(0,0,0,.62) 100%)",
          }}
        />

        <div
          className="absolute left-[clamp(20px,4vw,46px)] top-[clamp(22px,3vw,34px)] z-[3] font-mono text-xs tracking-[.34em] text-[rgba(225,224,204,.6)] opacity-0"
          style={{ animation: "pullUp .8s .25s both" }}
        >
          PORTFOLIO ✦ 2026
        </div>

        <motion.div
          className="absolute inset-0 z-[3] flex flex-col justify-end p-[clamp(20px,4vw,46px)] will-change-transform"
          style={{ y: innerY, scale: innerScale, opacity: innerOpacity }}
        >
          <div className="flex flex-wrap items-end gap-x-11 gap-y-6">
            <h1
              aria-label={site.name}
              className="m-0 flex-[1_1_540px] font-display text-[clamp(74px,15vw,224px)] font-normal leading-[.8] tracking-[-.03em] text-cream"
            >
              {LETTERS.map((ch, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="inline-block"
                  style={{ animation: `riseIn .9s ${0.12 + i * 0.05}s both` }}
                >
                  <span
                    ref={(el) => {
                      letterRefs.current[i] = el;
                    }}
                    className={`inline-block will-change-transform ${i === LETTERS.length - 1 ? "italic" : ""}`}
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </h1>
            <div className="flex flex-[0_1_380px] flex-col gap-[22px] pb-[clamp(8px,1.6vw,20px)]">
              <p
                className="m-0 text-[clamp(14px,1.15vw,17px)] leading-[1.35] text-[rgba(225,224,204,.72)] opacity-0"
                style={{ animation: "pullUp .8s .5s both" }}
              >
                {site.tagline}
              </p>
              <div
                className="self-start opacity-0"
                style={{ animation: "pullUp .8s .65s both" }}
              >
                <Magnetic>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2.5 rounded-full bg-cream py-1.5 pl-[22px] pr-1.5 text-[15px] font-semibold text-night no-underline"
                  >
                    View my work
                    <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-night">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--cream)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
