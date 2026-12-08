<template>
  <section class="hero" id="top">
    <div class="container">
      <div>
        <Badge :text="t('hero.badgeText')" :date="t('hero.badgeDate')" />
        <p class="mono eyebrow">{{ t("hero.eyebrow") }}</p>
        <h1>{{ t("hero.title") }}</h1>
        <p class="lead">{{ t("hero.lead") }}</p>
        <div class="ctas">
          <Button :href="mailHref" variant="primary" arrow>{{ t("hero.ctaPrimary") }}</Button>
          <Button href="#szolgaltatasok" variant="secondary">{{ t("hero.ctaSecondary") }}</Button>
        </div>
      </div>
      <figure>
        <img src="/img/jocc-hero.webp" width="1122" height="1402" :alt="t('hero.imageAlt')" />
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
const mailHref = computed(
  () => `mailto:vincze.joci@gmail.com?subject=${encodeURIComponent(t("hero.ctaPrimarySubject"))}`,
);
</script>

<style scoped>
.hero { padding: var(--space-16) 0 var(--space-12); }
.hero .container { display: grid; grid-template-columns: 1.15fr .85fr; gap: var(--space-12); align-items: center; }
.hero .eyebrow { margin-top: var(--space-6); }
.hero h1 { font-size: clamp(40px, 5.6vw, 72px); margin-top: var(--space-4); }
.hero .lead { margin-top: var(--space-6); font-size: 20px; color: var(--color-text-muted); max-width: 560px; }
.hero .ctas { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-8); }
.hero figure { margin: 0; position: relative; }
.hero figure img { width: 100%; height: auto; display: block; max-width: 460px; margin-left: auto; }
@media (max-width: 900px) { .hero .container { grid-template-columns: 1fr; } .hero figure img { max-width: 340px; margin: 0 auto; } }
@media (max-width: 760px) { .hero { padding-top: var(--space-8); } }
</style>
