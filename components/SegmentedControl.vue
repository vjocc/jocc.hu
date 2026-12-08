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
.control { margin-bottom: var(--space-6); }
.control .mono { color: var(--color-text-inverse-muted); }
.seg { display: inline-flex; border: 1px solid #3a3b42; border-radius: var(--radius-md); margin-top: var(--space-2); overflow: hidden; }
.seg button { font: 500 13px/1 var(--font-mono); letter-spacing: .06em; text-transform: uppercase; background: transparent; color: var(--color-text-inverse); border: 0; padding: 12px 16px; cursor: pointer; }
.seg button[aria-pressed="true"] { background: var(--color-text-inverse); color: var(--color-bg-inverse); }
</style>
