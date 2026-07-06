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

/** One pass of the scrolling role list (repeated 3× for the loop). */
function RoleRun() {
  return (
    <span className="flex items-center pr-[.4em]">
      {roles.map((role, i) => (
        <span key={role} className="flex items-center">
          <span
            style={{
              color: i === 2 ? "#ff2f6e" : "rgba(226,236,247,.92)",
              textShadow:
                i === 2
                  ? "0 0 18px rgba(255,47,110,.9),0 0 44px rgba(255,47,110,.55)"
                  : "0 1px 2px rgba(10,20,40,.45),0 0 22px rgba(190,225,255,.55)",
            }}
          >
            {role}
          </span>
          <span
            className="mx-[.42em]"
            style={{
              color: "rgba(190,225,255,.8)",
              textShadow: "0 0 14px rgba(140,200,255,.8)",
            }}
          >
            ✦
          </span>
        </span>
      ))}
    </span>
  );
}

/*
  The lit wall band is split into three windows onto one continuous
  marquee: left wall / back wall / right wall. Each window's inner
  aligner is the full band width, offset by the window's start, so the
  three copies of the marquee stay pixel-locked; the side windows are
  then hinged (rotateY about the shared corner edge) so the text
  appears to bend around the room's corners.
*/
const WALLS: {
  frac: number;
  start: number;
  style?: React.CSSProperties;
  shade?: string;
}[] = [
  {
    frac: 0.26,
    start: 0,
    style: { transformOrigin: "100% 50%", transform: "rotateY(55deg)" },
    shade: "linear-gradient(90deg, rgba(5,9,16,.45), transparent 70%)",
  },
  { frac: 0.48, start: 0.26 },
  {
    frac: 0.26,
    start: 0.74,
    style: { transformOrigin: "0% 50%", transform: "rotateY(-55deg)" },
    shade: "linear-gradient(270deg, rgba(5,9,16,.45), transparent 70%)",
  },
];

