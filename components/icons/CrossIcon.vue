<template>
  <svg class="cross" :class="position" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M7 0v14M0 7h14" stroke="currentColor" />
  </svg>
</template>

<script setup lang="ts">
defineProps<{ position: "tl" | "br" }>();
</script>

<style scoped>
.cross { position: absolute; width: 14px; height: 14px; color: var(--color-text-muted); }
.cross.tl { left: -7px; top: -7px; }
.cross.br { right: -7px; bottom: -7px; }
</style>
