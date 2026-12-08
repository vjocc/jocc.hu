import { defineVitestConfig } from "@nuxt/test-utils/config";

// Suzan msg 281: no Playwright/Chromium on this 550MB-shared box. happy-dom gives a
// real DOM (document.documentElement, localStorage, click events) without a browser
// binary -- exactly enough to test the theme/corners toggle's actual behavior
// (attribute changes, persistence, restore), not its pixels.
export default defineVitestConfig({
  test: {
    environment: "nuxt",
    environmentOptions: {
      nuxt: {
        domEnvironment: "happy-dom",
      },
    },
  },
});
