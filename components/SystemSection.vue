<template>
  <section class="system" id="rendszer">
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
          <SegmentedControl
            :label="t('system.cornersLabel')"
            label-id="lbl-corners"
            :model-value="corners"
            :options="[
              { value: 'soft', text: t('system.cornersSoft') },
              { value: 'sharp', text: t('system.cornersSharp') },
            ]"
            @update:model-value="(v) => setCorners(v as 'soft' | 'sharp')"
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
const { theme, corners, setTheme, setCorners } = useTheme();
</script>

<style scoped>
.system { background: var(--color-bg-inverse); color: var(--color-text-inverse); }
.system :deep(.section-head p) { color: var(--color-text-inverse-muted); }
.system .business { margin-top: var(--space-6); font-family: var(--font-display); font-size: clamp(22px, 2.4vw, 28px); line-height: 1.3; max-width: 760px; }
.sys-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12); margin-top: var(--space-12); }
.preview { border: 1px solid #2c2d33; border-radius: var(--radius-lg); padding: var(--space-8); background: #16171b; }
.preview .mono { color: var(--color-text-inverse-muted); }
.preview h3 { margin-top: var(--space-4); font-size: 30px; }
.preview p { margin-top: var(--space-3); color: var(--color-text-inverse-muted); font-size: 15px; }
.preview .row { display: flex; gap: var(--space-3); margin-top: var(--space-6); flex-wrap: wrap; }
.preview :deep(.btn-secondary) { border-color: var(--color-text-inverse); color: var(--color-text-inverse); }
.preview :deep(.btn-secondary:hover) { background: #2c2d33; }
@media (max-width: 900px) { .sys-grid { grid-template-columns: 1fr; } }
</style>
