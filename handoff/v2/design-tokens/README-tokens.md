# Jocc portfólió - design tokenek

Forrás: Figma fájl "PortfolioUntitled", változók (4 collection). Generálva: 2026-11-26.

## Fájlok

| Fájl | Mire való |
|---|---|
| `tokens.dtcg.json` | W3C Design Tokens (DTCG) formátum. Alapértékek: Style=Hybrid, Theme=Light, Breakpoint=Desktop. A többi mód a `$extensions.com.figma.modes` alatt. Aliasok `{primitives.color.cobalt.600}` formában. |
| `theme.css` | Kész Tailwind v4 belépési fájl (`@import "tailwindcss"` + `@theme`). Ezt kell a Nuxt `assets/css/main.css` helyére tenni vagy importálni. |
| `gen_tokens.py` + `raw_*.json` | Újragenerálás: `python3 gen_tokens.py raw_primitives.json raw_semantic.json out/` |

## Token architektúra

1. **Primitives**: nyers értékek (`--color-cobalt-600`, `--space-4`). Komponensben soha.
2. **Style** (Modern / Brutalist / Hybrid): betűtípus, radius, keret, paletta (világos és sötét), árnyék, mozgás. CSS: `<html data-style="hybrid">`.
3. **Theme** (Light / Dark): szemantikus színek, a Style palettára mutatnak. CSS: `<html data-theme="dark">`.
4. **Breakpoint** (Mobile / Tablet / Desktop): típusméretek, térközök, rács. CSS: mobile-first media query, Tablet `>= 768px`, Desktop `>= 1280px`.

A stílus- és témaváltót a `<html>` elemen kell állítani (a "Rendszer" szekció váltója is ezt csinálja, localStorage-ben tárolva). Ha egy részfára állítod, ott mindkét attribútumot add meg.

## Elnevezés

Figma `color/bg/default` -> CSS `--color-bg-default` -> Tailwind `bg-bg-default`.

Fő Tailwind osztályok:

- Színek: `bg-bg-default`, `bg-bg-subtle`, `text-text-muted`, `text-text-link`, `border-border-input`, `bg-action-primary-bg`, `hover:bg-action-primary-bg-hover`
- Típus: `text-display`, `text-h1` ... `text-h4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-label`, `text-caption` (méret + sormagasság + betűköz együtt), `font-display`, `font-sans`, `font-mono`, súly: `font-display-weight`, `font-heading-weight`, `font-strong-weight`
- Térköz: `py-section-y`, `px-container-x`, `gap-gutter`, `gap-stack-sm|md|lg`, `gap-inline-xs|sm|md`, `h-nav`, `min-h-touch`, `px-button-x`, `py-button-y`, `p-card`
- Forma: `rounded-button`, `rounded-card`, `rounded-badge`, `rounded-input`, `rounded-media`
- Árnyék: `shadow-card`, `hover:shadow-raised`, `focus-visible:shadow-focus` (gyűrű offsettel)
- Konténer: `max-w-content` (1280px)

## Megjegyzések

- A Tailwind alap színpalettája ki van kapcsolva (`--color-*: initial`), csak szemantikus szín használható.
- Figmában a betűvastagság `font-style` névvel van kötve, CSS-ben a `--font-weight-*` tokenek érvényesek.
- A betűköz Figmában pixel, a CSS ugyanezt használja (px), így pontosan egyezik a tervvel.
- `prefers-reduced-motion`: a `--motion-duration` 0 lesz, az animációk kikapcsolnak.
- A `show/grid-lines` és `show/mono-index` boolean tokenek CSS-ben `data-grid-lines` és `data-mono-index` attribútumú elemek láthatóságát kapcsolják stílus szerint.
- Betűtípusok: Bricolage Grotesque, Geist, Geist Mono (Hybrid). A másik két stílushoz: Fraunces, Inter, JetBrains Mono, Archivo, Space Grotesk, IBM Plex Mono. Mind Google Fonts / szabad licenc, `@nuxt/fonts` modullal betölthető.

## Változások - főoldal review (2026-11-28)

- `palette/light/bg-subtle`: Hybrid `slate/200` (volt `slate/100`), Modern `warm/200` (volt `warm/100`). Brutalist `neutral/100` marad, mert `neutral/200`-on az accent szöveg nem éri el a 4.5:1-et. A két világos felület kontrasztja így Hybrid 1.42, Modern 1.35, Brutalist 1.19.
- `palette/light/accent-text` és `palette/light/accent-2`: Hybrid `cobalt/700` (volt `cobalt/600`), hogy `bg/subtle`-on is 4.5:1 felett legyen.
- Ellenőrizve: `text/default`, `text/muted`, `text/accent`, `text/link`, `text/accent-secondary` minden `bg/default` és `bg/subtle` párosításon, mindhárom stílusban, világos és sötét témában. Legkisebb érték: 4.61:1 (Hybrid, világos, `text/muted` a `bg/subtle`-on).
- Új text style: `index/mono` (nagy mono sorszám): `font-family/mono`, mérete és sormagassága a `heading/1`-gyel azonos.
- Szemcsés textúra: CSS-ben kis méretű, ismétlődő mintaként kell megvalósítani (pl. 128 px-es PNG vagy SVG feTurbulence háttérkép `background-repeat: repeat`-tel), nem nagy kép és nem canvas.
