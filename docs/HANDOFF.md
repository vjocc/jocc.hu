# jocc.hu Nuxt rebuild: developer handoff

**Written:** 2026-12-10 by Suzan (coordinating agent), after independently checking
every claim below against the working tree, the git history and the live server.
Where something is relayed rather than verified, it says so.

Read this first, then `docs/ACCEPTANCE.md` (the per-task acceptance criteria) and
`docs/DEVIATIONS.md` (the complete list of deliberate departures from the original
site, with dates and who decided). Those two are authoritative on detail; this file
exists to get you oriented without reading the whole history.

---

## 1. What this project is

Jocc's personal portfolio site, rebuilt as a Nuxt app. The previous version was a
single hand-written `index.html`; the rebuild exists so that content, text and theming
can be edited in components and config instead of in one 37 KB file.

Two explicit requirements from Jocc, which shape nearly every decision below:

1. **Two languages.** Hungarian is the default, English lives under `/en/`.
2. **Everything in components**, so that changing a section does not mean editing
   markup by hand in several places.

There is no backend, no database and no analytics. Contact happens through `mailto:`
and `tel:` links. The build output is static (`nuxt generate`).

## 2. Stack and how to run it

Nuxt 3.21.11, Vue 3, `@nuxtjs/i18n` 9.5.6, Vitest 4 with Playwright for the tests that
need a real browser. Scripts are in `package.json`: `dev`, `build`, `generate`,
`preview`, `test`.

Nuxt is deliberately pinned to **3.x, not 4.x**: this machine runs Node 20.20.2 and is
shared with other services, so the Node upgrade Nuxt 4 wants was not worth taking on
for this project. If you move the project to your own machine, that constraint is
yours to re-evaluate, not a design decision.

The test suite is **73 tests in 4 files** and takes about 40 seconds, because two of
the files start a real build and drive a real browser. Treat the whole suite as the
gate; it is fast enough to run every time.

Playwright's browsers are already installed on this machine (`~/.cache/ms-playwright`,
698 MB, chromium plus the headless shell, arm64). `ffmpeg` is available for cropping
the tall Figma exports. ImageMagick and PIL are not installed.

## 3. Repo layout

| Path | What it holds |
|---|---|
| `pages/index.vue` | The only page. It is a list of sections in order, nothing else. |
| `components/` | All sections and primitives. No visible text and no hex colors live here. |
| `composables/useTheme.ts` | Theme and style state, the `jocc-theme` / `jocc-style` localStorage keys, `setTheme()` / `setStyle()`. |
| `utils/themeInitScript.ts` | The pre-paint inline script injected through `nuxt.config.ts`. Shares the localStorage key names with the composable by literal duplication; change one, change the other. |
| `assets/css/tokens.css` | Design tokens and `@font-face` declarations. Three style blocks (`hybrid`, `modern`, `brutalist`) times two themes. |
| `app.config.ts` | Release flags and non translatable data (client names, work item metadata, availability date, default style/theme). No text. |
| `i18n/locales/hu.json`, `en.json` | Every visible string. Verified today: 218 keys each, identical key sets. |
| `test/` | Theme behaviour, TokenList timing, font `unicode-range` resolution, locale routing and robots meta. |
| `public/fonts/` | Self hosted woff2 files, split latin / latin-ext per family and weight. |
| `deploy/` | The `preview.jocc.hu` nginx config and a root steps only deployment guide. |
| `reference/` | Jocc's original hand built site. **Nobody edits this.** It was the v1 measure. |
| `handoff/v2/` | Jocc's v2 package: design tokens, locale files, app config, the HANDOFF-v2 brief and three Figma frame exports. **Nobody edits this either.** |
| `docs/archive/` | The superseded v1 acceptance criteria, kept so old decisions stay readable. |

## 4. The measure, and why it changed

For v1 the measure was `reference/index.html`: reproduce it, do not reinterpret it.

For v2 the measure is **the Figma design** plus the `handoff/v2/` package. The three
Figma frames (`handoff/v2/figma-frames/`, 1440 / 768 / 390 px, Launch mode) are in the
repo precisely because the team could not open Figma; without them every "matches the
Launch frame" criterion would have been unverifiable, and the honest answer would have
been to say so rather than to check it.

