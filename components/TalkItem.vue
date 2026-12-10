<template>
  <div>
    <p class="mono">{{ type }}</p>
    <p><strong>{{ title }}</strong><span>{{ venue }}</span></p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ type: string; title: string; venue: string }>();
</script>

<style scoped>
div { display: grid; grid-template-columns: 110px 1fr; gap: var(--space-inline-md); padding: var(--space-inline-md) 0; border-bottom: var(--border-width-1) solid var(--color-border-default); }
.mono { color: var(--color-text-accent); padding-top: 3px; }
strong { font-weight: 600; display: block; }
span { color: var(--color-text-muted); font-size: 15px; }
</style>
