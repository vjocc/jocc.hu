<template>
  <section id="szolgaltatasok" class="bg-subtle">
    <div class="container">
      <SectionHead :label="t('services.label')" :title="t('services.title')">
        <p class="section-intro">{{ t("services.intro") }}</p>
      </SectionHead>

      <ServiceRow
        v-for="(item, i) in items"
        :key="i"
        :title="item.title"
        :desc="item.desc"
        :mailto-subject="item.mailtoSubject"
        :who="item.who"
        :situation="item.situation"
        :who-label="t('services.whoLabel')"
        :situation-label="t('services.situationLabel')"
        :link-text="t('services.linkText')"
      />

      <p class="mono minor-label">{{ t("services.minorLabel") }}</p>
      <ServiceRow
        :title="minor.title"
        :desc="minor.desc"
        :mailto-subject="minor.mailtoSubject"
        :who="minor.who"
        :situation="minor.situation"
        :who-label="t('services.whoLabel')"
        :situation-label="t('services.situationLabel')"
        :link-text="t('services.linkText')"
        variant="minor"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
type ServiceItem = { title: string; desc: string; mailtoSubject: string; who: string; situation: string };

const { t, tm, rt } = useI18n();
const items = computed(() =>
  (tm("services.items") as ServiceItem[]).map((item) => ({
    title: rt(item.title),
    desc: rt(item.desc),
    mailtoSubject: rt(item.mailtoSubject),
    who: rt(item.who),
    situation: rt(item.situation),
  })),
);
const minor = computed(() => {
  const m = tm("services.minor") as ServiceItem;
  return {
    title: rt(m.title),
    desc: rt(m.desc),
    mailtoSubject: rt(m.mailtoSubject),
    who: rt(m.who),
    situation: rt(m.situation),
  };
});
</script>

<style scoped>
.minor-label { margin: var(--space-stack-lg) 0 var(--space-inline-xs); }
</style>