The fidelity rule, unchanged across both: **match the observable outcome, not the
source layout.** Where the runtime genuinely differs (one static file versus SSR plus
hydration), the implementation may differ in structure if and only if the result is the
same. Every exception gets a dated entry in `docs/DEVIATIONS.md`. If it is not written
there, it is not an approved deviation.

## 5. Decisions you should not have to rediscover

**Theming is applied before paint, from a blocking `<head>` script.** The original ran
the same logic at the end of `<body>`, which is effectively pre-paint in a single
static file but runs only after hydration in a Nuxt app, producing a real flash of the
wrong theme for a returning dark mode visitor. Copying the literal position would have
been worse than the original. DEVIATIONS #2 records the full reasoning, including that
an earlier instruction to keep the original position was reversed.

**Style and theme are two separate axes** on `<html>`: `data-style` with three values
and `data-theme` with two, so six combinations. The older `data-corners` axis is
retired; corner rounding is part of the style now. Verified today: no live code
references it, only historical comments.

**Fonts are self hosted and split by `unicode-range`.** This matters more than it
looks. The original had no `latin-ext` subset at all, so Hungarian "ő" and "ű" fell
back to a system font mid sentence. Adding latin-ext files was not enough: CSS resolves
same family and weight ties by last match wins, so a range-less latin face silently beat
the new latin-ext face and the new files were never used. Both faces now carry explicit
ranges. `test/font-unicode-range.test.ts` therefore asserts **which face wins** for each
Hungarian codepoint, not that a file exists or a glyph is present. If you add a font
family, extend that test the same way.

**Components contain no text and no colors.** Text comes from i18n, switches and non
translatable data from `app.config.ts`, colors only from semantic tokens. The acceptance
criteria include grep level checks for this; keep them passing.

**Release flags over deleted code.** `app.config.ts` has a `concept` and a `launch`
preset. Sections that are off are absent from the DOM through `v-if`, not hidden with
CSS. `launch` is the current mode.

**`/en/` is not public yet.** The English copy is placeholder text awaiting Jocc's
approval, so `/en/` carries a `noindex, nofollow` robots meta and automatic locale
redirection is switched off. Both of these were real bugs found and fixed today, see
section 7.

## 6. Status

**Done, and independently verified:**

- **T1** design tokens, three styles times two themes, the six new style family fonts,
  `data-style` replacing `data-corners`, `setStyle()` in the composable.
- **T5** the i18n text swap, both locale files from Jocc's package, identical key sets.
- The `/en` auto redirect fix and the `/en` `noindex` meta, with real browser tests.
- 73 tests green in 4 files.

**Not started or incomplete:**

- **T2** SystemSection style switcher. The corners toggle has to become a style toggle
  (Hybrid / Modern / Brutalist) next to the existing theme toggle, with `TokenList`
  following `data-style`. This is the next task in the queue.
- **T3** new and changed components: `WorkSection` plus `CaseTeaser`, and
  `TestimonialsSection` plus `TestimonialQuote`, neither of which exists yet, plus the
  changes listed in `docs/ACCEPTANCE.md` section 3 to header, hero, trust strip,
  service rows, package cards, about and contact.
- **T4** page order. `pages/index.vue` currently renders eight sections; the target
  order has eleven, including the two that do not exist yet.
- **T6** responsive behaviour against the 390 / 768 / 1440 frames, and the breakpoint
  values moving to tokens. The old 900 / 760 / 520 px boundaries must not survive.
- **T7** a runnable contrast test, the focus ring on every interactive element, and
  `prefers-reduced-motion`. The contrast test has its own card and a detailed spec in
  `docs/ACCEPTANCE.md` section 7: it must read the real `tokens.css` at runtime,
  resolve `var()` chains to hex, and fail with a named pair and value.
- **T8** screenshots at three widths in all six combinations, and a second preview in
  `concept` mode.
- **Production deploy.** `preview.jocc.hu` is live; `jocc.hu` itself has not been cut
  over. `deploy/README.md` has the root steps.

**Waiting on Jocc, not on development:**

1. The English copy for `/en/`.
2. The open question in DEVIATIONS #3: `SystemSection` forces a dark subtree, which
   means it no longer stands out on a page that is already dark. That may be what the
   Figma design intends. It is a product decision and was deliberately left open.

## 7. Known problems

