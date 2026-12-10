<template>
  <div class="tokens" aria-live="polite">
    <div v-for="tok in resolved" :key="tok.name">
      <span>{{ tok.name }}</span>
      <span><i v-if="tok.isColor" class="swatch" :style="{ background: tok.value }"></i>{{ tok.value }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
// Suzan msg 259/275, ACCEPTANCE.md section 1: reads the SAME variables the
// reference's own renderTokens() did, via runtime getComputedStyle -- never a
// JS-side duplicate value table, so this can't drift from the CSS tokens themselves.
// Names updated per msg 294/T1 to the v2 semantic tokens (--radius-md/--font-body were
// project-local names from the v1 hand-authored tokens, replaced by the Figma export's
// --radius-button/--font-family-body; full rename list in docs/DEVIATIONS.md).
const NAMES = [
  "--color-bg-default",
  "--color-text-default",
  "--color-action-primary-bg",
  "--color-border-default",
  "--radius-button",
  "--font-family-display",
  "--font-family-body",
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
// This also means TokenList no longer needs to know theme/style refs exist at all --
// it only cares that the attribute it reads has changed, regardless of what wrote it.
// data-corners -> data-style per msg 294/T1 (corners retired, folded into style).
let observer: MutationObserver | undefined;

onMounted(() => {
  refresh();
  observer = new MutationObserver(refresh);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-style"],
  });
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
/* Always rendered inside SystemSection's forced data-theme="dark" subtree (msg
   294/T1), so the plain (non-"inverse") semantic tokens already resolve to the dark
   palette here -- same fix as SystemSection/SegmentedControl, see docs/DEVIATIONS.md. */
.tokens { font-family: var(--font-family-mono); font-size: 13px; border-top: var(--border-width-1) solid var(--color-border-default); }
.tokens div { display: flex; justify-content: space-between; gap: var(--space-gutter); padding: var(--space-stack-xs) 0; border-bottom: var(--border-width-1) solid var(--color-border-default); }
.tokens span:last-child { color: var(--color-text-muted); display: flex; align-items: center; gap: var(--space-stack-xs); }
.swatch { width: 14px; height: 14px; border-radius: var(--radius-badge); border: var(--border-width-1) solid var(--color-border-default); display: inline-block; }
</style>
