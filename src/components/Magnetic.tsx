"use client";

import { useRef, type ReactNode } from "react";

/**
 * Magnetic hover: the wrapped element leans toward the cursor.
 * Pointer-only and transform-only; inert for touch devices and
 * reduced-motion visitors (no listeners fire without a fine pointer hover).
 */
export default function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * strength}px, ${dy * strength * 1.3}px)`;
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={className}
      style={{
        display: "inline-flex",
        transition: "transform .3s cubic-bezier(.16,1,.3,1)",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
