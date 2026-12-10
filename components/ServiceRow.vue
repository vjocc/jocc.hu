<template>
  <div class="svc" :class="{ minor: variant === 'minor' }">
    <div>
      <h3>{{ title }}</h3>
      <p class="desc">{{ desc }}</p>
      <ArrowLink class="link" :href="mailHref">{{ linkText }}</ArrowLink>
    </div>
    <div class="meta">
      <div><p class="mono">{{ whoLabel }}</p><p>{{ who }}</p></div>
      <div><p class="mono">{{ situationLabel }}</p><p>{{ situation }}</p></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  desc: string;
  mailtoSubject: string;
  who: string;
  situation: string;
  whoLabel: string;
  situationLabel: string;
  linkText: string;
  variant?: "normal" | "minor";
}>();

const mailHref = computed(
  () => `mailto:vincze.joci@gmail.com?subject=${encodeURIComponent(props.mailtoSubject)}`,
);
</script>

<style scoped>
.svc { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-stack-lg); padding: var(--card-padding) 0; border-top: var(--border-width-1) solid var(--color-border-default); }
/* Only the last .svc on the page (the "minor" one) is also the last div-type element
   among the Services section's own siblings -- this pseudo-class is structural, not
   class-based, so it still resolves correctly even though each row is its own
   component instance (Suzan msg 275: verified against the reference's actual DOM
   order, not assumed). */
.svc:last-of-type { border-bottom: var(--border-width-1) solid var(--color-border-default); }
.svc h3 { font-size: clamp(26px, 3vw, 34px); }
.svc .desc { margin-top: var(--space-inline-sm); color: var(--color-text-muted); }
.svc .link { margin-top: var(--space-inline-md); }
.svc .meta { display: grid; gap: var(--space-inline-md); }
.svc .meta p { margin-top: 4px; }
.svc.minor h3 { font-size: 24px; }
@media (max-width: 760px) { .svc { grid-template-columns: 1fr; gap: var(--space-stack-md); } }
</style>
