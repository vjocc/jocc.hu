<template>
  <section id="indulas">
    <div class="container">
      <SectionHead :label="t('packages.label')" :title="t('packages.title')">
        <p class="section-intro">{{ t("packages.intro") }}</p>
      </SectionHead>

      <div class="cards">
        <PackageCard
          v-for="(card, i) in cards"
          :key="i"
          :title="card.title"
          :desc="card.desc"
          :who="card.who"
          :highlight="card.highlight"
          :bullets="card.bullets"
          :mailto-subject="card.mailtoSubject"
          :who-label="t('packages.whoLabel')"
          :get-label="t('packages.getLabel')"
          :cta-text="t('packages.ctaText')"
        />
      </div>

      <div class="steps" :aria-label="t('packages.stepsAriaLabel')">
        <ProcessStep
          v-for="(step, i) in steps"
          :key="i"
          variant="card"
          :num="step.num"
          :title="step.title"
          :desc="step.desc"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type PackageCardData = { title: string; desc: string; who: string; highlight: string; mailtoSubject: string; bullets: string[] };
type StepData = { num: string; title: string; desc: string };

const { t, tm, rt } = useI18n();

const cards = computed(() =>
  (tm("packages.cards") as PackageCardData[]).map((card) => ({
    title: rt(card.title),
    desc: rt(card.desc),
    who: rt(card.who),
    highlight: rt(card.highlight),
    mailtoSubject: rt(card.mailtoSubject),
    bullets: (card.bullets as unknown as string[]).map((b) => rt(b)),
  })),
);

const steps = computed(() =>
  (tm("packages.steps") as StepData[]).map((step) => ({
    num: rt(step.num),
    title: rt(step.title),
    desc: rt(step.desc),
  })),
);
</script>

<style scoped>
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-gutter); }
.steps { margin-top: var(--space-stack-lg); display: grid; grid-template-columns: repeat(4, 1fr); border-top: var(--border-width-1) solid var(--color-border-default); }
@media (max-width: 900px) { .cards { grid-template-columns: 1fr; } .steps { grid-template-columns: 1fr 1fr; gap: 0 var(--space-gutter); } }
@media (max-width: 520px) { .steps { grid-template-columns: 1fr; } }
</style>
