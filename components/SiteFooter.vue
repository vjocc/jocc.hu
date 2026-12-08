<template>
  <footer>
    <div class="container">
      <span>{{ t("footer.copyright") }}</span>
      <span>
        <a :href="`mailto:${t('contact.email')}`">{{ t("contact.email") }}</a>
        ·
        <a :href="`tel:${t('contact.phoneHref')}`">{{ t("contact.phoneDisplay") }}</a>
      </span>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

<style scoped>
footer { border-top: 1px solid var(--color-border-default); padding: var(--space-8) 0; }
footer .container { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-4); font-size: 14px; color: var(--color-text-muted); }
footer a { text-decoration: none; }
footer a:hover { text-decoration: underline; }
</style>
