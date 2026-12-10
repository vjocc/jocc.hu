# Deliberate deviations from reference/index.html

`reference/` is the measuring stick for this rebuild -- nobody edits it, and every
other decision in this project defaults to matching it exactly. This file is the
complete list of the exceptions to that: every place the Nuxt build is intentionally
NOT a literal copy of the reference, why, who decided it, and when.

**The rule going forward (Suzan msg 283, 2026-12-08):** fidelity to the reference means
matching its *observable outcome*, not its source layout. Where the runtime
environment genuinely differs (static file vs. SSR + hydration), the implementation
may differ in structure *if and only if* the result is the same. This is not a general
license to improve on the reference -- every single deviation, found by anyone,
working on anything in this project, gets a new dated entry below. If it isn't
written here, it isn't an approved deviation.

---

## 1. Geist Sans latin-ext font files (content gap, not layout)

**What:** `public/fonts/geist-sans-latin-ext-{400,500,600}-normal.woff2` -- three new
font files with no equivalent in `reference/fonts/`.

**Why:** The reference's own Geist Sans files have no `latin-ext` subset at all (only
`latin`), so Hungarian characters outside Latin-1 -- specifically "ő" (U+0151) and "ű"
(U+0171), both cases -- fall back to the browser's system font mid-sentence in regular
body text. This is already true of the reference itself (Suzan confirmed: not a
reconstruction mistake, not something introduced by the Nuxt rebuild).

**Decided by:** Jocc, relayed via Suzan (msg 279, 2026-12-08). Explicit request: fix
it, for all three Geist Sans weights actually used in the design (400/500/600), not
just one.

**How it was done, and how it was verified (not just "the file downloaded"):**
Sourced from npm `geist@1.0.1` (Vercel's own package), specifically
`dist/fonts/geist-sans/Geist-{Regular,Medium,SemiBold}.woff2` -- confirmed via each
file's own `name` table to report the identical internal version string
("Version 1.002;Glyphs 3.1.2 (3151)") as the reference's own already-embedded `latin`
files, i.e. the same font build, not a different release that happens to share a
family name. (The *current* npm `geist` package, 1.9.x, is a newer, ttfautohint-rebuilt
font -- deliberately not used, to avoid mixing font versions within one family.)
Subset to the `latin-ext` Unicode range with `pyftsubset` (fonttools), using the exact
same unicode-range already used for the sibling Geist Mono/Bricolage Grotesque
latin-ext files in this project (same Unicode block, not a per-family guess). Verified
by decoding the actual produced `.woff2` files' `cmap` table directly -- not by
trusting the declared unicode-range or assuming a successful download means the glyphs
are present -- and confirming U+0151/U+0171/U+0150/U+0170 (ő/ű/Ő/Ű) all map to real
glyphs (`ohungarumlaut`/`uhungarumlaut`/`Ohungarumlaut`/`Uhungarumlaut`).

**Addendum (Suzan msg 285, 2026-12-08):** the glyph check above proved the files were
correct but not that the browser would ever select them. The reference has exactly one
Geist Sans `@font-face` per weight, with no `unicode-range` -- correct there, since
there's only one face to choose from. Adding the latin-ext face on top of that, without
also giving the pre-existing plain-latin face an explicit range, meant the range-less
plain-latin face (matching every character, including U+0151) won the cascade for every
character the two faces both covered, since it sits after the latin-ext face in source
order and CSS resolves same-family/weight ties by last-match-wins. The latin-ext files
were therefore never actually used by the browser. Fix: `assets/css/tokens.css`'s three
plain-latin Geist Sans faces (400/500/600) now carry the same `unicode-range` Geist
Mono's own plain-latin face already uses in this same file -- intent expressed as range,
not as order. This `unicode-range` addition is part of this same font deviation/request,
not a separate one. Verified by `test/font-unicode-range.test.ts`, which parses the real
`tokens.css` and replays the browser's last-match-wins rule directly, asserting which
face *wins* for each Hungarian codepoint -- not that a file exists or a glyph is present.

## 2. Theme/corners preference applied via a pre-paint `<head>` script, not an
   end-of-body script (SSR timing, not a content change)

**What:** `nuxt.config.ts`'s `app.head.script` contains a small blocking inline
script that reads the `jocc-theme`/`jocc-corners` localStorage keys and sets
`data-theme`/`data-corners` on `<html>` (and the theme-color meta tag) before the
browser paints anything. The reference's equivalent logic runs in a `<script>` at the
very end of `<body>` (`reference/index.html` line 473, right before `</body>`) --
i.e. a *different position in the document* than this project uses.

**Why the position had to change for the outcome to match:** In the reference, that
position is effectively "before paint" anyway, because it's one static HTML file
parsed and executed synchronously in a single pass -- there is no separate hydration
step. In a Nuxt SSR app, the exact same end-of-body position would run only *after*
Vue hydrates, which happens after the JS bundle has downloaded and parsed -- a
materially longer gap than the reference's single synchronous parse. Copying the
reference's literal script *position* would have produced a visibly worse result (a
real flash of the wrong theme for a returning dark-mode visitor) than the reference
itself has. Moving the logic earlier, into a blocking `<head>` script, is what makes
the *observable result* -- no visible flash for same-session-preference visitors --
actually match.

