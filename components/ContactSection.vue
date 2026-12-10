<template>
  <section id="kapcsolat" class="contact bg-subtle">
    <div class="container">
      <div>
        <h2>{{ t("contact.title") }}</h2>
        <p class="lead">{{ t("contact.lead") }}</p>
        <div class="next">
          <ProcessStep v-for="(step, i) in steps" :key="i" variant="line" :num="step.num" :text="step.text" />
        </div>
      </div>
      <div class="contact-list">
        <ContactLink :href="mailHref" :label="t('contact.email')">
          <template #icon><IconsMailIcon /></template>
        </ContactLink>
        <ContactLink :href="`tel:${t('contact.phoneHref')}`" :label="t('contact.phoneDisplay')">
          <template #icon><IconsPhoneIcon /></template>
        </ContactLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Step = { num: string; text: string };

const { t, tm, rt } = useI18n();
const steps = computed(() =>
  (tm("contact.steps") as Step[]).map((step) => ({ num: rt(step.num), text: rt(step.text) })),
);
const mailHref = computed(
  () => `mailto:${t("contact.email")}?subject=${encodeURIComponent(t("contact.emailSubject"))}`,
);
</script>

<style scoped>
.contact .container { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-stack-lg); align-items: start; }
.contact h2 { font-size: clamp(40px, 5vw, 64px); }
.contact .lead { margin-top: var(--space-inline-md); font-size: 20px; color: var(--color-text-muted); }
.next { margin-top: var(--card-padding); display: grid; gap: var(--space-inline-sm); }
.contact-list { display: grid; gap: 0; border-top: var(--border-width-1) solid var(--color-border-default); }
@media (max-width: 900px) { .contact .container { grid-template-columns: 1fr; } }
</style>
