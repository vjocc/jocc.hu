<script setup lang="ts">
const { t, locale } = useI18n();
const { syncFromDom } = useTheme();

// Suzan msg 278: the pre-paint inline script (nuxt.config.ts) already applied the
// stored preference directly to <html> before this component ever mounts -- this
// only pulls Vue's own reactive state into agreement with that, never the other way
// around (composables/useTheme.ts).
onMounted(() => syncFromDom());

// Suzan msg 305: /en/ never actually got a noindex meta tag -- found alongside the
// detectBrowserLanguage bug (msg 299), and worse combined with it: visitors were being
// auto-redirected there AND it was indexable, the exact thing the handoff's "en stays
// non-public until Jocc approves the copy" rule meant to prevent. Function form of
// useHead (not a plain object) so this re-evaluates if `locale` changes client-side,
// not just on the initial SSR render per URL -- see test/locale-no-auto-redirect.test.ts
// for the real-browser check (robots meta present on /en, absent on /).
useHead(() => ({
  title: t("meta.title"),
  meta: [
    { name: "description", content: t("meta.description") },
    { property: "og:title", content: t("meta.ogTitle") },
    { property: "og:description", content: t("meta.ogDescription") },
    { property: "og:image", content: "https://jocc.hu/img/jocc-hero.webp" },
    { property: "og:type", content: "website" },
    ...(locale.value === "en" ? [{ name: "robots", content: "noindex, nofollow" }] : []),
  ],
  link: [{ rel: "canonical", href: "https://jocc.hu/" }],
}));
</script>

<template>
  <a class="skip" href="#tartalom">{{ t("skipLink") }}</a>
  <NuxtPage />
</template>
