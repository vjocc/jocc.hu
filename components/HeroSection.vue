<template>
  <section class="hero" id="top">
    <div class="container">
      <div>
        <Badge :text="t('hero.badgeText')" :date="`${t('hero.badgeDatePrefix')} ${appConfig.availabilityUpdated}`" />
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
// T3 (Figma-függő) adja majd meg a badge végleges elrendezését; ez a bekötés csak a
// T5 i18n-csere miatt megszűnt hero.badgeDate kulcs pótlása, hero.badgeDatePrefix +
// app.config.ts availabilityUpdated-dal, ahogy a handoff (T3 HeroSection+Badge sor) kéri.
const { t } = useI18n();
const appConfig = useAppConfig();
const mailHref = computed(
  () => `mailto:vincze.joci@gmail.com?subject=${encodeURIComponent(t("hero.ctaPrimarySubject"))}`,
);
</script>

<style scoped>
.hero { padding: var(--space-stack-lg) 0 var(--space-stack-lg); }
.hero .container { display: grid; grid-template-columns: 1.15fr .85fr; gap: var(--space-stack-lg); align-items: center; }
.hero .eyebrow { margin-top: var(--space-stack-md); }
.hero h1 { font-size: clamp(40px, 5.6vw, 72px); margin-top: var(--space-inline-md); }
.hero .lead { margin-top: var(--space-stack-md); font-size: 20px; color: var(--color-text-muted); max-width: 560px; }
.hero .ctas { display: flex; flex-wrap: wrap; gap: var(--space-inline-sm); margin-top: var(--card-padding); }
.hero figure { margin: 0; position: relative; }
.hero figure img { width: 100%; height: auto; display: block; max-width: 460px; margin-left: auto; }
@media (max-width: 900px) { .hero .container { grid-template-columns: 1fr; } .hero figure img { max-width: 340px; margin: 0 auto; } }
</style>
