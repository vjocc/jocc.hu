# jocc.hu Nuxt-újraépítés - Átvételi feltételek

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

**Viselkedés**
- [ ] A téma- (világos/sötét) és sarok- (kerek/éles) váltó gombok működnek, a live token-lista és az élő előnézet frissül, és a választás `localStorage`-ban megmarad újratöltés után - pontosan úgy, mint a referenciában. Ez az egyetlen interaktív rész, nem hagyható el és nem egyszerűsíthető le statikus képpé.
- [ ] A témaváltás NEM az OS-beállításból automatikus (nincs `prefers-color-scheme` auto-detect a referenciában), hanem kézi kapcsoló, alapértelmezetten világos. Ez marad így.
- [ ] Minden `mailto:` link ugyanazzal az előre kitöltött tárggyal, a `tel:` link ugyanazzal a számmal.

**Mobil**
- [ ] A törésfontok és az összecsukódási viselkedés megegyezik: hero/about/system/contact grid 1 oszlopra 900px alatt, trust-grid 4->2->1 (900px, 520px), a fő navigációs linkek eltűnnek 760px alatt és csak a "Beszéljünk" gomb marad - **lásd 5. szekció, ez bizonytalan pont, nem simán átveendő.**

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

## 5. Bizonytalan pontok - Jocc ízlésére tartoznak, NEM döntöm el

| # | Kérdés | Miért nem döntöm el |
|---|---|---|
| 1 | **Mobil navigáció.** A referenciában 760px alatt a nav-linkek egyszerűen eltűnnek, nincs hamburger-menü, csak a "Beszéljünk" gomb marad látható. Szó szerint ezt replikáljuk, vagy ez egy hiányosság, amit a Nuxt-verzióban Jocc szeretne javítva (mobil menü)? | Ez a "ugyanaz a mobil viselkedés" kritérium és a "ne találjunk fel semmi újat" elv között dönt, és ízlés/UX-prioritás kérdése. |
| 2 | **Az angol indulás ütemezése.** A magyar verzió induljon előbb, és az `/en/` külön, később, ahogy Jocc megadja a szöveget? Vagy a teljes oldal (mindkét nyelv) egyszerre menjen élesbe? | Ez Jocc időbeosztása és launch-preferenciája, nem technikai kérdés. |
| 3 | **Nincs favicon/app-icon a referenciában.** Ez a mai pillanatban hiányzik, vagy Jocc még nem jutott el hozzá, és most kellene pótolni? | Ha pótolni kell, az új grafikai elem, ami nincs a referenciában - ízlés/márka kérdés, nem rekonstrukció. |
| 4 | **Nincs adatkezelési tájékoztató / impresszum link a footerben.** Ez szándékos (még nincs rá szükség), vagy ezt a kört már érdemes lenne vele kiegészíteni? | Jogi/tartalmi döntés, nem a vizuális rekonstrukció része - de összefügghet a launch időzítésével. |

Ezekre a kártya-kiosztás előtt kérek választ Suzantól/Jocctól - amíg nincs válasz, Ford az 1. és a 4. kérdésnél a referencia szó szerinti viselkedését építi (nincs mobil menü, nincs impresszum-link), mert az az egyetlen dokumentált alapállás.
