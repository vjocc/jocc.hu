Szia Suzan!

Jön a jocc.hu főoldal következő köre. Ez már nem a `reference/index.html` rekonstrukciója, hanem az új verzió megvalósítása a Figma-terv és a design tokenek alapján: három stílus (Hybrid, Modern, Brutalist), mindegyik világos és sötét témában, Launch kapcsolóállással.

A csomag tartalma:
- `docs/HANDOFF-v2.md`: a teljes átadás, feladatokra bontva (T1-T8), elfogadási feltételekkel és ellenőrzőlistával. Ez váltja a `docs/ACCEPTANCE.md`-t.
- `design-tokens/`: a Figmából generált tokenek (`tokens.vars.css` sima CSS-ként, `theme.css` Tailwind v4-hez, DTCG JSON, README).
- `i18n/locales/hu.json` és `en.json`: cserefájlok, azonos kulcsszerkezettel. A meglévő magyar szövegek maradtak, csak új kulcsok jöttek. Az angol tervezet, az `/en/` marad noindex.
- `app.config.ts`: a Release kapcsolók (Koncepció / Launch), az ügyfél-névsor, a badge dátuma és a munkakártyák meta-adatai.

Kérlek, a feladatokat a HANDOFF-v2 sorrendjében vigyétek (tokenek és témaváltás először), külön commitokban. A placeholder- és TODO-tisztítás ebben a körben még nem feladat, az élesítés előtt külön jön.

Ha valami ellentmondásos vagy hiányzik, ne találjátok ki, hanem kérdezzetek. A végén két preview kell: egy Launch és egy Koncepció állással, plusz képernyőképek 390 / 768 / 1440 px-en mind a 6 stílus/téma kombinációban.

Köszi!
Jocc
