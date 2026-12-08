export type ThemeValue = "light" | "dark";
export type CornersValue = "soft" | "sharp";

const THEME_KEY = "jocc-theme";
const CORNERS_KEY = "jocc-corners";

/**
 * Suzan msg 275, point 1: the theme/corners switch behaves EXACTLY as the reference's
 * own end-of-body script -- manual toggle only, defaulting to light/soft, no
 * `prefers-color-scheme` auto-detect. If Nuxt/a module ever defaulted to OS-based dark
 * mode, that default is what gets overridden here, not this requirement.
 *
 * `useState` (not a plain ref) so SSR renders the same light/soft default every time
 * (matching nuxt.config.ts's static `app.head.htmlAttrs`) -- `restore()` only runs
 * client-side, after mount, exactly the same timing the reference's own script has
 * (its script tag runs at the end of body, after the initial markup -- already
 * hardcoded to light/soft -- has painted). This is a faithful reproduction of that
 * timing, not an improvement on it and not a regression: the reference itself briefly
 * shows the light default before a returning dark-mode visitor's script flips it.
 *
 * `data-theme`/`data-corners` on <html> and the <meta name="theme-color"> value (the
 * one non-CSS side effect of a theme switch in the reference) are both driven through
 * `useHead`, not raw `document.documentElement.setAttribute` calls -- the idiomatic
 * Nuxt way to patch <html> attributes and <head> tags reactively, SSR-safe by
 * construction.
 */
export function useTheme() {
  const theme = useState<ThemeValue>("jocc-theme-state", () => "light");
  const corners = useState<CornersValue>("jocc-corners-state", () => "soft");

  useHead({
    htmlAttrs: {
      "data-theme": theme,
      "data-corners": corners,
    },
    meta: [
      {
        name: "theme-color",
        content: computed(() => (theme.value === "dark" ? "#101113" : "#F3F2EE")),
      },
    ],
  });

  function persist(key: string, value: string) {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, value);
    } catch {
      // Same silent no-op as the reference's own try/catch around localStorage --
      // a private-browsing/storage-blocked visitor just doesn't get persistence,
      // never a broken page.
    }
  }

  function setTheme(value: ThemeValue) {
    theme.value = value;
    persist(THEME_KEY, value);
  }

  function setCorners(value: CornersValue) {
    corners.value = value;
    persist(CORNERS_KEY, value);
  }

  function restore() {
    if (typeof window === "undefined") return;
    try {
      const storedTheme = localStorage.getItem(THEME_KEY);
      const storedCorners = localStorage.getItem(CORNERS_KEY);
      if (storedTheme === "light" || storedTheme === "dark") theme.value = storedTheme;
      if (storedCorners === "soft" || storedCorners === "sharp") corners.value = storedCorners;
    } catch {
      // Same silent no-op as above -- no stored preference is not an error.
    }
  }

  return { theme, corners, setTheme, setCorners, restore };
}
