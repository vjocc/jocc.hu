<template>
  <a :href="href">
    <slot name="icon" />
    {{ label }}
  </a>
</template>

<script setup lang="ts">
defineProps<{ href: string; label: string }>();
</script>

<style scoped>
a { display: flex; align-items: center; gap: var(--space-inline-sm); padding: var(--space-inline-md) 0; border-bottom: var(--border-width-1) solid var(--color-border-default); font-family: var(--font-family-display); font-size: clamp(22px, 2.6vw, 30px); color: var(--color-text-accent); text-decoration: none; font-weight: 500; }
a:hover { text-decoration: underline; text-underline-offset: 6px; }
</style>
