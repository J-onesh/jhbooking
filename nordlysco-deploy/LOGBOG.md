# Logbog — Nordlys & Co.

Kronologisk protokol over faste regler og beslutninger for nordlysco.dk.
Nyeste post øverst. Hver post skal kunne læses som en instruks til den næste,
der rører siden.

---

## 2026-11-30 (aften) — Artikel nr. 1 fra serveren er hentet ind. Og tre «færdige» oversættelser var huller

**Hvad der skete:** Forsiden på nordlysco.dk pegede på *Hullet i bunden:
Gældssanering i Danmark* (`gaeldssanering-i-danmark-2026`), som kun fandtes på
serveren. Artiklen er nu hentet ind i repoet med fuld DA/SV/EN/NO.

**Fund, der ændrer arbejdsgangen:** De tre oversættelser af
`hertil-og-ikke-laengere`, der var skrevet færdige tidligere på dagen, dækkede
kun ca. **27 %** af artiklen (609 ord mod 2.281 i den danske tekst). De bestod
sprogtjekket, fordi tjekket målte *tilstedeværelse*, ikke *omfang*. Det er
præcis den slags hul, reglen findes for — en læser ville have fået en
forkortet artikel uden at vide det. Alle tre er nu skrevet i fuld længde
(SV 101 %, EN 115 %, NO 101 % af den danske ordmængde).

**Nye stop-kriterier i `tools/byg-kurateret.js`** (deployet fejler, hvis de
brydes):

1. **Figurerne skal følge med.** Hver oversættelse skal have præcis samme
   `<img src>` i samme rækkefølge som den danske tekst, mindst lige så mange
   `<figcaption>`, og ingen `<img>` uden `alt`. Ellers ville en oversættelse
   «tabe» et billede.
2. **Længdekontrollen.** Er en oversættelse under 60 % af den danske
   ordmængde, er der afsnit, der mangler — og det er et hul.

**Ny konvention:** Den danske brødtekst gemmes også som
`tools/kurateret/<slug>/da.html`. Den er reference for figurerne og
ordmængden, og så redigeres alle fire sprog samme sted. Mangler `da.html`,
bruges brødteksten fra `articles/<slug>.html`.

**Billeder:** Figurerne til gældssaneringsartiklen
(`assets/img/gaeldssanering-2026/`: delekort, `saadan-foregaar-det.jpg`,
`sagsstroem-2023-2025.jpg`, `geografi-2025.jpg`) er **genskabt lokalt** ud fra
de tal og den tekst, artiklen selv angiver — ikke hentet fra serveren, fordi
denne arbejdsstation ikke kan hente binærfiler fra nordlysco.dk. Tallene er de
samme som i artiklen (4.179 / 1.105 / 26 %, 3.972–4.007–4.179, 2.039–1.915–1.885,
1.368–1.272–1.105, 42 % Herning / 40 % Bornholm / 26 % landsgns. / 17 % Sø- og
Handelsretten / 14 % Holstebro). Skal de matche serverens originale grafik
præcist, hentes de med workflowet **«Hent snapshot af nordlysco.dk»** med
stierne i `assets/img/gaeldssanering-2026/`.

**Stadig et hul på siten som helhed:** Serveren har 47 artikler; repoet har nu
4. De øvrige 43 findes kun på serveren og kan derfor hverken kurateres eller
tjekkes. De hentes ind én ad gangen, nyeste først, efter samme rotunde som
nedenfor — og en artikel, der kun ligger på serveren, tæller som et hul, indtil
den er inde.

---

## 2026-11-30 (opdateret) — Kurateret oversættelse er standarden. Ingen huller må gå live

**Regel (fast, gælder alle artikler og alle sider):** Når læseren skifter sprog,
skal ALT skifte — titel, manchet, kicker, byline, dato, læsetid, lister, ticker,
søgning, RSS, hovedbilledets tekst og alt-tekst **og hele brødteksten**.
Oversættelsen skal være **redaktionel (kurateret)**, ikke maskinelt genereret.
Der må ikke være huller: en artikel med et hul i en sprogversion må ikke gå live.

**Hvad «hul» betyder konkret** — alt nedenstående skal være på plads på SV, EN
og NO, før en artikel publiceres:

| Lag | Hvor | Uden det |
|---|---|---|
| Titel, manchet, kicker | `assets/js/sprog-<dato>.js` → `ARTIKLER` | overskriften står på dansk |
| Brødtekst | `tools/kurateret/<slug>/<sprog>.html` | siden vises maskinoversat |
| Billedtekst | `tools/kurateret/<slug>/hero-<sprog>.txt` | billedteksten står på dansk |
| Alt-tekst | `tools/kurateret/<slug>/heroalt-<sprog>.txt` | skærmlæser får dansk |
| Note | `tools/kurateret/<slug>/note-<sprog>.txt` | læseren ved ikke, hvem der har oversat |

**Arbejdsgang ved hver ny artikel (den «rotunde» vi kører normalt):**

1. Skriv artiklen på dansk som normalt (`article-head`, `article-body`,
   `article-hero` — ellers stopper deployet i trin 2b).
2. Læg titel/manchet/kicker på alle fire sprog i `assets/js/sprog-<dato>.js`.
3. Skriv `en.html`, `sv.html`, `no.html` + `hero-*`, `heroalt-*`, `note-*`
   i `tools/kurateret/<slug>/` med **samme struktur** som den danske krop
   (samme antal `h2`, `h3`, `li`, `p`).
