<template>
  <!-- data-theme="dark" forced here: Jocc's own instruction, HANDOFF-v2.md line 75
       ("A sötét System szekció --color-text-inverse-muted helyett egy data-theme='dark'
       részfát kapjon, és a szokásos --color-text-muted-ot használja"), not Ford's call
       -- see docs/DEVIATIONS.md #2 for the full attribution (Suzan msg 297 correction).
       The EXTENSION to also swap --color-bg-inverse/--color-text-inverse (not just
       text-muted) is Ford's inference, confirmed correct by Suzan msg 297: the v2
       tokens' "-inverse-" family means "opposite of the CURRENT theme", which would
       flip the WRONG way under a forced-dark subtree (producing a light background)
       if left as "-inverse-". Open question raised to Suzan/Jocc, not decided here:
       in the OLD reference this panel was ALWAYS dark regardless of page theme, by
       design, for contrast; under data-theme="dark" forced, a visitor already in dark
       mode will see this panel blend into the rest of the page instead of standing
       out. Built exactly per the handoff text regardless -- not guessed around. -->

  <section class="system" id="rendszer" data-theme="dark">
    <div class="container">
      <SectionHead :label="t('system.label')" :title="t('system.title')" no-margin>
        <p class="section-intro">{{ t("system.intro") }}</p>
        <p class="business">{{ t("system.business") }}</p>
      </SectionHead>
      <div class="sys-grid">
        <div>
          <SegmentedControl
            :label="t('system.themeLabel')"
            label-id="lbl-theme"
            :model-value="theme"
            :options="[
              { value: 'light', text: t('system.themeLight') },
              { value: 'dark', text: t('system.themeDark') },
            ]"
            @update:model-value="(v) => setTheme(v as 'light' | 'dark')"
          />
          <!-- T2 (Figma-függő) adja majd meg a végleges megjelenést; ez a bekötés
               most csak a data-style helyes váltását biztosítja T1 keretében. -->
          <SegmentedControl
            :label="t('system.styleLabel')"
            label-id="lbl-style"
            :model-value="style"
            :options="[
              { value: 'hybrid', text: t('system.styleHybrid') },
              { value: 'modern', text: t('system.styleModern') },
              { value: 'brutalist', text: t('system.styleBrutalist') },
            ]"
            @update:model-value="(v) => setStyle(v as 'hybrid' | 'modern' | 'brutalist')"
          />
          <TokenList />
        </div>
        <div class="preview" :aria-label="t('system.previewAriaLabel')">
          <p class="mono">{{ t("system.previewLabel") }}</p>
          <h3>{{ t("system.previewTitle") }}</h3>
          <p>{{ t("system.previewText") }}</p>
          <div class="row">
            <Button href="#kapcsolat" variant="primary">{{ t("system.previewPrimary") }}</Button>
            <Button href="#kapcsolat" variant="secondary">{{ t("system.previewSecondary") }}</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n();
const { theme, style, setTheme, setStyle } = useTheme();
</script>

<style scoped>
.system { background: var(--color-bg-default); color: var(--color-text-default); }
.system :deep(.section-head p) { color: var(--color-text-muted); }
.system .business { margin-top: var(--space-stack-md); font-family: var(--font-family-display); font-size: clamp(22px, 2.4vw, 28px); line-height: 1.3; max-width: 760px; }
.sys-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-stack-lg); margin-top: var(--space-stack-lg); }
.preview { border: var(--border-width-1) solid var(--color-border-default); border-radius: var(--radius-card); padding: var(--card-padding); background: var(--color-bg-subtle); }
.preview .mono { color: var(--color-text-muted); }
.preview h3 { margin-top: var(--space-inline-md); font-size: 30px; }
.preview p { margin-top: var(--space-stack-sm); color: var(--color-text-muted); font-size: 15px; }
.preview .row { display: flex; gap: var(--space-inline-sm); margin-top: var(--space-stack-md); flex-wrap: wrap; }
@media (max-width: 900px) { .sys-grid { grid-template-columns: 1fr; } }
</style>
