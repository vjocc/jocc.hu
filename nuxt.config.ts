// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-08",
  devtools: { enabled: false },
  modules: ["@nuxtjs/i18n"],
  css: ["~/assets/css/tokens.css"],

  // ACCEPTANCE.md section 2: hu default, no prefix (today's real URL shape);
  // en behind /en/, not yet indexed/published until Jocc's own text lands.
  i18n: {
    bundle: { optimizeTranslationDirective: false },
    locales: [
      { code: "hu", language: "hu-HU", file: "hu.json" },
      { code: "en", language: "en-US", file: "en.json" },
    ],
    defaultLocale: "hu",
    strategy: "prefix_except_default",
  },

  app: {
    head: {
      // data-theme/data-corners default light/soft on every SSR render -- the inline
      // script below (Suzan msg 278) overwrites these, synchronously, before the
      // browser paints anything, if a stored preference says otherwise. No
      // OS-based prefers-color-scheme auto-detect, manual toggle only (Suzan msg 275).
      htmlAttrs: {
        lang: "hu",
        "data-theme": "light",
        "data-corners": "soft",
      },
      script: [
        {
          // Suzan msg 278: must run BEFORE paint, not after Vue hydration -- this is
          // why it's a plain blocking <script>, not something left to
          // composables/useTheme.ts's onMounted. Same localStorage keys/values that
          // composable reads and writes, kept in sync by sharing the literal strings,
          // not by convention. Deliberately tiny and dependency-free: this exact
          // script's job is to run before anything else does.
          innerHTML: `(function(){try{var t=localStorage.getItem('jocc-theme'),c=localStorage.getItem('jocc-corners'),r=document.documentElement;if(t==='light'||t==='dark')r.setAttribute('data-theme',t);if(c==='soft'||c==='sharp')r.setAttribute('data-corners',c);if(t==='dark'){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#101113')}}catch(e){}})();`,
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