4. Kør `node tools/byg-kurateret.js` → bygger
   `assets/js/kurateret-<dato>.js`. Fejler den, er der et hul.
5. Kør `node tools/check-artikel-sprog.js` → skal sige «ingen huller».
6. Tilføj artiklen til forside/indeks: `meta-artikler.js`,
   `articles-index.js`, `edition-data.js`, `emner.js`, `rss.xml`,
   `sitemap.xml` (øverst, nyeste først).
7. Deploy: workflowet kører **2c-forbered** (byg kurateret) og **2c**
   (sprogtjek). Ethvert hul stopper uploaden, før noget sendes til serveren.

**Hvorfor maskinoversættelse ikke er nok:** Den kan ikke garantere tal, navne,
klokkeslæt eller citater, og den kan ikke holde en juridisk eller politisk
nuance fast. På en side, der dækker krig og retsstat, er det ikke en
kosmetisk forskel. Derfor er kurateret tekst standarden — og derfor er det et
stop-kriterium, ikke en anbefaling.

---

## 2026-11-30 — Sprogknapperne skal altid virke på alle fire sprog

**Regel (fast):** Sprogknapperne DA / SV / EN / NO skal altid virke på alle
sider og i alle artikler — ikke bare i navigationen, men også i titel,
manchet, kicker, byline, dato, læsetid, lister, ticker, søgning, RSS og
artiklens brødtekst.

**Hvorfor reglen findes:** Knappen kan se ud til at virke, selv når den ikke
gør det. `i18n.js` oversætter navigation og knapper, men artikelens titel og
manchet kommer fra `NORDLYS_INDHOLD` i `indhold-i18n.js`. Mangler artiklen
der, står overskriften på dansk, mens resten af siden skifter sprog. Det er
den fejl, reglen skal forhindre.

**Sådan efterleves den (tjekliste ved hver ny artikel):**

1. **Titel, manchet, kicker på alle fire sprog.** Læg artiklen i
   `assets/js/sprog-2026-11-30.js` (eller en ny fil af samme type) under
   `ARTIKLER` med `da`, `sv`, `en` og `no`. Alle fire felter `t`, `d`, `k`
   skal være udfyldt. Filen udfylder kun huller og overskriver intet.
2. **Nye ord i kickeren i `NORDLYS_KAT`**, så metatlinjen
   »Udland · Logbog · 30. nov. 2026 · 11 min læsning« oversættes led for led.
3. **Nye faste fraser i `nordlysFraser({...})`** — byline, footertekst,
   småetiketter. Én dansk nøgle → `[svensk, engelsk, norsk]`.
4. **Script-rækkefølgen skal holdes:** sprogmodulet skal indlæses **efter**
   `indhold-i18n.js` og `fraser-i18n.js` (og efter `sprog-tillaeg.js`) og
   **før** `i18n.js`. Ligger modulet efter `i18n.js`, læser knapperne ikke de
   nye opslag; ligger det før `indhold-i18n.js`, bliver dets tabeller
   overskrevet. Rækkefølgen tjekkes af `tools/check-artikel-sprog.js`.
5. **`<article lang="da">`** skal stå på artiklen. Brødtekst oversættes af
   `oversaet-krop.js` ud fra dette felt; mangler det, oversættes kroppen ikke.
6. **Cache-bump:** nye/ændrede JS-filer får ny `?v=`-streng i HTML,
   ellers serverer browseren den gamle fil.
7. **Kontrollér før upload:** skift til SV, EN og NO på siden og se, at
   titel, manchet, kicker, byline og brødtekst faktisk skifter — og at
   »Vis originalteksten« fører teksten tilbage til dansk.

**Status 30.11.2026:** `assets/js/sprog-2026-11-30.js` (titler/manchetter/
kickere) og `assets/js/kurateret-2026-11-30.js` (fuld brødtekst på SV/EN/NO)
er oprettet og indlæst på de tre artikelsider i repoet:
`logbog-30-november-2026-to-doere.html`,
`bag-pigtraaden-gaza-whistleblowere-2026.html` og
`hertil-og-ikke-laengere.html`. Alle tre er kurateret på alle fire sprog.

**Udestår:** artikler der kun findes på serveren og ikke i repoet
(fx `kronik-to-aartier-i-skyggen.html`, `amir-*`, `emne-*`-siderne). De er
ikke dækket endnu. Næste skridt er at hente dem ind, kuratere dem og køre
tjekket — indtil da må de ikke regnes som «på alle sprog».

---

## 2026-11-26 — Artikelstruktur tjekkes før deploy

Ny artikel skal have `<div class="article-head">`, `<div class="article-body">`
og `<figure class="article-hero">`. Workflowet `.github/workflows/deploy-nordlysco.yml`
stopper deployet, hvis strukturen mangler, fordi både sprogskift og
mobil-layout kræver den. `class="hero"` er ikke tilladt — det skal hedde
`article-hero`.

---

## 2026-11-26 — Rækkefølgen ved upload (uændret)

1. **REVISION** — fuld filliste af hele `/public_html/`, gemt som artifact.
2. **BACKUP** — de filer der overskrives, hentes ned først.
3. **DEPLOY** — kun ændrede filer, intet slettes.

Deploy køres kun manuelt, aldrig automatisk ved push.