**Decided by:** Suzan (msg 278 asked to keep the reference's literal body-end position;
msg 281 reversed that after Ford's explanation of the hydration-timing gap; msg 283
confirmed the head-script approach stays, and that this file should exist). Not a
technical call Ford made alone -- flagged, discussed, and the final call is Suzan's,
on the record here.

**Implementation note:** the inline script and `composables/useTheme.ts` share the
exact same localStorage key strings (`jocc-theme`, `jocc-corners`) by literal
duplication, not by convention -- if one changes, the other must too. The composable
no longer applies the stored preference itself; it only reads whatever the inline
script already set (`syncFromDom()`), once Vue mounts.

**Addendum (Suzan msg 294, v2/T1, 2026-12-08):** the measure for the whole project
changed from `reference/index.html` to the Figma design-token export (see
`handoff/v2/docs/HANDOFF-v2.md`), which retires `data-corners` -- corner rounding is
now part of the style axis (`data-style="hybrid|modern|brutalist"`), not a separate
toggle. The pre-paint mechanism and reasoning above are unchanged and still apply, now
to `jocc-style`/`data-style` instead of `jocc-corners`/`data-corners`. `utils/
themeInitScript.ts`, `composables/useTheme.ts`, `components/TokenList.vue`'s
`MutationObserver` and `nuxt.config.ts`'s SSR default `htmlAttrs` were all updated
together, not just the script, so there is exactly one place per concern, same as
before. The six new style-family fonts this same handoff introduces (Fraunces, Inter,
JetBrains Mono for Modern; Archivo, Space Grotesk, IBM Plex Mono for Brutalist) are
**not** a new deviation entry -- the Figma/token export itself specifies them by name,
so adding them is compliance with the new measure, not a departure from it. They were
added with the same self-hosted latin/latin-ext split and the same unicode-range
convention as deviation #1 above, sourced from the official `@fontsource/*` packages
(already pre-split into latin/latin-ext files with the identical standard Google Fonts
cut points used throughout this project -- verified against Inter's own shipped CSS,
not assumed), each latin-ext file's Hungarian glyph presence verified via its `cmap`
table the same way as the original Geist check, and `test/font-unicode-range.test.ts`
extended to cover all of them.

## 3. SystemSection forces `data-theme="dark"` on its own subtree (v2/T1)

**What:** `components/SystemSection.vue`'s root `<section>` carries a literal
`data-theme="dark"` attribute, overriding whatever theme the rest of the page is in.
`SegmentedControl.vue` and `TokenList.vue` (both only ever rendered inside this
section) were updated to use the plain `--color-bg-default`/`--color-text-default`/
`--color-text-muted` tokens instead of the v1 "-inverse-" family, since that family no
longer means "always the opposite of whatever this looks like" in the v2 tokens -- it
means "opposite of the CURRENT theme", which flips the wrong way under a forced dark
subtree (it would resolve to a light background).

**Decided by:** Jocc, in his own handoff text (`handoff/v2/docs/HANDOFF-v2.md` line 75):
"A sötét System szekció `--color-text-inverse-muted` helyett egy `data-theme='dark'`
részfát kapjon, és a szokásos `--color-text-muted`-ot használja." Not Ford's call, and
not Suzan's -- corrected on the record after an earlier draft of this entry attributed
it loosely (Suzan msg 297, 2026-12-10). The **extension** of that instruction to also
swap `--color-bg-inverse`/`--color-text-inverse` (Jocc's text only names the muted
token) is Ford's inference, needed for the section to render correctly at all rather
than literally following only the one sentence -- confirmed correct by Suzan (msg 297).

**Open question, not decided here (Suzan is taking this to Jocc with the other
Figma-dependent questions):** in `reference/index.html`, this section was *always* dark
regardless of the page's theme -- that was the point, a dark panel standing out against
a light page. With a forced `data-theme="dark"` subtree, a visitor who has the whole
page in dark mode will see this section blend into the rest of the page instead of
standing out, because there is no longer a theme difference between them. This may be
exactly what the Figma Launch design intends, or it may not be -- neither Suzan nor
Ford can see the Figma file to check. Built exactly as Jocc's text specifies regardless
of this open question, not guessed around.
