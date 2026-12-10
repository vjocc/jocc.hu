<template>
  <div class="step" :class="variant">
    <p v-if="variant === 'card'" class="mono">{{ num }}</p>
    <span v-else class="mono">{{ num }}</span>
    <template v-if="variant === 'card'">
      <h4>{{ title }}</h4>
      <p>{{ desc }}</p>
    </template>
    <span v-else>{{ text }}</span>
  </div>
</template>

<script setup lang="ts">
// Trillian, docs/ACCEPTANCE.md section 3: one component for both the Packages-section
// 4-step card grid and the Contact-section 3-step line list -- same ordinal+text
// pattern, genuinely different markup/CSS per the reference (p+h4+p in a bordered
// card vs. two spans in a plain flex row), so "one component" here means one
// parameterized file, not one identical template.
withDefaults(
  defineProps<{
    num: string;
    variant?: "card" | "line";
    title?: string;
    desc?: string;
    text?: string;
  }>(),
  { variant: "card" },
);
</script>

<style scoped>
.step.card { padding: var(--space-stack-md) var(--space-stack-md) 0 0; }
.step.card h4 { font: 600 17px/1.3 var(--font-family-body); margin: var(--space-stack-xs) 0 4px; }
.step.card p { color: var(--color-text-muted); font-size: 15px; }
.step.line { display: flex; gap: var(--space-inline-sm); align-items: baseline; }
.step.line .mono { color: var(--color-text-accent); }
</style>
