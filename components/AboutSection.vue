<template>
  <section id="rolam">
    <div class="container about-grid">
      <div>
        <p class="mono">{{ t("about.label") }}</p>
        <h2>{{ t("about.title") }}</h2>
        <p class="story">{{ t("about.story") }}</p>
        <div class="chips" :aria-label="t('about.chipsAriaLabel')">
          <Chip v-for="chip in chips" :key="chip">{{ chip }}</Chip>
        </div>
      </div>
      <div>
        <p class="mono talks-label">{{ t("about.talksLabel") }}</p>
        <div class="talks">
          <TalkItem v-for="(talk, i) in talks" :key="i" :type="talk.type" :title="talk.title" :venue="talk.venue" />
        </div>
        <ArrowLink class="about-link" :href="mailHref">{{ t("about.linkText") }}</ArrowLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Talk = { type: string; title: string; venue: string };

const { t, tm, rt } = useI18n();
const chips = computed(() => (tm("about.chips") as string[]).map((c) => rt(c)));
const talks = computed(() =>
  (tm("about.talks") as Talk[]).map((talk) => ({
    type: rt(talk.type),
    title: rt(talk.title),
    venue: rt(talk.venue),
  })),
);
const mailHref = computed(
  () => `mailto:vincze.joci@gmail.com?subject=${encodeURIComponent(t("about.linkSubject"))}`,
);
</script>

<style scoped>
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-stack-lg); }
.about-grid h2 { margin-top: 12px; font-size: clamp(32px, 4.2vw, 48px); }
.about-grid .story { margin-top: 24px; font-size: 20px; line-height: 1.55; }
.chips { display: flex; flex-wrap: wrap; gap: var(--space-inline-xs); margin-top: var(--space-stack-md); }
.talks-label { margin-bottom: 16px; }
.talks { border-top: var(--border-width-1) solid var(--color-border-default); }
.about-link { margin-top: var(--space-stack-md); }
@media (max-width: 900px) { .about-grid { grid-template-columns: 1fr; } }
</style>
