<template>
  <span class="badge">
    <span class="dot" aria-hidden="true"></span>{{ text }} <span class="mono">{{ date }}</span>
  </span>
</template>

<script setup lang="ts">
defineProps<{ text: string; date: string }>();
</script>

<style scoped>
.badge { display: inline-flex; align-items: center; gap: var(--space-inline-xs); border: var(--border-width-1) solid var(--color-border-default); background: var(--color-bg-default); border-radius: var(--radius-full); padding: 6px 14px; font-size: 14px; }
.badge .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--color-status-available); box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-status-available) 20%, transparent); }
.badge .mono { font-size: 11px; margin-left: 4px; }
</style>
