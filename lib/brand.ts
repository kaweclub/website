// Brand colours needed in TypeScript (SVG fills, browser theme colour).
// CSS colours live in `app/globals.css`; keep the two in step.

export const themeColor = "#233A8C";

/** Colours for the Turning K on different backgrounds. */
export const markTones = {
  // Follows the theme: these CSS variables are defined in app/globals.css and flip in dark mode.
  light: { spine: "var(--mark-spine)", turn: "var(--mark-turn)", page: "var(--mark-page)" },
  dark: { spine: "#F7F3EA", turn: "#FF8A63", page: "#8EA2F0" },
  adire: { spine: "#F7F3EA", turn: "#F08A5D", page: "#AFBCEB" },
} as const;

export type MarkTone = keyof typeof markTones;

/** The 3D cube field behind the hero: indigo cubes, Osun wave crests. */
export const cubeColors = {
  // Darker than the CSS Adire: the 3D lighting brightens cubes by roughly one shade.
  background: "#101A45",
  base: "#1A2C6D",
  wave: "#E0603A",
} as const;

/** The Adire cloth pattern behind "The name" section. */
export const patternColors = {
  base: "#2E46A0",
  highlight: "#5068BC",
  turn: "#F08A5D",
} as const;
