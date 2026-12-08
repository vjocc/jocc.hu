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
a { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-4) 0; border-bottom: 1px solid var(--color-border-default); font-family: var(--font-display); font-size: clamp(22px, 2.6vw, 30px); color: var(--color-text-accent); text-decoration: none; font-weight: 500; }
a:hover { text-decoration: underline; text-underline-offset: 6px; }
</style>
