// Two palettes the site morphs between as you scroll.
// Each token is an [r, g, b] triplet (matches the CSS variables in globals.css).

export type Rgb = [number, number, number];

export interface Palette {
  ink: Rgb; // primary text
  surface: Rgb; // page background
  muted: Rgb; // secondary text
  line: Rgb; // hairline borders
  accent: Rgb; // links / highlights
}

// Top of page: dark, warm, cinematic (matches the atmospheric hero).
export const DARK: Palette = {
  ink: [237, 232, 222],
  surface: [12, 11, 10],
  muted: [150, 143, 133],
  line: [42, 38, 34],
  accent: [217, 160, 102], // warm amber
};

// Bottom of page: calm, cool, editorial daylight.
export const LIGHT: Palette = {
  ink: [23, 23, 27],
  surface: [244, 242, 237],
  muted: [110, 108, 104],
  line: [220, 217, 210],
  accent: [59, 78, 110], // cool slate-blue
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpRgb = (a: Rgb, b: Rgb, t: number): string =>
  `${Math.round(lerp(a[0], b[0], t))} ${Math.round(
    lerp(a[1], b[1], t)
  )} ${Math.round(lerp(a[2], b[2], t))}`;

/**
 * Returns the interpolated CSS-variable values for a given scroll progress
 * `t` in [0, 1]. Progress 0 = fully dark/cinematic, 1 = fully calm/light.
 */
export function paletteAt(t: number): Record<string, string> {
  const c = Math.min(1, Math.max(0, t));
  return {
    "--ink": lerpRgb(DARK.ink, LIGHT.ink, c),
    "--surface": lerpRgb(DARK.surface, LIGHT.surface, c),
    "--muted": lerpRgb(DARK.muted, LIGHT.muted, c),
    "--line": lerpRgb(DARK.line, LIGHT.line, c),
    "--accent": lerpRgb(DARK.accent, LIGHT.accent, c),
  };
}
