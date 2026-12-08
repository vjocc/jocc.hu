export type ThemeValue = "light" | "dark";
export type CornersValue = "soft" | "sharp";

const THEME_KEY = "jocc-theme";
const CORNERS_KEY = "jocc-corners";

/**
 * Suzan msg 275 (point 1) + msg 278 (correction): the theme/corners switch is a
 * manual toggle only, defaulting to light/soft, no `prefers-color-scheme`
 * auto-detect -- if Nuxt/a module ever defaulted to OS-based dark mode, that default
 * is what gets overridden here, not this requirement.
 *
 * Suzan's correction on HOW the stored preference gets applied: an earlier version of
 * this composable restored the preference in `onMounted`, which runs AFTER Vue
 * hydration -- i.e. after the browser has already painted the SSR-rendered light/soft
 * default. That's a real flash-of-wrong-theme for a returning dark-mode visitor, and
 * worse than the reference's own version of the same risk (the reference's end-of-body
 * script still runs during the single synchronous initial parse of one static file;
 * Nuxt hydration runs only after the JS bundle has downloaded and parsed, a materially
 * longer gap). Fixed with the standard pre-paint pattern: a plain, blocking inline
 * script in <head> (nuxt.config.ts `app.head.script`) reads localStorage and sets
 * `data-theme`/`data-corners` on <html> (and the theme-color meta) BEFORE the browser
 * paints anything -- same localStorage keys and values this file writes, so the two
 * stay in sync by construction, not by convention.
 *
 * Because that inline script already set the real DOM attributes by the time Vue
 * mounts, this composable's job on mount is `syncFromDom()` -- read the attribute the
 * inline script already applied into the reactive ref, so Vue's state matches reality
 * instead of overwriting it back to the SSR default. It deliberately does NOT read
 * localStorage itself on mount; the inline script is the single source of truth for
 * the initial value, this composable only takes over for subsequent user clicks.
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

  function syncFromDom() {
    if (typeof document === "undefined") return;
    const domTheme = document.documentElement.getAttribute("data-theme");
    const domCorners = document.documentElement.getAttribute("data-corners");
    if (domTheme === "light" || domTheme === "dark") theme.value = domTheme;
    if (domCorners === "soft" || domCorners === "sharp") corners.value = domCorners;
  }

  return { theme, corners, setTheme, setCorners, syncFromDom };
}
