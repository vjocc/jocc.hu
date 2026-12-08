# Reference build -- Jocc's own hand-built site

Source: Jocc, Telegram 2026-12-08 (jocc-hu-site.zip). Unmodified.

This is the TARGET: the Nuxt rebuild must reproduce this, not reinterpret it.
One `index.html` (37 KB, inline styles), self-hosted woff2 fonts, one hero image.
No JS bundle, no framework, no backend. `data-theme="light"` and `data-corners="soft"`
on `<html>` suggest the design already has theming hooks worth preserving.

Note: this is NOT what currently runs on jocc.hu. The live site is an older,
Lovable-hosted Vite/React build behind Cloudflare. This zip is newer (2026-12-07).
