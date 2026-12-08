<script setup lang="ts">
const { t } = useI18n();
const { restore } = useTheme();

// Reference's own script runs at the end of body, after the light/soft-default markup
// has already painted -- onMounted here reproduces that same timing for the
// localStorage-restored preference (composables/useTheme.ts).
onMounted(() => restore());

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
