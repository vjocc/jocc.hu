<template>
  <a class="link" :href="href">
    <slot />
    <IconsArrowIcon />
  </a>
</template>

<script setup lang="ts">
defineProps<{ href: string }>();
</script>

<style scoped>
.link { color: var(--color-text-accent); font-weight: 500; text-decoration: none; display: inline-flex; gap: 6px; align-items: center; }
.link:hover { text-decoration: underline; text-underline-offset: 4px; }
</style>
