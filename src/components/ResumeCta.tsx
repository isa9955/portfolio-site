import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { site } from "@/lib/site";

/** The paper trail: centered résumé download call-to-action. */
export default function ResumeCta() {
  return (
    <section className="relative bg-canvas px-[7vw] py-[20vh] text-center">
      <Reveal>
        <div className="mb-5 font-mono text-xs tracking-[.3em] text-accent-ink">
          (04) — THE PAPER TRAIL
        </div>
        <h2 className="mx-auto my-0 max-w-[900px] font-display text-[clamp(36px,6vw,88px)] font-normal leading-[1.02]">
          Want the <em className="text-accent-ink">condensed</em> version?
        </h2>
        <div className="mt-11">
          <Magnetic>
            <a
              href={site.resumeUrl}
              download
              className="inline-flex items-center gap-3 rounded-full bg-ink px-10 py-5 text-base font-semibold text-canvas no-underline"
            >
              Download Résumé <span className="font-mono">↓ PDF</span>
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
