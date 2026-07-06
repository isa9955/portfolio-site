import Reveal from "@/components/Reveal";
import type { Post } from "@/lib/site";

/** From the notebook: blog list rows. Hover slides via transform, not padding. */
export default function Writing({ posts }: { posts: Post[] }) {
  return (
    <section
      id="writing"
      className="relative bg-canvas px-[7vw] pb-[16vh] pt-[14vh]"
    >
      <Reveal>
        <div className="mb-4 font-mono text-xs tracking-[.3em] text-accent-ink">
          (06) — WRITING
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mb-[50px] mt-0 font-display text-[clamp(34px,6vw,80px)] font-normal">
          From the <em className="text-accent-ink">notebook</em>
        </h2>
      </Reveal>
      <div className="flex flex-col border-t border-[rgba(38,33,28,.14)]">
        {posts.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.06}>
            <a
              href={post.href}
              className="group flex items-center justify-between gap-5 border-b border-[rgba(38,33,28,.14)] px-1 py-[30px] text-ink no-underline transition-colors duration-300 hover:text-accent-ink"
            >
              <span className="inline-block font-display text-[clamp(22px,3vw,38px)] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-[22px]">
                {post.title}
              </span>
              <span className="whitespace-nowrap font-mono text-xs text-[#8a8074]">
                {post.date} →
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
