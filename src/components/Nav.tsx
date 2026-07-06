"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Maximize2, Minimize2, SunMedium, Moon, RotateCcw } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { site } from "@/lib/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

function UtilityButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-full text-ink/70 transition-colors hover:bg-ink/10 hover:text-ink"
    >
      {children}
    </button>
  );
}

export default function Nav() {
  const { mode, cycleMode } = useTheme();
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const themeIcon =
    mode === "light" ? (
      <SunMedium size={17} />
    ) : mode === "dark" ? (
      <Moon size={17} />
    ) : (
      <SunMedium size={17} className="opacity-60" />
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-content items-center justify-between px-4 py-4 sm:px-6">
        {/* Utility cluster (fullscreen / theme / back-to-top) */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1 backdrop-blur-md"
        >
          <UtilityButton
            onClick={toggleFullscreen}
            label={isFull ? "Exit fullscreen" : "Fullscreen"}
          >
            {isFull ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </UtilityButton>
          <UtilityButton
            onClick={cycleMode}
            label={`Theme: ${mode} (click to change)`}
          >
            {themeIcon}
          </UtilityButton>
          <UtilityButton onClick={scrollTop} label="Back to top">
            <RotateCcw size={16} />
          </UtilityButton>
        </motion.div>

        {/* Pill navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 text-sm text-ink/75 transition-colors hover:bg-ink/10 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </motion.nav>

        {/* Compact name badge on mobile (nav collapses) */}
        <Link
          href="/"
          className="rounded-full border border-line bg-surface/60 px-4 py-2 font-display text-sm backdrop-blur-md md:hidden"
        >
          {site.name}
        </Link>
      </div>
    </header>
  );
}
