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

// Suzan msg 291 / Trillian's find: the earlier `watch([theme, corners], { flush:
// "post" }) + await nextTick()` was wrong for the same reason the theme-toggle test
// was flaky (see reference_unhead_dom_patch_is_macrotask memory / test/theme.test.ts)
// -- nextTick resolves on a microtask, but @unhead/vue writes data-theme/data-corners
// via a REAL setTimeout(fn, 0) macrotask. All pending microtasks always drain before
// the next macrotask runs, so refresh() ran deterministically BEFORE the attribute it
// reads had actually changed -- not a rare race, a guaranteed-stale read every time
// (confirmed with a failing test before this fix, see test/token-list-timing.test.ts).
//
// Fix: react to the actual DOM mutation instead of guessing how many ticks it takes.
// This also means TokenList no longer needs to know theme/corners refs exist at all --
// it only cares that the attribute it reads has changed, regardless of what wrote it.
let observer: MutationObserver | undefined;

onMounted(() => {
  refresh();
  observer = new MutationObserver(refresh);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-corners"],
  });
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
.tokens { font-family: var(--font-mono); font-size: 13px; border-top: 1px solid #2c2d33; }
.tokens div { display: flex; justify-content: space-between; gap: var(--space-4); padding: 10px 0; border-bottom: 1px solid #2c2d33; }
.tokens span:last-child { color: var(--color-text-inverse-muted); display: flex; align-items: center; gap: 8px; }
.swatch { width: 14px; height: 14px; border-radius: 3px; border: 1px solid #3a3b42; display: inline-block; }
</style>