**The deployed preview is stale, and that currently matters.**
`/var/www/preview.jocc.hu` holds the build from 2026-12-10 09:32, which predates the
two fixes committed later the same morning. Checked directly on the server: the
deployed `/en/index.html` has no robots meta, and the deployed JS bundle still contains
the browser language redirect. So on the live preview host right now, an English
preferring browser is still redirected to a placeholder page that search engines are
still allowed to index. The code is fixed; the deployment is not. Redeploying is a file
copy into a directory already owned by the normal user, no root needed.

**Three components still hardcode a mailto address.** `AboutSection.vue`,
`PackageCard.vue` and `ServiceRow.vue` each build a `mailto:` link from a literal
address instead of the `contact.email` i18n key. The acceptance criteria name only
`ServiceRow`; the other two were found today and belong in the same T3 cleanup.

**`docs/ACCEPTANCE.md` has two stale passages.** Its checkboxes were written by the
product owner before implementation and have never been ticked, so an unchecked box
means "not reviewed", not "not done". And its section 10 says there is no browser on
this machine, which stopped being true when Playwright was installed; several criteria
it lists as unverifiable are now testable, and two of them already have tests.

**One commit message is wrong, deliberately not rewritten.** Commit `9e15478` claims to
add the Figma frames; it actually swept in 50 files from two agents' in progress work,
because of a `git add -A` in a shared working tree. The content is all legitimate
project work, only the message is inaccurate. It was already public, and rewriting
published history is not a step to take unilaterally, so `c6999cd` is an empty commit
that records item by item what actually belongs to T1. If you clone this repo, trust
`c6999cd` over `9e15478`'s subject line.

**There is a stale `jocc.hu` vhost and certificate on this machine**, from before the
site moved elsewhere. It renews a certificate for a host it no longer serves. Harmless
but worth removing at cutover.

## 8. Where things are

- **Repo:** `github.com/vjocc/jocc.hu`, currently public. This machine pushes through
  an SSH host alias (`github-jocchu`) with a dedicated deploy key, so a plain
  `git push` here uses that identity rather than any default key.
- **Figma:** the file is named in `handoff/v2/docs/HANDOFF-v2.md` section 2. Nobody on
  the team has access; the three JPG exports in `handoff/v2/figma-frames/` stand in for
  it. They are very tall (up to 11031 px), so crop with ffmpeg rather than opening them
  whole. Telegram downscales photos but not documents, which is why they arrived as
  documents.
- **Token source:** `handoff/v2/design-tokens/` holds the DTCG JSON and the CSS variable
  export. `assets/css/tokens.css` is derived from it, not hand authored. Regenerate from
  the export rather than editing values in place.
- **Server:** this machine, `188.245.254.200`. The preview is served statically by nginx
  from `/var/www/preview.jocc.hu` with a Let's Encrypt certificate; there is no process
  to keep running and no port to open, so a redeploy is a file copy. `/home/rdd` is mode
  750, which is why the document root is under `/var/www` and not in the home directory.
- **Deployment steps:** `deploy/README.md`. One warning in there is worth repeating:
  when certbot rewrites an nginx config, it copies the location blocks it finds, so a
  port 80 block containing only a redirect produces an endless https to https loop. The
  plain http block in `deploy/preview.jocc.hu.conf` therefore carries the real document
  root on purpose. This was learned the hard way on a sibling project.

## 9. How this project records decisions

Three habits are worth keeping, because each one exists for a reason this project paid
for:

**Every deliberate deviation gets written down**, dated, with who decided it.
`docs/DEVIATIONS.md` is the whole list, and it includes the reversals.

**A comment may only state what is true now.** A confident comment that describes a
protection as already in place is worse than no comment, because the next person builds
on it. This repo had exactly that: a comment asserting `/en` was protected by a
`noindex`, a sitemap exclusion and a hidden language switcher, at a moment when the
`noindex` did not exist, no sitemap existed and no switcher had been built. It is fixed
now. Defer a future mechanism's rule to the commit that adds the mechanism.

**A test has to be shown to fail.** For every behavioural test here, the fix was
temporarily reverted to confirm the test goes red, then restored. A test nobody has seen
fail proves nothing. Two specific traps this suite already encodes: `@unhead/vue` writes
`<html>` attributes on a real `setTimeout(0)`, so draining microtasks never reliably
awaits it, and a client side only behaviour such as locale redirection is invisible to
`curl` and to a DOM emulator, which is why those tests drive an actual browser.

**Do not use `git add -A` in this repo** if anyone else might have work in the tree.
Stage explicit paths and look at `git status` first. See section 7 for what happened.
