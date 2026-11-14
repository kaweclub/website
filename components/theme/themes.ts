import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";

/** The three choices offered by the theme controls. */
export const THEMES: readonly { value: "light" | "dark" | "system"; label: string; icon: LucideIcon }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];
