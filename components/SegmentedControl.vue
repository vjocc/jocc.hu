<template>
  <div class="control">
    <p class="mono" :id="labelId">{{ label }}</p>
    <div class="seg" role="group" :aria-labelledby="labelId">
      <button
        v-for="opt in options"
        :key="opt.value"
        type="button"
        :aria-pressed="modelValue === opt.value"
        @click="$emit('update:modelValue', opt.value)"
      >
        {{ opt.text }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  labelId: string;
  modelValue: string;
  options: { value: string; text: string }[];
}>();
defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<style scoped>
/* Only ever used inside SystemSection's forced data-theme="dark" subtree (msg 294/T1),
   so the plain semantic tokens already resolve to the dark palette -- same fix as
   SystemSection/TokenList, see docs/DEVIATIONS.md. */
.control { margin-bottom: var(--space-stack-md); }
.control .mono { color: var(--color-text-muted); }
.seg { display: inline-flex; border: var(--border-width-1) solid var(--color-border-default); border-radius: var(--radius-button); margin-top: var(--space-stack-xs); overflow: hidden; }
.seg button { font: 500 13px/1 var(--font-family-mono); letter-spacing: .06em; text-transform: uppercase; background: transparent; color: var(--color-text-default); border: 0; padding: var(--space-stack-sm) var(--space-inline-md); cursor: pointer; }
.seg button[aria-pressed="true"] { background: var(--color-text-default); color: var(--color-bg-default); }
</style>
