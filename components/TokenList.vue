<template>
  <div class="tokens" aria-live="polite">
    <div v-for="tok in resolved" :key="tok.name">
      <span>{{ tok.name }}</span>
      <span><i v-if="tok.isColor" class="swatch" :style="{ background: tok.value }"></i>{{ tok.value }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
// Suzan msg 259/275, ACCEPTANCE.md section 1: reads the SAME 7 variables the
// reference's own renderTokens() did, via runtime getComputedStyle -- never a
// JS-side duplicate value table, so this can't drift from the CSS tokens themselves.
const NAMES = [
  "--color-bg-default",
  "--color-text-default",
  "--color-action-primary-bg",
  "--color-border-default",
  "--radius-md",
  "--font-display",
  "--font-body",
];

type Token = { name: string; value: string; isColor: boolean };
const resolved = ref<Token[]>([]);

function refresh() {
  if (typeof window === "undefined") return;
  const cs = getComputedStyle(document.documentElement);
  resolved.value = NAMES.map((name) => {
    let value = cs.getPropertyValue(name).trim();
    const isColor = name.includes("color");
    if (name.includes("font")) value = value.split(",")[0]!.replace(/"/g, "");
    return { name, value, isColor };
  });
}

const { theme, corners } = useTheme();
// `flush: "post"` + nextTick: the attribute change (useHead) and this watcher are two
// independent reactive systems triggered by the same theme/corners refs -- this
// ordering gives useHead's DOM patch a chance to land before we read it back.
watch([theme, corners], async () => {
  await nextTick();
  refresh();
}, { flush: "post" });

onMounted(refresh);
</script>

<style scoped>
.tokens { font-family: var(--font-mono); font-size: 13px; border-top: 1px solid #2c2d33; }
.tokens div { display: flex; justify-content: space-between; gap: var(--space-4); padding: 10px 0; border-bottom: 1px solid #2c2d33; }
.tokens span:last-child { color: var(--color-text-inverse-muted); display: flex; align-items: center; gap: 8px; }
.swatch { width: 14px; height: 14px; border-radius: 3px; border: 1px solid #3a3b42; display: inline-block; }
</style>
