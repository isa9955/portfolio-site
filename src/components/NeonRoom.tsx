"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Reveal from "@/components/Reveal";
import { roles } from "@/lib/site";

/** One pass of the scrolling neon role list (repeated 3× for the loop). */
function RoleRun() {
  return (
    <span className="flex items-center pr-[.4em]">
      {roles.map((role, i) => (
        <span key={role} className="flex items-center">
          <span
            style={{
              color: i === 2 ? "#ff2e88" : "#fff",
              textShadow:
                i === 2
                  ? "0 0 18px #ff2e88,0 0 44px #ff2e88"
                  : "0 0 14px #ff3d97,0 0 34px #ff3d97",
            }}
          >
            {role}
          </span>
          <span
            className="mx-[.42em]"
            style={{ color: "#ff9ecb", textShadow: "0 0 14px #ff3d97" }}
          >
            ✦
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * "The many things I am" — a neon room the visitor steps into as they
 * scroll. The room zooms (transform) and powers on (a darkening overlay
 * fades out) with scroll progress; the wall text is a CSS marquee.
 */
export default function NeonRoom({ figuresSrc }: { figuresSrc?: string }) {
  const reduced = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });

  const zoom = useTransform(scrollYProgress, (p) =>
    reduced ? 1 : 1 + Math.min(p * 2, 1) * 0.13,
  );
  // "Power on": dark overlay fades from .35 to 0 as the room enters view.
  const dimmer = useTransform(scrollYProgress, (p) =>
    reduced ? 0 : 0.35 * (1 - Math.min(p * 2, 1)),
  );

  const neonStyle = {
    "--neon": "#ff3d97",
    "--neon2": "#ff7ab8",
  } as React.CSSProperties;

  return (
    <section
      id="reel"
      className="relative overflow-hidden px-[4vw] pb-[15vh] pt-[13vh]"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, #17091a 0%, #0b0710 60%, #080509 100%)",
      }}
    >
      <div className="mx-auto mb-[5vh] max-w-[640px] text-center">
        <Reveal>
          <div className="mb-4 font-mono text-xs tracking-[.34em] text-[#ff7ab8]">
            THE MANY THINGS I AM
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="m-0 font-display text-[clamp(22px,3vw,32px)] italic leading-[1.2] text-[#e8dce6]">
            Scroll to step inside the room.
          </p>
        </Reveal>
      </div>

      <motion.div
        ref={sceneRef}
        initial={reduced ? false : { opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto aspect-[16/10] w-[min(93vw,1140px)] overflow-hidden rounded-[26px]"
        style={{
          ...neonStyle,
          background:
            "radial-gradient(120% 95% at 50% 44%, #34122c 0%, #16091a 52%, #0a060c 100%)",
          boxShadow:
            "0 50px 130px rgba(0,0,0,.6), 0 0 0 1px rgba(255,90,170,.14)",
          perspective: "900px",
        }}
      >
        <motion.div
          className="absolute inset-0 origin-[50%_46%] will-change-transform"
          style={{ scale: zoom }}
        >
          {/* Receding ceiling neon frames */}
          <div className="pointer-events-none absolute left-0 top-0 flex h-[52%] w-full justify-center overflow-hidden">
            <div
              className="relative -mt-[7%] h-[185%] w-[60%] origin-top"
              style={{
                transform: "perspective(560px) rotateX(59deg)",
                animation: "neonFlick 7s linear infinite",
              }}
            >
              <div
                className="absolute inset-0 rounded-[10px] border-[3px] border-[rgba(255,180,215,.95)]"
                style={{ boxShadow: "0 0 26px var(--neon),0 0 70px var(--neon2)" }}
              />
              <div
                className="absolute inset-[11%_8%] rounded-[9px] border-[3px] border-[rgba(255,150,200,.85)]"
                style={{
                  boxShadow: "0 0 22px var(--neon),0 0 54px rgba(255,61,151,.6)",
                }}
              />
              <div
                className="absolute inset-[22%_16%] rounded-lg border-2 border-[rgba(255,130,190,.75)]"
                style={{ boxShadow: "0 0 18px var(--neon)" }}
              />
              <div
                className="absolute inset-[33%_24%] rounded-[7px] border-2 border-[rgba(255,120,185,.6)]"
                style={{ boxShadow: "0 0 14px var(--neon)" }}
              />
              <div
                className="absolute inset-[44%_32%] rounded-md border-[1.5px] border-[rgba(255,120,185,.42)]"
                style={{ boxShadow: "0 0 10px var(--neon)" }}
              />
            </div>
          </div>

          {/* Corner wall glow */}
          <div
            className="pointer-events-none absolute bottom-[30%] left-0 top-[34%] w-[12%] opacity-85 blur-md"
            style={{
              background:
                "linear-gradient(90deg, var(--neon2), rgba(255,61,151,.2) 55%, transparent)",
            }}
          />
          <div
            className="pointer-events-none absolute bottom-[30%] right-0 top-[34%] w-[12%] opacity-85 blur-md"
            style={{
              background:
                "linear-gradient(270deg, var(--neon2), rgba(255,61,151,.2) 55%, transparent)",
            }}
          />

          {/* Eye-level glowing wall band + scrolling roles */}
          <div
            className="absolute left-0 right-0 top-[39%] flex h-[21%] items-center overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(255,90,170,.28) 18%, rgba(255,110,185,.85) 50%, rgba(255,90,170,.28) 82%, transparent 100%)",
              boxShadow:
                "0 0 55px 6px var(--neon), 0 0 130px 34px rgba(255,61,151,.5)",
              animation: "neonPulse 5s ease-in-out infinite",
            }}
          >
            <div
              className="flex whitespace-nowrap font-sans text-[clamp(30px,5.6vw,74px)] font-bold leading-none tracking-[-.015em]"
              style={{
                animation: "roomScroll 26s linear infinite",
                WebkitMask:
                  "linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)",
                mask: "linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)",
              }}
            >
              <RoleRun />
              <RoleRun />
              <RoleRun />
            </div>
          </div>

          {/* Reflective floor */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[44%] overflow-hidden">
            <div
              className="absolute inset-x-0 -top-[20%] bottom-0 origin-bottom"
              style={{
                transform: "perspective(560px) rotateX(61deg)",
                background:
                  "linear-gradient(180deg, rgba(255,61,151,.28), transparent 55%), repeating-linear-gradient(90deg, rgba(255,120,190,.10) 0 1px, transparent 1px 64px), repeating-linear-gradient(0deg, rgba(255,120,190,.07) 0 1px, transparent 1px 64px), #0b0610",
              }}
            />
            <div
              className="absolute left-[8%] right-[8%] top-0 h-[46%] blur-2xl"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,110,185,.55), transparent)",
              }}
            />
          </div>

          {/* Optional silhouette figures (drop /public/images/room-figures.png) */}
          {figuresSrc && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={figuresSrc}
              alt=""
              className="absolute bottom-[5%] left-1/2 z-[5] h-[66%] w-[27%] -translate-x-1/2 object-contain"
            />
          )}
        </motion.div>

        {/* Power-on dimmer (opacity-only stand-in for a brightness ramp) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[6] bg-black"
          style={{ opacity: dimmer }}
        />
      </motion.div>
    </section>
  );
}
