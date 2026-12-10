# jocc.hu Nuxt-újraépítés - Átvételi feltételek (v1, ARCHÍV)

**ARCHIVÁLVA: 2026-12-10.** Jocc v2 csomagja (`handoff/v2/`) óta ez a dokumentum nem érvényes mérce. A mai mérce a Figma-terv és a `handoff/v2/design-tokens/` export, lásd `docs/ACCEPTANCE.md`. Ez a fájl csak történeti - a `reference/index.html`-hez való hűség idejéből.

**Készítette:** Trillian (Product Owner)
**Dátum:** 2026-12-08
**Cél:** `reference/index.html` (változatlan, Jocc saját kézzel épített oldala) Nuxtban, komponensekre bontva, két nyelven.
**A `reference/` mappához senki nem nyúl.** Az a mérce, nem a kiindulópont szerkeszthető másolata.

---

## 1. Mit jelent, hogy "kész"

Nem pixel-pontos egyezés a cél (a Nuxt-markup óhatatlanul más lesz), hanem hogy az alábbi pontok mindegyike igaz legyen. Mindegyik ellenőrizhető a referenciával összevetve.

**Szöveg**
- [ ] A referencia minden magyar szövege (fejlécek, hero, trust-strip 4 tétele, mind a 4 szolgáltatás-sor leírással és meta-szöveggel, mind a 3 csomag-kártya teljes tartalommal, a 4 lépés-strip, a system szekció szövegei, a rólam-szöveg, a 4 chip, a 4 előadás/tréning tétel, a kapcsolat szekció és a footer) szóról szóra megjelenik a magyar nyelvű oldalon.
- [ ] A szekciók sorrendje azonos: header -> hero -> trust -> szolgáltatások -> csomagok -> system -> rólam -> kapcsolat -> footer.

**Design tokenek és tipográfia**
- [ ] A `:root`, a `[data-theme="dark"]` és a `[data-corners="sharp"]` alatti összes token (szín hex-érték, spacing-skála, radius-skála, betűtípus-nevek) változatlanul átkerül. Nem "hasonló", hanem azonos érték.
- [ ] A három betűtípus (Bricolage Grotesque, Geist, Geist Mono) a `reference/fonts/` woff2 fájljaiból töltődik be, saját hosztolással. Nem Google Fonts, nem más CDN-helyettesítő.
- [ ] A hero kép ugyanaz a fájl, ugyanaz az alt szöveg, ugyanaz a méretarány.
- [ ] **Favicon/app-icon.** A referenciában nincs; a Nuxt-verzióban legyen hely és technikai rész (link tag-ek, méretek), benne egy egyszerű jelölő az oldal saját tipográfiájából és színeiből. Nem új márkajegy - lásd 5. szekció, 3. pont, Suzan döntése 2026-12-08.

**Viselkedés**
- [ ] A téma- (világos/sötét) és sarok- (kerek/éles) váltó gombok működnek, a live token-lista és az élő előnézet frissül, és a választás `localStorage`-ban megmarad újratöltés után - pontosan úgy, mint a referenciában. Ez az egyetlen interaktív rész, nem hagyható el és nem egyszerűsíthető le statikus képpé.
- [ ] A témaváltás NEM az OS-beállításból automatikus (nincs `prefers-color-scheme` auto-detect a referenciában), hanem kézi kapcsoló, alapértelmezetten világos. Ez marad így.
- [ ] Minden `mailto:` link ugyanazzal az előre kitöltött tárggyal, a `tel:` link ugyanazzal a számmal.

**Mobil**
- [ ] A törésfontok és az összecsukódási viselkedés megegyezik: hero/about/system/contact grid 1 oszlopra 900px alatt, trust-grid 4->2->1 (900px, 520px), a fő navigációs linkek eltűnnek 760px alatt és csak a "Beszéljünk" gomb marad. **Ez döntés, nem mulasztás - lásd 5. szekció, 1. pont: nincs hamburger-menü, Suzan döntése 2026-12-08.**

**Amit NEM mérünk, mert a referencia sem teszi**
- Lighthouse-pontszám, konkrét betöltési idő - nincs ilyen elvárás megfogalmazva, ne találjunk ki célszámot.

---

## 2. Két nyelv - a határvonal

- **Alapértelmezett nyelv: magyar**, prefix nélkül (`jocc.hu/...`), mert ez a mai valós URL és a mai közönség.
- **Angol: `/en/` előtag** (`jocc.hu/en/...`). Ez a szokásos Nuxt i18n mintázat, és nem töri meg a meglévő magyar URL-eket.
- **Az angol szöveg NINCS MEG, és nem Ford vagy én írjuk meg.** A szerkezet (komponensek, szövegkulcsok) elkészül i18n-placeholderekkel, de a végleges angol szöveget Jocc adja. Ne találjunk ki marketingszöveget a saját szakmai önéletrajzára - az ő hangja.
- **Placeholder-szabály, amíg az angol szöveg nem jön meg:** a helykitöltő szöveg legyen felismerhetően placeholder (pl. `[EN: hero lead]`), NE kész hangzású, kitalált angol mondat - senki ne keverje össze a kettőt commit review közben.
- **Az `/en/` útvonal ne legyen publikus/indexelt, amíg a valódi angol szöveg nincs jóváhagyva.** A szerkezet elkészülhet és tesztelhető belső linkkel, de `sitemap`-ba és `hreflang`-ba csak jóváhagyás után kerül.
- A hreflang/canonical i18n-technikáját (melyik Nuxt modul, hogyan) Ford dönti el - ez a "hogyan", nem a "mit".