/**
 * "The many things I am" — a cold-light gallery room (after the 21st.dev
 * reference / example_of_room_look.png): dark ceiling with receding
 * light frames, glowing white wall panels with the role text wrapping
 * around the corners, reflective tiled floor, and a figure watching the
 * wall. The whole room slowly cycles hue; scroll zooms in and powers
 * the lights on.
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
    "--neon": "#6fb9ff",
    "--neon2": "#bfe3ff",
  } as React.CSSProperties;

  return (
    <section
      id="reel"
      className="relative overflow-hidden px-[4vw] pb-[15vh] pt-[13vh]"
      style={{
        background:
          "radial-gradient(120% 120% at 50% 0%, #0a1220 0%, #070c16 60%, #05080f 100%)",
      }}
    >
      <div className="mx-auto mb-[5vh] max-w-[640px] text-center">
        <Reveal>
          <div className="mb-4 font-mono text-xs tracking-[.34em] text-[#8fc7ff]">
            THE MANY THINGS I AM
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="m-0 font-display text-[clamp(22px,3vw,32px)] italic leading-[1.2] text-[#dae6f2]">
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
            "radial-gradient(120% 95% at 50% 44%, #14273f 0%, #0a1424 52%, #060a12 100%)",
          boxShadow:
            "0 50px 130px rgba(0,0,0,.6), 0 0 0 1px rgba(140,190,255,.14)",
        }}
      >
        <motion.div
          className="absolute inset-0 origin-[50%_46%] will-change-transform"
          style={{ scale: zoom }}
        >
          {/* Everything that glows slowly cycles through colors. */}
          <div
            className="absolute inset-0"
            style={{ animation: "roomHue 22s linear infinite" }}
          >
            {/* Receding ceiling light frames */}
            <div className="pointer-events-none absolute left-0 top-0 flex h-[46%] w-full justify-center overflow-hidden">
              <div
                className="relative -mt-[7%] h-[185%] w-[62%] origin-top"
                style={{
                  transform: "perspective(560px) rotateX(59deg)",
                  animation: "neonFlick 7s linear infinite",
                }}
              >
                <div
                  className="absolute inset-0 rounded-[10px] border-[3px] border-[rgba(235,246,255,.95)]"
                  style={{
                    boxShadow: "0 0 26px var(--neon2),0 0 70px var(--neon)",
                  }}
                />
                <div
                  className="absolute inset-[11%_8%] rounded-[9px] border-[3px] border-[rgba(220,240,255,.85)]"
                  style={{
                    boxShadow:
                      "0 0 22px var(--neon2),0 0 54px rgba(111,185,255,.6)",
                  }}
                />
                <div
                  className="absolute inset-[22%_16%] rounded-lg border-2 border-[rgba(205,232,255,.75)]"
                  style={{ boxShadow: "0 0 18px var(--neon)" }}
                />
                <div
                  className="absolute inset-[33%_24%] rounded-[7px] border-2 border-[rgba(195,228,255,.6)]"
                  style={{ boxShadow: "0 0 14px var(--neon)" }}
                />
                <div
                  className="absolute inset-[44%_32%] rounded-md border-[1.5px] border-[rgba(195,228,255,.42)]"
                  style={{ boxShadow: "0 0 10px var(--neon)" }}
                />
              </div>
            </div>

            {/* Lit wall panels + role text wrapping around the corners */}
            <div
              className="absolute left-0 right-0 top-[32%] flex h-[30%]"
              style={{ perspective: "1000px" }}
            >
              {WALLS.map((wall) => (
                <div
                  key={wall.start}
                  className="relative h-full overflow-hidden"
                  style={{
                    width: `${wall.frac * 100}%`,
                    ...wall.style,
                    background:
                      "linear-gradient(180deg, rgba(235,246,255,.95) 0%, rgba(190,222,248,.8) 30%, rgba(130,170,210,.5) 78%, rgba(140,185,230,.75) 100%)",
                    boxShadow:
                      "0 0 55px 6px rgba(190,225,255,.55), 0 0 130px 30px rgba(111,185,255,.35)",
                    animation: "neonPulse 6s ease-in-out infinite",
                  }}
                >
                  <div
                    className="absolute inset-y-0 flex items-center"
                    style={{
                      width: `${(1 / wall.frac) * 100}%`,
                      left: `-${(wall.start / wall.frac) * 100}%`,
                    }}
                  >
                    <div
                      className="flex whitespace-nowrap font-sans text-[clamp(28px,5.2vw,66px)] font-bold leading-none tracking-[-.015em]"
                      style={{ animation: "roomScroll 26s linear infinite" }}
                    >
                      <RoleRun />
                      <RoleRun />
                      <RoleRun />
                    </div>
                  </div>
                  {wall.shade && (
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{ background: wall.shade }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Reflective tiled floor */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[38%] overflow-hidden">
              <div
                className="absolute inset-x-0 -top-[20%] bottom-0 origin-bottom"
                style={{
                  transform: "perspective(560px) rotateX(61deg)",
                  background:
                    "linear-gradient(180deg, rgba(150,200,245,.30), transparent 55%), repeating-linear-gradient(90deg, rgba(150,200,245,.10) 0 1px, transparent 1px 64px), repeating-linear-gradient(0deg, rgba(150,200,245,.07) 0 1px, transparent 1px 64px), #070d16",
                }}
              />
              <div
                className="absolute left-[6%] right-[6%] top-0 h-[46%] blur-2xl"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(185,220,250,.55), transparent)",
                }}
              />
            </div>
          </div>

          {/* Figure watching the wall (kept outside the hue cycle so she
              stays naturally lit) — edges masked into the room's glow. */}
          {figuresSrc && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={figuresSrc}
              alt=""
              className="absolute bottom-0 left-1/2 z-[5] h-[68%] -translate-x-1/2 object-contain"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 58% 56% at 50% 56%, #000 52%, transparent 90%)",
                maskImage:
                  "radial-gradient(ellipse 58% 56% at 50% 56%, #000 52%, transparent 90%)",
              }}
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
