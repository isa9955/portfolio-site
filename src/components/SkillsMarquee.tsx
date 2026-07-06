import Reveal from "@/components/Reveal";
import { skills } from "@/lib/site";

function Pill({ label }: { label: string }) {
  return (
    <span className="flex-none whitespace-nowrap rounded-full border border-[rgba(38,33,28,.2)] px-[26px] py-2 font-display text-[clamp(26px,4vw,54px)] text-[#3a332c]">
      {label}
      <span className="ml-[22px] text-accent-ink">✦</span>
    </span>
  );
}

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  // Content is doubled so the -50% translate loops seamlessly.
  return (
    <div
      className="flex w-max gap-4"
      style={{
        animation: `${reverse ? "marqueeRev 46s" : "marquee 40s"} linear infinite`,
      }}
    >
      {[...items, ...items].map((s, i) => (
        <Pill key={`${s}-${i}`} label={s} />
      ))}
    </div>
  );
}

/** Toolkit: two counter-scrolling marquee rows of skill pills. */
export default function SkillsMarquee() {
  return (
    <section id="skills" className="relative overflow-hidden bg-canvas-2 py-[16vh]">
      <div className="px-[7vw] pb-[60px]">
        <Reveal>
          <div className="mb-3.5 font-mono text-xs tracking-[.3em] text-accent-ink">
            (03) — TOOLKIT
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="m-0 font-display text-[clamp(34px,6vw,80px)] font-normal">
            What I work <em className="text-accent-ink">with</em>
          </h2>
        </Reveal>
      </div>
      <div className="flex flex-col gap-[22px]">
        <Row items={skills} />
        <Row items={[...skills].reverse()} reverse />
      </div>
    </section>
  );
}
