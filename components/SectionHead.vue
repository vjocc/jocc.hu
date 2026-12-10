<template>
  <div class="section-head" :class="{ 'no-margin': noMargin }">
    <p class="mono">{{ label }}</p>
    <h2>{{ title }}</h2>
    <slot />
  </div>
</template>

<script setup lang="ts">
// Shared by Services/Packages/System/About (Trillian, docs/ACCEPTANCE.md section 3):
// the mono label + H2 pair is byte-identical in every one of the reference's section
// intros, even where the raw HTML didn't literally wrap it in the same div/class (About
// has no `.section-head` wrapper in the reference and repeats the H2's font-size
// inline instead -- that redundant inline style is exactly the kind of "same pattern,
// copy-pasted instead of shared" this component replaces). Only the *trailing*
// paragraph(s) differ enough per section (muted 19px intro vs. About's larger `.story`
// vs. System's extra `.business` line) that they stay out of this component, passed in
// via the default slot and styled by whichever section renders them. A section needing
// a different label/paragraph color (System, on its inverse/dark background) reaches in
// with its own `:deep(.section-head ...)` rule rather than this component taking a
// color prop -- the color is a fact about the PARENT section's background, not about
// this component.
withDefaults(
  defineProps<{
    label: string;
    title: string;
    // System section only: the inverse ("rendszer") section sits directly above its own
    // grid with its own top margin, so the reference's section-head there has
    // `style="margin-bottom:0"` to avoid doubling the gap.
    noMargin?: boolean;
  }>(),
  { noMargin: false },
);
</script>

<style scoped>
.section-head { max-width: 720px; margin-bottom: var(--space-stack-lg); }
.section-head.no-margin { margin-bottom: 0; }
.section-head h2 { font-size: clamp(32px, 4.2vw, 48px); margin-top: 12px; }
</style>
