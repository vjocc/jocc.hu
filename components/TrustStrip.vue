<template>
  <div class="trust">
    <div class="container">
      <div class="trust-grid">
        <IconsCrossIcon position="tl" />
        <IconsCrossIcon position="br" />
        <div v-for="item in items" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tm, rt } = useI18n();
const items = computed(() =>
  (tm("trust.items") as { title: string; desc: string }[]).map((item) => ({
    title: rt(item.title),
    desc: rt(item.desc),
  })),
);
</script>

<style scoped>
.trust { padding: 0 0 var(--space-section-y); }
.trust-grid { display: grid; grid-template-columns: repeat(4, 1fr); border: var(--border-width-1) solid var(--color-border-default); border-radius: var(--radius-card); background: var(--color-bg-default); position: relative; }
.trust-grid > div { padding: var(--space-stack-md); border-left: var(--border-width-1) solid var(--color-border-default); }
.trust-grid > div:first-child { border-left: 0; }
.trust-grid h3 { font-size: 24px; }
.trust-grid p { margin-top: var(--space-inline-xs); color: var(--color-text-muted); font-size: 15px; line-height: 1.5; }
@media (max-width: 900px) { .trust-grid { grid-template-columns: 1fr 1fr; } .trust-grid > div:nth-child(3) { border-left: 0; } .trust-grid > div:nth-child(n+3) { border-top: var(--border-width-1) solid var(--color-border-default); } }
@media (max-width: 520px) { .trust-grid { grid-template-columns: 1fr; } .trust-grid > div { border-left: 0 !important; } .trust-grid > div + div { border-top: var(--border-width-1) solid var(--color-border-default); } }
</style>
