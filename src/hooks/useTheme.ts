import { useCallback, useState } from "react";

export type Theme = "dark" | "light";
const root = document.documentElement;

/** Same rule as the original: saved choice first, then the system setting. */
export function initTheme() {
  let saved: string | null = null;
  try { saved = localStorage.getItem("prince-theme"); } catch { /* storage blocked */ }
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark");
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => (root.dataset.theme as Theme) || "dark");
  const toggle = useCallback(() => {
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("prince-theme", next); } catch { /* storage blocked */ }
    setThemeState(next);
  }, []);
  return { theme, toggle };
}
