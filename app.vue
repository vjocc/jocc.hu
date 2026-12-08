<script setup lang="ts">
const { t } = useI18n();
const { syncFromDom } = useTheme();

// Suzan msg 278: the pre-paint inline script (nuxt.config.ts) already applied the
// stored preference directly to <html> before this component ever mounts -- this
// only pulls Vue's own reactive state into agreement with that, never the other way
// around (composables/useTheme.ts).
onMounted(() => syncFromDom());

useHead({
  title: t("meta.title"),
  meta: [
    { name: "description", content: t("meta.description") },
    { property: "og:title", content: t("meta.ogTitle") },
    { property: "og:description", content: t("meta.ogDescription") },
    { property: "og:image", content: "https://jocc.hu/img/jocc-hero.webp" },
    { property: "og:type", content: "website" },
  ],
  link: [{ rel: "canonical", href: "https://jocc.hu/" }],
});
</script>

<template>
  <a class="skip" href="#tartalom">{{ t("skipLink") }}</a>
  <NuxtPage />
</template>
