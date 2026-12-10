<template>
  <header class="site">
    <div class="container">
      <a class="brand" href="#top" :aria-label="t('header.brandAria')">
        <strong>{{ t("header.brandName") }}</strong><span>{{ t("header.brandSub") }}</span>
      </a>
      <nav class="main" :aria-label="t('header.navAriaLabel')">
        <a class="nav" href="#szolgaltatasok">{{ t("header.navServices") }}</a>
        <a class="nav" href="#rolam">{{ t("header.navAbout") }}</a>
        <a class="nav" href="#kapcsolat">{{ t("header.navContact") }}</a>
        <Button href="#kapcsolat" variant="primary">{{ t("header.navCta") }}</Button>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

<style scoped>
header.site { position: sticky; top: 0; z-index: 5; background: color-mix(in srgb, var(--color-bg-default) 88%, transparent); backdrop-filter: blur(10px); border-bottom: 1px solid var(--color-border-default); }
header.site .container { display: flex; align-items: center; justify-content: space-between; height: 72px; gap: var(--space-gutter); }
.brand { text-decoration: none; line-height: 1.1; }
.brand strong { font-family: var(--font-family-display); font-size: 22px; display: block; letter-spacing: -0.02em; }
.brand span { font-family: var(--font-family-mono); font-size: 11px; letter-spacing: .1em; color: var(--color-text-muted); }
nav.main { display: flex; align-items: center; gap: var(--space-stack-lg); }
nav.main a.nav { font-family: var(--font-family-mono); font-size: 13px; letter-spacing: .08em; text-transform: uppercase; text-decoration: none; }
nav.main a.nav:hover { color: var(--color-text-accent); }
@media (max-width: 760px) { nav.main a.nav { display: none; } }
</style>
