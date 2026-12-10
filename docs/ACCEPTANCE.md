# jocc.hu v2 - Átvételi feltételek

**Készítette:** Trillian (Product Owner)
**Dátum:** 2026-12-10
**Alapja:** `handoff/v2/docs/HANDOFF-v2.md` (Jocc szövege, T1-T8), `handoff/v2/app.config.ts`, `handoff/v2/design-tokens/`, `handoff/v2/i18n/locales/*.json`.
**A mérce:** a Figma-terv (`PortfolioUntitled`, Launch frame-ek 390/768/1440 px) és a `handoff/v2/` csomag. **NEM** a `reference/index.html` - az v1-es mérce volt, lásd `docs/archive/ACCEPTANCE-v1.md`.
**A `handoff/v2/` mappához senki nem nyúl.** Jocc csomagja, változatlan, ugyanaz a szabály, mint a `reference/`-nél.

---

## 0. Ami a v1-ből marad (nem kell újra eldönteni)

- Nincs hamburger-menü mobilon (2026-12-08, Suzan).
- Nincs analitika, nincs backend, a kapcsolat `mailto:`/`tel:` linkekből áll.
- A favicon marad (a v1 kör pótolta).
- A Geist-betűtípus latin-ext javítás és unicode-range logika (`docs/DEVIATIONS.md` #1) - most kiterjesztve a Modern (Fraunces/Inter/JetBrains Mono) és Brutalist (Archivo/Space Grotesk/IBM Plex Mono) családokra is, ugyanazzal a mintával.
- A pre-paint `<head>`-script elve (`docs/DEVIATIONS.md` #2) marad, csak most `data-style` + `data-theme` kulcsokra (a `data-corners` megszűnik).
- `/en/` marad `noindex`, nincs nyelvváltó a fejlécben, amíg Jocc nem hagyja jóvá az angol szöveget.

## 1. T1 - Tokenek: 3 stílus x 2 téma

- [ ] `assets/css/tokens.css` szín/térköz/típus/radius blokkja a `handoff/v2/design-tokens/tokens.vars.css`-ből jön, nem kézzel újraírva.
- [ ] A `@font-face` blokk 3 családdal bővül (Fraunces, Inter, JetBrains Mono - Modern; Archivo, Space Grotesk, IBM Plex Mono - Brutalist), saját hosztolással, latin + latin-ext bontásban, ugyanazzal a `unicode-range`-mintával, mint a meglévő Geist-javítás.
- [ ] `test/font-unicode-range.test.ts` ki van terjesztve az új családokra (nem csak Geistre fut).
- [ ] `<html>` attribútumai `data-style="hybrid|modern|brutalist"` és `data-theme="light|dark"`. **`data-corners` nincs többé** - ha bárhol megmarad (CSS-ben, JS-ben, tesztben), az hiba.
- [ ] `composables/useTheme.ts`-ben `setStyle()` létezik, a `jocc-style` localStorage-kulcs a `jocc-theme` mellett, alapérték `app.config.ts` `theme.defaultStyle`/`defaultTheme`-ből (Hybrid, világos), nem beégetve a composable-be.
- [ ] `theme-color` meta a `--color-bg-default` aktuális értékéből jön, és mind a 6 kombinációra más értéket ad (grep/kód-szinten ellenőrizhető: nincs két kombinációra ugyanaz a hardcode-olt szín).
- [ ] Grep-teszt: a `components/` mappában **nincs** `#[0-9a-fA-F]{3,6}` hex-érték és **nincs** primitív token (`--color-cobalt-*`, `--neutral-*`, `--color-slate-*` stb.) - csak szemantikus token (`--color-*` a `theme.css` 3. blokkjából, `--space-*`, `--type-*`, `--radius-*`).
- [ ] A témaváltás nem villan újratöltéskor (a meglévő `THEME_INIT_SCRIPT`-minta kiterjesztve `data-style`-ra).
- [ ] A meglévő tesztek (`test/theme.test.ts`) zöldek, frissítve az új kulcsokra (`jocc-style` a `jocc-corners` helyén).

## 2. T2 - SystemSection

- [ ] A Sarkok-kapcsoló helyén Stílus-kapcsoló van (Hybrid/Modern/Brutalist), a Téma-kapcsoló mellette marad.
- [ ] `TokenList.vue` MutationObserver-e (vagy a jelenlegi reaktív figyelő) `data-style`-ra figyel `data-corners` helyett, és az új (szemantikus) tokenneveket listázza, nem a régieket (`--radius-lg` helyett `--radius-card` stb.).
- [ ] **Ismert, korábbról örökölt kockázat, ellenőrizendő itt is:** a token-lista frissítése a `theme`/`style` változás UTÁN valódi DOM-attribútum-írásra vár (nem csak `nextTick()`-re) - ez a 2026-12-08-i `TokenList`-találat (`b8141c9`) mintája, most új kulcsokra is érvényes.
- [ ] Az előnézet címe a hero H1 (`system.previewTitle`), nem egy külön beégetett szöveg.
- [ ] Kész, ha: mind a 6 kombináció (3x2) átváltja az egész oldalt, a választás újratöltés után megmarad, a token-lista a valós aktuális értékeket mutatja.

## 3. T3 - Komponensek

**Közös, minden új/módosított komponensre:** csak szemantikus token, csak `i18n`-ből jövő szöveg, csak `app.config.ts`-ből jövő kapcsoló/nem-fordítandó adat.

- [ ] `SiteHeader`: "Munkák" menüpont csak `showWork=true` esetén van a DOM-ban (nem `display:none`-nal rejtve).
- [ ] `HeroSection`/`Badge`: a másodlagos CTA `showWork` szerint vált ("Munkák" `#munkak` / "Szolgáltatások" `#szolgaltatasok"), a gomb maga sosem tűnik el. Badge dátuma `app.config.ts` `availabilityUpdated`-ből jön, nem beégetve a komponensbe.
- [ ] `TrustStrip`: ügyfél-névsor a `clients[]`-ből, csak a `show:true` nevek jelennek meg; ha nincs látható név, a teljes sor nincs a DOM-ban.
- [ ] **ÚJ** `WorkSection`+`CaseTeaser`: 3 kártya (1 nagy + 2 kicsi), `id="munkak"`, csak `showWork=true` esetén a DOM-ban. `coming-soon` állapotnál nem kattintható, `published`-nél a `caseUrl`-re linkel.
- [ ] `ServiceRow`: **a jelenlegi `vincze.joci@gmail.com` beégetett mailto-cím kikerül**, a `contact.email` i18n-kulcsból jön (jelenlegi hiba, lásd `components/ServiceRow.vue` 29. sor - ez a kör explicit feladata, `HANDOFF-v2.md` 3. pont/2. szabály). A szám nélküli megjelenés, a link szövege mindenhol `services.linkText`.
- [ ] `PackageCard`: fix elem-sorrend (cím, leírás, kiemelés, Kinek szól, Mit kapsz, Keret, CTA), nincs ár, a 3 kártya CTA-ja egy vonalban áll, a kártyák egyforma magasak.
- [ ] **ÚJ** `TestimonialsSection`+`TestimonialQuote`: 1 nagy + 2 kis idézet, aláírás szerepkör+cégtípus, NÉV NINCS. Csak `showTestimonials=true` esetén a DOM-ban.
- [ ] `AboutSection`/`TalkItem`: `year` mező, ha üres, nem jelenik meg (nincs helykitöltő szöveg vagy üres zárójel). Ötödik tétel: Magyar Posta.
- [ ] `ContactSection`: ha `contact.bookingUrl` üres -> e-mail CTA (`contact.ctaEmail`, mailto), ha nem üres -> foglalás CTA (`contact.ctaBooking`, a `bookingUrl`-re). Idézet csak `showContactQuote=true` esetén.
- [ ] Vizuális egyezés a Figma Launch/Koncepció frame-ekkel: **lásd 7. szekció, nem ellenőrizhető innen.**

## 4. T4 - Oldalsorrend

- [ ] `pages/index.vue` sorrendje pontosan: SiteHeader, HeroSection, TrustStrip(+névsor), WorkSection, ServicesSection, PackagesSection(+lépéssáv), TestimonialsSection, SystemSection, AboutSection, ContactSection, SiteFooter.
- [ ] Rejtett szekciók (`showWork`/`showTestimonials`/`showContactQuote` hamis esetén) `v-if`-fel hiányoznak a renderelt DOM-ból, nem `v-show`/`display:none`-nal.
- [ ] Nincs globális szakaszszámozás (01/02/... az oldal tetején vagy szekciónként) sehol.

## 5. T5 - Szövegek

- [ ] `i18n/locales/hu.json` és `en.json` a `handoff/v2/i18n/locales/`-ből kerül át, nem kézzel újraírva. A `system.corners*` kulcsok törölve, `hero.badgeDate` helyett `hero.badgeDatePrefix` van.
- [ ] A két fájl kulcsszerkezete **azonos** (gépileg ellenőrizhető: minden dot-path, ami az egyikben megvan, megvan a másikban is, és fordítva).
- [ ] `_note` kulcsok sehol nem jelennek meg a renderelt oldalon (csak szerkesztői megjegyzés).
- [ ] Egyetlen látható szöveg sem jön közvetlenül komponensből (grep: nincs magyar/angol szöveges literál `<template>`-ben a `t(...)`/`$t(...)` hívásokon kívül, leszámítva ikonok `aria-hidden` SVG-it).
- [ ] Az `/en/` route `noindex`, nincs nyelvváltó a fejlécben.

## 6. T6 - Reszponzív viselkedés

- [ ] A töréspontok a tokenekből jönnek: mobil `<768px`, tablet `>=768px`, desktop `>=1280px` (mobile-first `@media (width >= ...)` minta, ahogy a `tokens.vars.css` 4. blokkja is). A régi 900/760/520 px-es határok **sehol nem maradnak** a kódban.
- [ ] Mobil navigáció: nincs hamburger-menü (v1 döntés marad).
- [ ] Vizuális egyezés a 390/768/1440 px Launch frame-ekkel, és hogy 360-1920 px között nincs vízszintes görgetés/kilógás: **lásd 7. szekció, nem ellenőrizhető innen.**

## 7. T7 - Akadálymentesség

- [ ] **Kontraszt, futtatható tesztként, nem csak egyszeri számításként (Suzan, 2026-12-10).** Egy kézi számítás egy üzenetben nem reprodukálható - fél év múlva senki nem tudja ellenőrizni, hogy egy token-módosítás elrontott-e valamit. Ezért kötelező `test/contrast.test.ts` (a `test/theme.test.ts` mellé, Ford feladata, kanban kártya kiadva):
  - a tényleges `assets/css/tokens.css`-t olvassa be futásidőben, nem egy JS-be másolt értéktáblát;
  - oldja fel a `var(--x)` láncot rekurzívan hex-ig, mind a 6 stílus/téma kombinációra (a `--palette-light-*`/`--palette-dark-*` a stílus-blokkból, a `--color-*` a téma-blokkból jön, ebben a sorrendben);
  - legalább ezekre a párokra számoljon WCAG-kontrasztot: `text-default`/`bg-default`, `text-muted`/`bg-default`, `text-muted`/`bg-subtle`, `action-primary-text`/`action-primary-bg`, `text-accent`/`bg-default`, `feedback-error-text`/`feedback-error-bg`;
  - **bukjon el**, ha bármelyik pár bármelyik kombinációban 4.5 alá megy, és írja ki, melyik kombináció/pár/érték hibázott.
  - Saját, kézi számításom (a token-lánc tényleges hex-értékeiből, nem Figma-exportból) 4.61:1 minimumot adott - a Hybrid Light `text-muted`/`bg-subtle` párra -, szó szerint egyezve Jocc Figma-mérésével. Ez a szám a teszt megírásáig egyszeri, nem reprodukálható bizonyíték; a teszt megírása után válik tartós, önellenőrző garanciává.
- [ ] **Ami a tesztből sem következik automatikusan:** hogy egy adott komponens tényleg a helyes tokent használja-e (nem egy beégetett hex-et vagy rossz szemantikus tokent). Ez a T1 grep-ellenőrzésével együtt zárható le, de a végső szót a valódi renderelt oldal `getComputedStyle`-ja adja (axe/Lighthouse) - **lásd 10. szekció lent.**
- [ ] `--shadow-focus` (fókuszgyűrű) minden interaktív elemen látszik - kód-szinten ellenőrizhető (van `:focus-visible` szabály, ami a tokent használja), vizuálisan nem.
- [ ] `prefers-reduced-motion` esetén nincs animáció - a `tokens.vars.css` 6. blokkja ezt kezeli, grep-pel ellenőrizhető, hogy a komponensek nem kerülik meg saját `transition`/`animation` szabállyal.

## 8. T8 - Átadás vissza

- [ ] `preview.jocc.hu` telepítve, `releaseMode="launch"`-csal.
- [ ] Van egy második preview (build vagy query param) `releaseMode="concept"`-tel.
- [ ] Képernyőképek 390/768/1440 px-en, mind a 6 kombinációban, Launch állapotban: **lásd 7. szekció, mi nem tudjuk elkészíteni.**
- [ ] `docs/DEVIATIONS.md` és egy rövid changelog frissül.

## 9. Mi NEM része ennek a körnek (HANDOFF-v2 8. pont)

Placeholder-/TODO-tisztítás, jogi linkek (Adatkezelés, Impresszum), LinkedIn, foglalási link bekötése, saját domain-es e-mail, előadás-évszámok pótlása, valódi ajánlások/esettanulmány-oldalak, hero-kép módosítása, bármilyen új szekció/szöveg/funkció a HANDOFF-v2-n túl. Ha munka közben ilyen felmerül, Joccot kell megkérdezni, nem eldönteni.

---

## 10. Mit NEM tudunk ellenőrizni innen, és miért

Nincs böngészőnk és nincs Figma-hozzáférésünk. Ez nem apró rés - a HANDOFF-v2 elfogadási feltételei közül több pont **kifejezetten** böngészőt vagy Figmát feltételez. Pontosan ezek:

| # | Mit nem tudunk ellenőrizni | Miért | Melyik pontot érinti |
|---|---|---|---|
| 1 | **Vizuális egyezés a Figma Launch frame-ekkel** (390/768/1440 px) | Nincs Figma-hozzáférésünk, és nincs renderelt oldal, amit össze lehetne vetni vele. Ez a HANDOFF-v2 T3 és T6 "kész, ha" feltétele szó szerint erre hivatkozik. | T3, T6 |
| 2 | **360-1920 px közötti valódi törésviselkedés** (nincs kilógás, görgetés, rossz törés) | A töréspont-CSS-szabály létezése (1. szekció) nem azonos azzal, hogy a layout tényleg jól néz ki minden közbenső méretnél - ehhez renderelt oldal kell. | T6 |
| 3 | **Kontraszt valódi böngészős méréssel** (axe, Lighthouse) | A tokenekből számolt kontraszt (7. szekció) bizonyítja, hogy a token-lánc önmagában rendben van, és pontosan reprodukálja Jocc Figma-mérését (4.61:1) - ez erős, de nem helyettesíti a tényleges renderelt oldal mérését, mert egy komponens elméletben használhat rossz tokent vagy felülírhatja egy specifikusabb szabály. | T7 |
| 4 | **T8 képernyőképek** (390/768/1440 px, 6 kombináció, Launch) | Ehhez fejlélkül böngésző (Playwright/Chromium) vagy tényleges képernyőkép-készítés kell, ami jelenleg nincs telepítve ezen a gépen. | T8 |
| 5 | **A fókuszgyűrű és az animáció-kikapcsolás tényleges vizuális/futásidejű helyessége** | A szabály létezik a tokenekben és valószínűleg a komponensekben, de hogy tényleg úgy is viselkedik böngészőben, az csak futtatva látszik. | T7 |

Ezekről Suzan már ír Joccnak (fejnélküli böngésző telepítése vagy Jocc saját képernyőképei). Amíg nincs megoldás, a 7. és 8. szekció fenti pontjai **nyitva maradnak**, nem jelölhetők kész-nek puszta kód-olvasással.

**Ami EBBŐL A LISTÁBÓL MÉGIS részben ellenőrizhető volt kód/token-szinten, és ezt meg is tettem:** a kontraszt-számítás (3. sor) - nem helyettesíti a böngészős mérést, de önmagában értékes megerősítés, és megnevezi a legszűkebb margójú tokenpárt (Hybrid Light, `text-muted`/`bg-subtle`, 4.61:1), amit érdemes külön figyelni, ha a tokenek még finomhangolásra kerülnek.
