import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { Song } from "@/lib/site";

/* Cover-art stand-ins until real art is dropped in (or set via the CMS). */
const PLACEHOLDER_GRADIENTS = [
  "linear-gradient(140deg,#9cb38a,#4b6b45)",
  "linear-gradient(140deg,#d98f6f,#8a4a2e)",
  "linear-gradient(140deg,#d9b98a,#8f6f3e)",
  "linear-gradient(140deg,#c9afc9,#7a5a7a)",
  "linear-gradient(140deg,#8aa7b3,#3e5f6b)",
];

/** On repeat: what's playing while I build. */
export default function OnRepeat({ songs }: { songs: Song[] }) {
  return (
    <section
      id="on-repeat"
      className="relative overflow-hidden bg-canvas-2 px-[7vw] pb-[18vh] pt-[16vh]"
    >
      <Reveal>
        <div className="mb-4 font-mono text-xs tracking-[.3em] text-accent-ink">
          (05) — ON REPEAT
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mb-[60px] mt-0 font-display text-[clamp(34px,6vw,80px)] font-normal">
          What&apos;s playing while I <em className="text-accent-ink">build</em>
        </h2>
      </Reveal>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-7 gap-y-[52px]">
        {songs.map((song, i) => (
          <Reveal key={`${song.title}-${song.artist}`} delay={i * 0.09}>
            <div
              className="relative aspect-square w-full overflow-hidden rounded-[18px] shadow-[0_18px_40px_rgba(58,48,36,.16)]"
              style={{
                background:
                  PLACEHOLDER_GRADIENTS[i % PLACEHOLDER_GRADIENTS.length],
              }}
            >
              {song.cover ? (
                <Image
                  src={song.cover}
                  alt={`${song.title} cover art`}
                  fill
                  sizes="(max-width: 768px) 50vw, 220px"
                  className="object-cover"
                />
              ) : (
                <span
                  aria-hidden
                  className="absolute inset-0 flex items-center justify-center text-5xl text-white/50"
                >
                  ♫
                </span>
              )}
            </div>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[.14em] text-accent-ink">
              {song.artist}
            </div>
            <div className="mt-1 text-[17px] font-semibold text-ink">
              {song.title}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
