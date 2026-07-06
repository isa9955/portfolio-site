"use client";

import { useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import type { Project } from "@/lib/site";

const PALETTES = {
  moss: {
    card: "linear-gradient(160deg,#3b3d31,#2d2f25)",
    kicker: "var(--accent)",
    tagBg: "rgba(156,179,138,.18)",
    tagText: "#cfe0c2",
  },
  rust: {
    card: "linear-gradient(160deg,#43342a,#34281f)",
    kicker: "#f2d3d3",
    tagBg: "rgba(242,211,211,.16)",
    tagText: "#f2d3d3",
  },
} as const;

const MIN_CARDS = 4;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const pal = PALETTES[project.palette] ?? PALETTES.moss;
  const number = String(index + 1).padStart(2, "0");
  const body = (
    <>
      <div>
        <div
          className="flex justify-between font-mono text-xs"
          style={{ color: pal.kicker }}
        >
          <span>
            {number} / {project.kicker.toUpperCase()}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="mb-3.5 mt-[26px] font-display text-[clamp(30px,4vw,50px)] font-normal leading-[1.02]">
          {project.title}
        </h3>
        <p className="m-0 max-w-[400px] text-[15px] leading-relaxed text-[#c7bcae]">
          {project.blurb}
        </p>
      </div>
      <div className="mt-7 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full px-3 py-1.5 font-mono text-[11px]"
            style={{ background: pal.tagBg, color: pal.tagText }}
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  const cardClass =
    "flex min-h-[56vh] w-[min(78vw,540px)] flex-none flex-col justify-between rounded-[22px] border border-white/10 p-9";
  return project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} text-inherit no-underline`}
      style={{ background: pal.card }}
    >
      {body}
    </a>
  ) : (
    <article className={cardClass} style={{ background: pal.card }}>
      {body}
    </article>
  );
}

function PlaceholderCard({ index }: { index: number }) {
  return (
    <article className="flex min-h-[56vh] w-[min(78vw,540px)] flex-none flex-col justify-between rounded-[22px] border border-dashed border-white/20 bg-white/[.04] p-9">
      <div>
        <div className="font-mono text-xs text-[#9c9184]">
          {String(index + 1).padStart(2, "0")} / COMING SOON
        </div>
        <h3 className="mb-3.5 mt-[26px] font-display text-[clamp(30px,4vw,50px)] font-normal text-[#8a8074]">
          Next project
        </h3>
        <p className="m-0 max-w-[400px] text-[15px] leading-relaxed text-[#8a8074]">
          This slot pulls from the CMS. Cards flex from 3 to 15+ without
          breaking the layout.
        </p>
      </div>
      <div className="font-mono text-[11px] text-[#6f6559]">
        [ add via Sanity Studio ]
      </div>
    </article>
  );
}

/**
 * Selected work: a 360vh section whose sticky inner pins while vertical
 * scroll drives the card track sideways (translate3d only). Falls back to
 * a native horizontal scroller for reduced-motion visitors.
 */
export default function ProjectsRail({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const apply = (progress: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max =
      track.scrollWidth - window.innerWidth + window.innerWidth * 0.14;
    track.style.transform = `translate3d(${-progress * Math.max(0, max)}px, 0, 0)`;
  };

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduced) apply(p);
  });
  useEffect(() => {
    if (reduced) return;
    apply(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const placeholders = Math.max(0, MIN_CARDS - projects.length);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-plum"
      style={{ height: reduced ? "auto" : "360vh" }}
    >
      <div
        className={`top-0 flex h-screen flex-col justify-center overflow-hidden text-[#efe7dc] ${reduced ? "" : "sticky"}`}
      >
        <div className="flex items-end justify-between px-[7vw] pt-[30px]">
          <div>
            <div className="mb-3 font-mono text-xs tracking-[.3em] text-accent">
              (02) — SELECTED WORK
            </div>
            <h2 className="m-0 font-display text-[clamp(38px,6vw,86px)] font-normal leading-[.95]">
              Things I&apos;ve
              <br />
              <em>built</em>
            </h2>
          </div>
          <div className="max-w-[220px] text-right font-mono text-xs leading-normal text-[#b7ab9c]">
            {reduced ? "swipe to browse →" : "scroll ↓ to move sideways →"}
          </div>
        </div>
        <div
          ref={trackRef}
          className={`flex gap-[34px] px-[7vw] py-11 will-change-transform ${reduced ? "overflow-x-auto" : ""}`}
        >
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
          {Array.from({ length: placeholders }, (_, i) => (
            <PlaceholderCard key={i} index={projects.length + i} />
          ))}
        </div>
      </div>
    </section>
  );
}
