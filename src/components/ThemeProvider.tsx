"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useScroll, useMotionValueEvent, MotionValue } from "framer-motion";
import { paletteAt } from "@/lib/theme";

type Mode = "auto" | "dark" | "light";

interface ThemeCtx {
  mode: Mode;
  cycleMode: () => void;
  /** 0 = fully dark hero, 1 = fully calm/light. Follows scroll in `auto`. */
  progress: MotionValue<number>;
}

const Ctx = createContext<ThemeCtx | null>(null);

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

function applyPalette(t: number) {
  const vars = paletteAt(t);
  const root = document.documentElement;
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useScroll();
  const [mode, setMode] = useState<Mode>("auto");
  const modeRef = useRef<Mode>("auto");
  modeRef.current = mode;

  // Drive the palette from scroll while in `auto` mode.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (modeRef.current === "auto") applyPalette(v);
  });

  // Apply immediately whenever the mode is locked (or reset to auto).
  useEffect(() => {
    if (mode === "dark") applyPalette(0);
    else if (mode === "light") applyPalette(1);
    else applyPalette(scrollYProgress.get());
  }, [mode, scrollYProgress]);

  const cycleMode = useCallback(() => {
    setMode((m) => (m === "auto" ? "dark" : m === "dark" ? "light" : "auto"));
  }, []);

  return (
    <Ctx.Provider value={{ mode, cycleMode, progress: scrollYProgress }}>
      {children}
    </Ctx.Provider>
  );
}