---

## 3. "Minden legyen komponensben" - a szekció- és komponens-bontás

### Oldal-szekciók (egy-egy komponens):
1. **SiteHeader** - brand/logó + fő navigáció + "Beszéljünk" CTA
2. **HeroSection** - badge, eyebrow, H1, lead, két CTA, hero kép
3. **TrustStrip** - 4 elemű rács, dekoratív saroklicsíkokkal
4. **ServicesSection** - szekciófejléc + ismétlődő szolgáltatás-sorok
5. **PackagesSection** - szekciófejléc + ismétlődő csomag-kártyák + folyamat-lépések csík
6. **SystemSection** - a sötét/inverz "ez az oldal is design system" demó: téma/sarok kapcsoló, token-lista, élő előnézet. **Ez az egyetlen szekció, amiben tényleges állapot és interakció van, nem csak statikus tartalom.**
7. **AboutSection** - bio szöveg, chip-lista, előadások/tréningek listája
8. **ContactSection** - cím/lead, számozott lépések, kapcsolat-linkek
9. **SiteFooter**

### Ismétlődő (lista-elem) komponensek:
- **ServiceRow** (4x, egy "minor" variánssal a kiegészítő szolgáltatásnál)
- **PackageCard** (3x)
- **ProcessStep** (4x, a csomagoknál és a kapcsolatnál is - két helyen hasonló mintázat, érdemes egy komponensből dolgozni)
- **TalkItem** (4x, az előadások listájában)
- **ContactLink** (2x, email + telefon)

### Primitívek (a design system alapjai, mindenhol újrafelhasználva):
- **Button** (primary/secondary variáns)
- **ArrowLink** (nyilas szöveges link)
- **Badge** (a hero elérhetőség-jelzője)
- **SectionHead** (mono felirat + H2 + lead bekezdés - ez a minta 4 szekcióban is megjelenik azonos formában)
- **Chip**

Ez a lista Ford komponens-listájának alapja. Ha egy komponens 2+ helyen ismétlődik eltérő tartalommal, de azonos mintázattal, az önálló, paraméterezett komponens legyen, nem copy-paste.

---

## 4. Mi NEM része ennek a körnek

- CMS vagy admin felület - a tartalom a kódban/i18n-fájlokban él, szerkesztése commit.
- Blog.
- Analitika - a referenciában nincs semmilyen mérőkód, ne kerüljön be most sem.
- Backendre küldött űrlap - a kapcsolat szekció `mailto:`/`tel:` linkekből áll a referenciában is, marad úgy. Nincs form-submit, nincs backend.
- Bármilyen új tartalom, amit a referencia nem tartalmaz: portfólió/projekt-galéria, ügyfélvélemények, hírlevél-feliratkozás, social media linkek/ikonok, árazás a meglévő 3 kártyán túl.
- Automatikus sötét mód OS-beállításból - lásd 1. szekció, kézi kapcsoló marad.
- Több aloldal - ez egyetlen egyoldalas (one-pager) rebuild, két nyelven, nem több route különböző tartalommal.

Ha ezek közül bármelyik felmerül munka közben, az Jocc explicit jóváhagyása nélkül nem kerül be, és Suzanon keresztül kell eljusson hozzá.

---

## 5. A négy bizonytalan pont - eldöntve, 2026-12-08

**Fontos, hogy 3 hónap múlva is látszódjon: a hiányzó mobil menü döntés volt, nem feledékenység.**

| # | Kérdés | Döntés | Ki döntötte, mikor |
|---|---|---|---|
| 1 | **Mobil navigáció.** A referenciában 760px alatt a nav-linkek eltűnnek, nincs hamburger-menü, csak a "Beszéljünk" gomb marad. | **A referencia szó szerinti viselkedése marad: nincs hamburger-menü.** Ez rekonstrukció, nem redesign. Jocc maga UX designer - ha hiányzik neki egy mobil menü, ő dönt róla, nem mi találjuk ki helyette. Megjegyzésként jelezve neki, de nem blokkoló, a munka nem áll meg miatta. | Suzan, 2026-12-08 |
| 2 | **Az angol indulás ütemezése.** | **A magyar megy élesbe először. Az angol külön, később, amikor Jocc szövege megjön.** Nincs ok a magyart egy hiányzó fordítás miatt visszatartani. Időzítés, nem ízlés. | Suzan, 2026-12-08 |
| 3 | **Nincs favicon/app-icon a referenciában.** | **Elkészül a hely és a technikai rész (link tag-ek, méretek, manifest ahol kell), benne egy egyszerű jelölő, ami az oldal saját tipográfiájából és színeiből származik.** Ez egy technikai rés betöltése, nem új márkajegy kitalálása - Jocc egy fájl cseréjével felülírhatja, amikor saját ikont ad. | Suzan, 2026-12-08 |
| 4 | **Nincs adatkezelési tájékoztató / impresszum link a footerben.** | **Jocc elé megy.** Tartalmi és jogi kérdés, nem a rekonstrukció része. Nem blokkoló: addig a referencia szerint épül, azaz nincs ilyen link. | Suzan eszkalálja Joccnak, 2026-12-08 |

A 2-4. pont nem blokkolja Ford indulását. Az 1. és 3. pont döntése a komponens-munkára közvetlenül hat (SiteHeader: nincs mobil-menü komponens; favicon/meta: kerüljön be az alap technikai résznek, saját tipó/szín alapú jelölővel).
