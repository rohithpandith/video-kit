import { loadFont } from "@remotion/google-fonts/Baloo2";

export const { fontFamily } = loadFont("normal", { weights: ["500", "700", "800"], subsets: ["latin"] });

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const palette = {
  cream: "#FFF5E8",
  peach: "#FFDCC4",
  apricot: "#FFC39E",
  ink: "#2A2037",
  inkSoft: "#5B4E68",
  white: "#FFFFFF",
  saffron: "#FF8A3D",
  coral: "#FF6B6B",
  mango: "#FFC23D",
  mint: "#5ED3A8",
  teal: "#17A398",
  sky: "#6EC3FF",
  royal: "#4D6BFE",
  plum: "#7C4DDB",
  rose: "#FF7FAF",
  leaf: "#3FB46B",
};

export const skin = {
  light: "#F6C9A4",
  wheat: "#E8AE83",
  medium: "#D09168",
  tan: "#B97A52",
  deep: "#8E5A3B",
};

/** Colours for full-screen key-line cards: [background, text, highlight]. */
export const cardThemes = {
  saffron: ["#FF8A3D", "#2A2037", "#FFFFFF"],
  ink: ["#2A2037", "#FFF5E8", "#FFC23D"],
  teal: ["#17A398", "#FFFFFF", "#FFE07A"],
  plum: ["#7C4DDB", "#FFFFFF", "#FFC23D"],
  mango: ["#FFC23D", "#2A2037", "#D9361F"],
  coral: ["#FF6B6B", "#FFFFFF", "#2A2037"],
} as const;
export type CardTheme = keyof typeof cardThemes;

export const inr = (n: number) => "\u20B9" + Math.round(n).toLocaleString("en-IN");

/** Darken (amt < 0) or lighten (amt > 0) a hex colour. */
export const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
  const r = ch(n >> 16), g = ch((n >> 8) & 255), b = ch(n & 255);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
};
