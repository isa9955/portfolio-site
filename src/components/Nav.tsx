"use client";

const links = [
  { label: "My story", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

/** Dark pill navigation hanging from the top center of the viewport. */
export default function Nav() {
  return (
    <nav className="pointer-events-auto fixed left-1/2 top-0 z-[110] -translate-x-1/2">
      <div className="flex items-center gap-[clamp(16px,3vw,52px)] rounded-b-[22px] bg-night px-[clamp(20px,3.4vw,42px)] py-3.5 shadow-[0_12px_34px_rgba(0,0,0,.28)]">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="whitespace-nowrap text-[13px] tracking-[.01em] text-[rgba(225,224,204,.8)] no-underline transition-colors duration-200 hover:text-cream"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
