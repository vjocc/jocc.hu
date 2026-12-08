<template>
  <a class="btn" :class="variant === 'primary' ? 'btn-primary' : 'btn-secondary'" :href="href">
    <slot />
    <IconsArrowIcon v-if="arrow" />
  </a>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    href: string;
    variant?: "primary" | "secondary";
    arrow?: boolean;
  }>(),
  { variant: "primary", arrow: false },
);
</script>

<style scoped>
.btn { display: inline-flex; align-items: center; gap: var(--space-2); font: 500 16px/1 var(--font-body); padding: 14px 22px; border-radius: var(--radius-md); text-decoration: none; border: 1.5px solid transparent; cursor: pointer; transition: background .15s, border-color .15s; }
.btn-primary { background: var(--color-action-primary-bg); color: var(--color-action-primary-text); }
.btn-primary:hover { background: var(--color-action-primary-bg-hover); }
.btn-secondary { border-color: var(--color-border-strong); color: var(--color-text-default); background: transparent; }
.btn-secondary:hover { background: var(--color-bg-subtle); }
</style>
