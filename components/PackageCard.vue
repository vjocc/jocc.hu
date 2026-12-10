<template>
  <article class="card">
    <h3>{{ title }}</h3>
    <p class="desc">{{ desc }}</p>
    <div class="who"><p class="mono">{{ whoLabel }}</p><p>{{ who }}</p></div>
    <div class="get">
      <p class="mono">{{ getLabel }}</p>
      <p class="highlight">{{ highlight }}</p>
      <ul>
        <li v-for="bullet in bullets" :key="bullet"><IconsCheckIcon />{{ bullet }}</li>
      </ul>
    </div>
    <div class="spacer"></div>
    <Button :href="mailHref" variant="secondary" arrow>{{ ctaText }}</Button>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  desc: string;
  who: string;
  highlight: string;
  bullets: string[];
  mailtoSubject: string;
  whoLabel: string;
  getLabel: string;
  ctaText: string;
}>();

const mailHref = computed(
  () => `mailto:vincze.joci@gmail.com?subject=${encodeURIComponent(props.mailtoSubject)}`,
);
</script>

<style scoped>
.card { background: var(--color-bg-default); border: var(--border-width-1) solid var(--color-border-default); border-radius: var(--radius-card); padding: var(--card-padding); display: flex; flex-direction: column; }
.card h3 { font-size: 26px; }
.card .desc { margin-top: var(--space-inline-sm); color: var(--color-text-muted); font-size: 16px; }
.card .who { margin-top: var(--space-stack-md); }
.card .who p { margin-top: 4px; font-size: 15px; }
.card .get { margin-top: var(--space-stack-md); }
.card .highlight { margin-top: 4px; font-family: var(--font-family-display); font-weight: 600; font-size: 19px; }
.card ul { list-style: none; padding: 0; margin: var(--space-inline-sm) 0 0; display: grid; gap: var(--space-inline-xs); font-size: 15px; }
.card li { display: flex; gap: var(--space-inline-xs); }
.card li svg { flex: none; margin-top: 4px; color: var(--color-text-accent); }
.card .spacer { flex: 1; min-height: var(--card-padding); }
/* Card-specific override of the shared Button -- the reference does this per
   context (`.card .btn`), not as a Button variant, so it stays here rather than
   becoming a new Button prop. */
.card :deep(.btn) { margin-top: auto; justify-content: space-between; }
</style>
