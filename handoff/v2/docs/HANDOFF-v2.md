# jocc.hu főoldal v2 - fejlesztői átadás

**Megrendelő:** Jocc (Vincze József)
**Dátum:** 2026-12-10
**Repo:** https://github.com/vjocc/jocc.hu
**Állapot, amit most kérek:** a teljes új verzió működjön, mindhárom stílusban (Hybrid, Modern, Brutalist), világos és sötét témában, a **Launch** kapcsolóállással. Placeholder- és TODO-tisztítás **nem** része ennek a körnek, az az élesítés előtti utolsó lépés lesz (lásd 9. pont).

---

## 1. Mi változott a mostani munkához képest

A mostani Nuxt-build a `reference/index.html` (Jocc korábbi, kézzel épített oldala) hű rekonstrukciója. Ez a kör **nem rekonstrukció, hanem az új verzió megvalósítása**:

- **Az új mérce a Figma-terv és a design token export**, nem a `reference/index.html`. A `reference/` mappa marad történeti anyagként, de már nem az elfogadás alapja.
- A `docs/ACCEPTANCE.md` erre a körre **nem érvényes**, kerüljön `docs/archive/ACCEPTANCE-v1.md` alá. Helyette ez a dokumentum és a 8. pont ellenőrzőlistája számít.
- A `docs/DEVIATIONS.md` döntései közül ami **marad**: a Geist latin-ext betűfájlok és a unicode-range javítás (#1), a pre-paint téma-init script (#2, csak most `data-style` + `data-theme` kulcsokra).
- A 2026-12-08-i döntések közül ami **marad**: nincs hamburger-menü mobilon, nincs analitika, nincs backend, a kapcsolat `mailto:`/`tel:` linkekből áll, a favicon marad.
- A "Mi NEM része" lista (ACCEPTANCE 4. pont) **felülíródik** ezeknél: Munkák szekció, Ajánlások szekció, ügyfél-névsor. Ezek most bekerülnek, de kapcsolóval (Launch-ban rejtve, lásd 4. pont).

## 2. Források

| Mi | Hol |
|---|---|
| Figma fájl | https://www.figma.com/design/5fE0ZsRDLekr3WVRkGKpSx/PortfolioUntitled |
| **Launch, desktop (1440)** - ez a fő mérce | `?node-id=110-9305`, Pages - Desktop oldal, "Home - Desktop / HU Launch" |
| Launch, tablet (768) | `?node-id=110-9331`, "Home - Tablet / HU Launch" |
| Launch, mobil (390) | `?node-id=110-9344`, "Home - Mobile / HU Launch" |
| Koncepció (minden kapcsoló be), desktop / tablet / mobil | `?node-id=32-504`, `36-2019`, `36-3319` |
| Angol koncepció, desktop | `?node-id=110-9318` |
| Komponensek (leírással, Vue-névvel) | Components oldal (`?node-id=5-5`) |
| Design tokenek | `design-tokens/` mappa ebben a csomagban |
| Szövegek | `i18n/locales/hu.json`, `en.json` ebben a csomagban |
| Kapcsolók, nem fordítandó adatok | `app.config.ts` ebben a csomagban |

Ha a csapat használja a Figma MCP-t, a fenti node-okból a `get_design_context` közvetlenül adja a kódhoz szükséges adatokat. A Figma kimenete referencia, nem bemásolandó kód: a meglévő komponensekhez és tokenekhez kell igazítani.

A Figma minden komponensének leírásában benne van a prop-lista és a Vue-komponens neve. A Release kapcsolók a Figmában a "Release" változógyűjteményben vannak, módjai: Koncepció és Launch.

## 3. Alapszabályok

1. **Komponensben nincs nyers érték.** Szín, térköz, betűméret, radius, keret, árnyék csak szemantikus tokenből jön (`--color-*`, `--space-*`, `--type-*`, `--radius-button` stb.). Primitív token (`--color-cobalt-600`, `--neutral-900`) és hex érték komponensben nem lehet. Ma ilyen van például: `var(--cobalt-600)`, `var(--dark-50)`, `var(--neutral-900)`.
2. **Szöveg csak i18n-ből.** Komponensben nincs beégetett szöveg és e-mail cím. Ma például a `ServiceRow.vue` mailto-ja beégetett címet használ, ezt a `contact.email` kulcsból kell venni.
3. **Kapcsoló és nem fordítandó adat csak `app.config.ts`-ből** (release flagek, ügyfélnevek, badge dátum, munkakártya meta).
4. **A meglévő `hu.json` szövegei maradnak**, ahol már van értékük. Jocc ezeket a Figma után finomította, az ő verziója az érvényes. Ahol a Figma más szöveget mutat ugyanarra a helyre, a `hu.json` nyer (lásd 7. pont). Új szöveg csak az új kulcsoknál jön a Figmából.
5. **Nincs kitalált tartalom.** Ha valamihez hiányzik adat, a mező legyen üres, és a komponens üres értéknél ne jelenítse meg (például előadás évszáma). Ne kerüljön ki placeholder-szöveg.
6. Minden eltérés a tervtől kerüljön dátummal a `docs/DEVIATIONS.md`-be, ahogy eddig.

## 4. Release kapcsolók (Koncepció / Launch)

`app.config.ts`, `release` blokk. Alapértelmezés: `releaseMode = "launch"`.

| Kapcsoló | Koncepció | Launch | Mit vezérel |
|---|---|---|---|
| `showWork` | be | ki | Munkák szekció **és** a "Munkák" menüpont együtt |
| `showTestimonials` | be | ki | Ajánlások szekció |
| `showContactQuote` | be | ki | Idézet a Kapcsolat mellett |
| `showClients` | be | be | "Projektek, amelyeken dolgoztam" sor; ha egy név sem látszik, a sor el sem renderelődik |
| `clients[].show` | be | be | ügyfélnevenként |

A hero másodlagos CTA-ja követi a `showWork`-öt: ha igaz, "Munkák" (`hero.ctaSecondaryWork`, `#munkak`), ha hamis, "Szolgáltatások" (`hero.ctaSecondary`, `#szolgaltatasok`). A gomb sosem tűnik el.

Rejtett szekció ne legyen a DOM-ban (`v-if`, nem `display:none`), és a horgonyára se mutasson link.

## 5. Feladatok, sorrendben

Minden feladat külön commit vagy PR legyen, a felsorolt elfogadási feltételekkel.

### T1. Tokenek: 3 stílus x 2 téma

- Az `assets/css/tokens.css` szín-, térköz-, típus- és radius-blokkját a `design-tokens/tokens.vars.css` váltja (sima CSS, Tailwind nélkül). Ha a csapat inkább Tailwind v4-re állna, a `design-tokens/theme.css` ugyanez Tailwind belépési fájlként. A mostani stackhez a `tokens.vars.css` javasolt.
- A `@font-face` blokk marad (DEVIATIONS #1), és bővül a Modern és Brutalist betűtípusokkal: **Fraunces, Inter, JetBrains Mono** (Modern), **Archivo, Space Grotesk, IBM Plex Mono** (Brutalist). Ugyanúgy saját hosztolással, latin + latin-ext bontásban, ugyanazzal a unicode-range logikával, amit a font-unicode-range teszt ellenőriz. A tesztet ki kell terjeszteni az új családokra.
- A `<html>` attribútumai: `data-style="hybrid|modern|brutalist"` és `data-theme="light|dark"`. A `data-corners` megszűnik, a sarokkerekítés a stílus része.
- `utils/themeInitScript.ts` és `composables/useTheme.ts`: `jocc-style` és `jocc-theme` localStorage-kulcs, `setStyle()`, alapérték az `app.config.ts`-ből (Hybrid, világos). Nincs `prefers-color-scheme` auto-detect, ez marad.
- `theme-color` meta a `--color-bg-default` aktuális értékéből jöjjön, mind a 6 kombinációra.
- A régi tokennevek cseréje a komponensekben, például: `--color-bg-surface` -> `--color-bg-default`, `--radius-lg` -> `--radius-card`, `--radius-sm` -> `--radius-button`, `--font-display` -> `--font-family-display`, `--space-6` -> a megfelelő szemantikus térköz (`--space-gutter`, `--space-stack-md` stb.). A sötét System szekció `--color-text-inverse-muted` helyett egy `data-theme="dark"` részfát kapjon, és a szokásos `--color-text-muted`-ot használja.

**Kész, ha:** mind a 6 kombináció (3 stílus x 2 téma) helyesen jelenik meg; a komponensekben nincs hex és primitív token (grep-pel ellenőrizve); a témaváltás nem villan újratöltéskor; a meglévő tesztek zöldek, az új kulcsokra frissítve.

### T2. Rendszer szekció (SystemSection)

- A Sarkok váltó helyére Stílus váltó jön: Hybrid / Modern / Brutalist (`system.styleLabel`, `styleHybrid`...). Mellette a Téma váltó marad.
- A TokenList a `data-style` és `data-theme` változásait figyelje (a mostani MutationObserver `data-corners` helyett `data-style`), és az új tokenneveket mutassa.
- Az előnézet címe a hero H1 (`system.previewTitle`).

**Kész, ha:** a stílus- és témaváltó az egész oldalt átváltja, a választás újratöltés után megmarad, és a token-lista a valós aktuális értékeket mutatja.

### T3. Új és módosított komponensek

A Figma Components oldalon mindegyiknek van leírása, prop-listája és Vue-neve.

| Komponens | Változás |
|---|---|
| `SiteHeader` | új "Munkák" menüpont (`header.navWork`, `#munkak`), csak ha `showWork` |
| `HeroSection` + `Badge` | másodlagos CTA váltás (4. pont); badge: `hero.badgeDatePrefix` + `availabilityUpdated` a configból |
| `TrustStrip` | a 4 doboz alatt az ügyfél-névsor: címke `trust.clientsLabel`, nevek a `clients` listából, szöveges wordmarkként, balra igazítva, futószalag és ikon nélkül. A Figma `ClientLogo` komponensének van `type: text / logo` állapota; most csak a text kell, de a komponens fogadjon később logót is |
| **új** `WorkSection` + `CaseTeaser` | 3 kártya: 1 nagy, 2 kisebb. Mezők: iparág / év, cím, probléma, megoldás, szerep, szolgáltatás-címkék. Állapot: `coming-soon` (nem kattintható, "Esettanulmány hamarosan") vagy `published` (link a `caseUrl`-re). Kép nincs. `id="munkak"` |
| `ServiceRow` | számozás nincs; mailto a `contact.email`-ből; a link szövege mindenhol `services.linkText` |
| `PackageCard` | fix sorrend: cím (a legerősebb elem), leírás, kiemelés (`highlight`, kisebb, accent szín), Kinek szól, Mit kapsz (3 pont), Keret (`frameLabel` + `frame`), CTA. A CTA-k egy vonalban, a kártyák egyforma magasak egy sorban. Ár nincs |
| Csomagok alatti folyamatsáv | 4 lépés (`packages.steps`), kompakt sávban |
| **új** `TestimonialsSection` + `TestimonialQuote` | 1 nagy idézet teljes szélességben, alatta 2 kisebb kártya. Aláírás: szerepkör + cég típusa, név nincs. Csak ha `showTestimonials` |
| `AboutSection` + `TalkItem` | új `year` mező, üres értéknél nem jelenik meg; új, ötödik tétel (Magyar Posta) |
| `ContactSection` | kapcsolatgomb két állapottal: ha `contact.bookingUrl` üres, akkor e-mail (`contact.ctaEmail`, levél ikon, mailto), egyébként foglalás (`contact.ctaBooking`, naptár ikon). Idézet (`contact.quote`), csak ha `showContactQuote` |

**Kész, ha:** minden komponens a Figma Launch és Koncepció frame-jének megfelelően néz ki desktopon, tableten és mobilon, és csak tokeneket használ.

### T4. Oldalsorrend (`pages/index.vue`)

1. SiteHeader
2. HeroSection
3. TrustStrip (+ ügyfél-névsor)
4. WorkSection (`showWork`)
5. ServicesSection
6. PackagesSection (+ folyamatsáv)
7. TestimonialsSection (`showTestimonials`)
8. SystemSection
9. AboutSection (+ előadások és tréningek)
10. ContactSection (+ idézet: `showContactQuote`)
11. SiteFooter

Globális szakaszszámozás (01 / ...) nincs.

### T5. Szövegek

- Az `i18n/locales/hu.json` és `en.json` ebben a csomagban **cserefájl**: a meglévő kulcsok és értékek megmaradtak, az új kulcsok hozzáadva, a `system.corners*` kulcsok törölve, a `hero.badgeDate` helyett `hero.badgeDatePrefix` van. A két fájl kulcsszerkezete azonos.
- A `_note` kulcsok szerkesztői megjegyzések, nem jelennek meg az oldalon.
- **Az angol szöveg tervezet**, Jocc még jóváhagyja. Az `/en/` útvonal ezért marad `noindex`, nem kerül a sitemapbe és a hreflangba (ACCEPTANCE v1 2. pontja ebben érvényes marad). A nyelvváltó a fejlécben nem jelenik meg, amíg Jocc nem jelzi, hogy az angol kész.
- Az előadáscímek magyarul maradnak az angol oldalon is, mert rögzített címek.

**Kész, ha:** egyetlen látható szöveg sem jön komponensből, és mindkét nyelven minden kulcs megvan.

### T6. Reszponzív viselkedés

- A törésfontok a tokenekből: mobil `< 768px`, tablet `>= 768px`, desktop `>= 1280px` (mobile-first). A mostani 900/760/520 px-es töréspontok ezekre cserélődnek.
- A mérce a három Launch frame: 390, 768 és 1440 px.
- Mobil navigáció: marad a 2026-12-08-i döntés, nincs hamburger-menü.

**Kész, ha:** 360 és 1920 px között sehol nincs vízszintes görgetés, kilógó szöveg vagy rosszul törő gomb; az érintési célok legalább 44 px-esek.

### T7. Akadálymentesség

- Minden szöveg és háttér párosítás legalább 4.5:1, mind a 6 stílus/téma kombinációban. A tokeneket a Figmában lemértük, a legkisebb érték 4.61:1, de a valódi böngészős renderelésen is mérni kell (például axe vagy Lighthouse contrast audit).
- A fókuszgyűrű (`--shadow-focus`) minden interaktív elemen látszik.
- `prefers-reduced-motion` esetén nincs animáció (a token CSS ezt kezeli).

### T8. Átadás vissza

- `preview.jocc.hu`-ra telepítve, `releaseMode = "launch"`-csal.
- Egy második preview build (vagy query paraméter, ha egyszerűbb) `releaseMode = "concept"`-tel, hogy Jocc a teljes koncepciót is lássa élőben.
- Képernyőképek 390 / 768 / 1440 px-en, mind a 6 stílus/téma kombinációban, Launch állapotban.
- Frissített `docs/DEVIATIONS.md` és rövid változásnapló.

## 6. Ellenőrzőlista

- [ ] 3 stílus x 2 téma működik, megmarad újratöltés után, nem villan
- [ ] Komponensekben nincs hex, primitív token és beégetett szöveg
- [ ] Launch: nincs Munkák szekció, menüpont, Ajánlások és kapcsolati idézet; a hero 2. CTA-ja "Szolgáltatások"
- [ ] Koncepció: minden látszik, a hero 2. CTA-ja "Munkák"
- [ ] Ügyfél-névsor nevenként kapcsolható, nulla névnél eltűnik
- [ ] Csomagkártyák: egységes sorrend, egy vonalban álló CTA-k, ár nélkül
- [ ] Szolgáltatások számozás nélkül, globális szakaszindex nincs
- [ ] Üres mező (például évszám) nem jelenik meg
- [ ] 390 / 768 / 1440 px egyezik a Figma Launch frame-ekkel, 360-1920 px között nincs kilógás
- [ ] Kontrasztmérés a böngészőben, minden kombinációban legalább 4.5:1
- [ ] `/en/` noindex, nyelvváltó rejtve
- [ ] Tesztek zöldek (téma, betűtípus unicode-range, új kapcsolók)

## 7. Szövegek, ahol a hu.json és a Figma eltér

A `hu.json` értéke marad (3. pont, 4. szabály). Tájékoztatásul, hogy a vizuális összevetésnél ne hibának lássák:

| Hely | hu.json (érvényes) | Figma |
|---|---|---|
| Hero elsődleges CTA | "Írj nekem" | "Írj e-mailt" |
| Badge dátum | "2026. dec." | "2026.11." |
| Rólam cím | "Designer, fejlesztői múlttal." | "Rólam röviden" |
| Kapcsolat bevezető és 3 lépés | a hu.json szövegei | "Egy munkanapon belül válaszolok" stb. |
| Kapcsolat e-mail | a hu.json címe | joci@jocc.hu |
| Generali tréning címe | "Design system tréning termékcsapatoknak" | "Design System és Figma" |
| Szolgáltatások, Csomagok | apró szórendi eltérések | |

## 8. Ami ebben a körben NEM feladat

- Placeholder- és TODO-tisztítás, jogi linkek (Adatkezelés, Impresszum), LinkedIn, foglalási link, saját domaines e-mail, előadás-évszámok. Ezek a következő, élesítés előtti körben jönnek.
- Valódi ajánlások és esettanulmány-oldalak. Amíg nincsenek, a kapcsolójuk Launch-ban ki van kapcsolva.
- Hero kép módosítása. A fájl és Jocc arca változatlan marad.
- Új szekció, szöveg vagy funkció a fentieken túl. Ha munka közben ilyen felmerül, kérdezzétek meg Joccot.

## 9. Következő kör (tájékoztatás)

Élesítés előtt egy külön kör: TODO-tisztítás, jogi oldalak, végleges szövegek, angol jóváhagyás, ügyfélengedélyek alapján a névsor és a kapcsolók végleges állása.
