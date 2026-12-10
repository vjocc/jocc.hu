<template>
  <span class="chip"><slot /></span>
</template>

<style scoped>
.chip { font-family: var(--font-family-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; border: var(--border-width-1) solid var(--color-border-strong); border-radius: var(--radius-button); padding: 8px 12px; }
</style>
