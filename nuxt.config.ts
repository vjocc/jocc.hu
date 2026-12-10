// https://nuxt.com/docs/api/configuration/nuxt-config
import { THEME_INIT_SCRIPT } from "./utils/themeInitScript";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-08",
  devtools: { enabled: false },
  modules: ["@nuxtjs/i18n"],
  css: ["~/assets/css/tokens.css"],

  // ACCEPTANCE.md section 2: hu default, no prefix (today's real URL shape);
  // en behind /en/, not yet indexed/published until Jocc's own text lands.
  //
  // Suzan msg 299, found in a real browser (static/curl analysis can't see this --
  // the Accept-Language-based redirect is client-side only): @nuxtjs/i18n's
  // `detectBrowserLanguage` is ON by default (redirectOn: "root"), so any visitor
  // with an English-preferring browser landed on "/" got silently redirected to
  // "/en", a locale this project wants non-public until Jocc approves the copy.
  // Explicit `false` here, not a redirect blocked somewhere else, so the behavior
  // stays declared in the one place that already owns i18n routing. Locale switching
  // is now exclusively intentional: typing /en/ directly (there is no switcher UI
  // built yet to click).
  //
  // Suzan msg 308/311, worth stating precisely rather than asserting protections
  // that don't exist (the exact nginx-comment failure class from September -- a
  // comment claiming something is already true is worse than no comment, because
  // someone will build on it): `/en` carries a real `noindex` meta (app.vue,
  // locale-conditional), verified with a real browser in
  // test/locale-no-auto-redirect.test.ts. There is no sitemap module and no
  // language-switcher UI anywhere in this project (measured: `grep -rni sitemap`
  // and a search for switchLocalePath/setLocale/localePath both come up empty
  // except this comment itself) -- so right now `/en` is reachable only by typing
  // the URL directly. Whichever commit later adds a sitemap or a switcher is the
  // one responsible for excluding/hiding `/en` from it, not this comment.
  i18n: {
    bundle: { optimizeTranslationDirective: false },
    locales: [
      { code: "hu", language: "hu-HU", file: "hu.json" },
      { code: "en", language: "en-US", file: "en.json" },
    ],
    defaultLocale: "hu",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
  },

  app: {
    head: {
      // data-theme/data-style default light/hybrid on every SSR render (matches
      // app.config.ts's theme.defaultTheme/defaultStyle) -- the inline script below
      // (Suzan msg 278) overwrites these, synchronously, before the browser paints
      // anything, if a stored preference says otherwise. No OS-based
      // prefers-color-scheme auto-detect, manual toggle only (Suzan msg 275).
      // data-corners retired per msg 294/T1 -- corner rounding is now part of the
      // style, not a separate axis.
      htmlAttrs: {
        lang: "hu",
        "data-theme": "light",
        "data-style": "hybrid",
      },
      script: [
        {
          // Suzan msg 278/281/283, docs/DEVIATIONS.md #2: must run BEFORE paint, not
          // after Vue hydration -- this is why it's a plain blocking <script>, not
          // something left to composables/useTheme.ts's onMounted. Imported from
          // utils/themeInitScript.ts (not retyped here) so the test in
          // test/theme.test.ts can execute and assert on the exact deployed string,
          // never a copy that could drift from it.
          innerHTML: THEME_INIT_SCRIPT,
        },
      ],
      link: [
        // Suzan msg 275 / ACCEPTANCE.md: self-hosted preload hints for the two fonts
        // used above the fold (hero h1 = Bricolage, body/lead = Geist 400) -- the
        // reference's own perf optimization, not dropped in the rebuild.
        { rel: "preload", href: "/fonts/bricolage-grotesque-latin-wght-normal.woff2", as: "font", type: "font/woff2", crossorigin: "anonymous" },
        { rel: "preload", href: "/fonts/geist-sans-latin-400-normal.woff2", as: "font", type: "font/woff2", crossorigin: "anonymous" },
        // Favicon/app-icon (Suzan msg 275, question 3 of ACCEPTANCE.md section 5):
        // absent from the reference, built now per her explicit decision -- a simple
        // "J" mark using the site's own brand color (--cobalt-600, #2B38E8) and soft
        // corner radius, not a new brand concept. SVG primary (modern browsers), PNG
        // fallbacks for the rest; favicon.ico is the same 32px PNG under that name,
        // which every real client accepts despite the extension.
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      ],
    },
  },
});
