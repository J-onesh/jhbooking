# Nordlys & Co. — Logbog

_Kronologisk protokol over faste regler og beslutninger for nordlysco.dk. Nyeste post øverst. Spejlet fra Notion-siden »Nordlys & Co.« (42839d2f-fc04-81b3-8f7c-f0128ca295df). Notion er kilden._

## 2026-12-03 — SEO/AdSense-audit: hele servertræet adopteret i repoet, news-sitemap opdateret

**Status 3.12.2026:** Fuld audit uden ændringer udefra. fetch-site-snapshot kørt ×3 og adopteret i nordlysco-deploy/: 22 statiske/emne-filer (404, about, advertise, contact, forum, newsletter, stoet, 7×emne-\*, robots.txt, ads.txt, sitemap.xml, news-sitemap.xml, privacy.html, standards.html, bio.html, avis.html) og 20 server-only JS-filer (bl.a. samtykke.js, vaekst.js, vaekst-config.js, forside-annoncer.js og hele i18n-kæden). Repoet er nu et fuldt deploybart træ.

**Audit-resultat:** Alle 22 HTML-sider har lang, title, meta-description, canonical, OG-, Twitter-kort, præcis ét h1 og JSON-LD (NewsArticle / NewsMediaOrganization / WebPage). sitemap.xml dækker 73 URL'er inkl. de fire nye artikler. news-sitemap.xml (Google News-format) var stale — de fire 2.-dec-artikler manglede og er nu tilføjet øverst (52 URL'er). avis.html er en korrekt noindex-redirect til forsiden. robots.txt: +Disallow /LOGBOG.md. De to mormonbilleder komprimeret (449→234 KB og 607→280 KB, samme dimensioner).

**AdSense (Fast konvention):** ads.txt bekræfter pub-6886037267057484. Consent-kæden er komplet og korrekt: Cookiebot (cbid 2345dafc-4c29-430e-9f88-67b090e5da22) + samtykke.js med Google Consent Mode v2 (denied som udgangspunkt, ads_data_redaction, banner på fire sprog) + privacy.html med cookievalg. AdSense-loaderen skal IKKE mærkes data-cookieconsent="marketing" — altid-indlæsning kombineret med Consent Mode v2 er Googles anbefalede mønster for kontekstuelle annoncer. Auto Ads er slået til; de faste slots i vaekst-config.js (leaderboard, inArticle, afterArticle) står tomme og viser mærkede husannoncer, indtil 10-cifrede slot-ID'er indsættes fra AdSense-panelet. GA4-, Meta- og LinkedIn-ID'er står også tomme.

## 2026-12-02 — Rubrikker: kernen først, tallet i støtten

**Beslutning (rubrikker):** Hovedrubrikker skal bære kernen og søgeordene; tal og dokumentation ligger i manchetten eller en underrubrik. Anvendt på Horsens-artiklen, som nu hedder »Velgørenhedsmiddag indfriede hele varmestuens ønskeliste« (77 gæster og 355.000 kroner står i manchetten). Hansen-rubrikken »453 kampe og et clean sheet: …« beholdes bevidst som undtagelse, fordi rekordtallet selv er nyheden. Baggrund: en ekstern vurdering pegede på 6 linjers rubrik i mobilvisningen og manglende søgeord i første del; forslaget om at korte til udelukkende tallene blev forkastet, da rubrikken ville miste emne og kontekst. Rubrikken er opdateret i artikelsiden (title/og/twitter/JSON-LD/h1/ticker), sprogmodulet på alle fire sprog, meta-artikler.js, articles-index.js, edition-data.js, emner.js, rss.xml, sitemap.xml og forsiden.

## 2026-12-02 — To solstrålehistorier live: Hansen-rekorden øverst, Horsens-middagen på plads 4

**Status 2.12.2026:** Tre udgivelser på 2. december blev ikke logget i Notion dengang og synkroniseres her: portræt af Jacob Haugaard (kurateret på alle fire sprog), ny Udland-sektion på forsiden og mormonsagen-analysen »Da kirken blev dommer: Mormonsagen og retsstatens grænse« (kurateret; hero-billede public domain). Aftenen tilføjede to solstrålehistorier: »453 kampe og et clean sheet: Jesper Hansen slog Superliga-rekorden i Silkeborg« (Sport · Rekord, kl. 22:00) og »77 gæster og 355.000 kroner: Velgørenhedsmiddagen der indfriste hele varmestuens ønskeliste« (Lokal · Velgørenhed, kl. 17:30). Begge er kuraterede på DA/SV/EN/NO (tools/kurateret/<slug>/ med sv.html, en.html, no.html + hero-, heroalt- og note-txt'er) og bygget med tools/byg-solstraale-trin1.js og tools/byg-kurateret-2026-12-02.js (byggeren afviser strukturhul — h2/p-antal skal matche 1:1 med den danske krop).

**Beslutning (forside-layout):** Horsens-artiklen får bevidst IKKE solstraale-flag i meta-artikler.js. Bill Burr er fortsat den eneste flaggede solstråleartikel, og forside-prioritering.js roterer den til plads 2 den 2. december (lige døgn-afstand fra ankeret 30. november). Horsens' tidsstempel (17:30) placerer artiklen automatisk på plads 4, og Hansen (22:00) bliver topstory. Rækkefølgen er verificeret med node-simulering af window.NORDLYS_FORSIDE: Hansen (1), Bill Burr (2), mormonsagen (3), Horsens (4), Jacob Haugaard (5) — d. 3. december rykker Bill Burr selv videre til plads 4.

**Teknik:** Nyt sprogmodul assets/js/sprog-2026-12-02.js (ARTIKLER med t/d/k på alle fire sprog for de fire 2.-dec-artikler + nye kicker-ord Sport, Rekord, Lokal og Velgørenhed i NORDLYS_KAT) er indlæst på alle fem artikelsider og forsiden FØR i18n.js. Kurateret-modul: assets/js/kurateret-2026-12-02.js (4 slugs). Indekslag opdateret øverst, nyeste først: meta-artikler.js, articles-index.js, edition-data.js, emner.js, rss.xml og sitemap.xml. Cache-bump: v=20261202c på ændrede JS-referencer. Strukturvalidering OK (div-balance 183/183 på forside, 30/30 på artikler, JSON-LD og RSS/sitemap parser rent).

## 2026-11-30 — Sprogknapperne skal altid virke på alle fire sprog

**Regel (fast):** Sprogknapperne DA / SV / EN / NO skal altid virke på alle sider og i alle artikler — også i titel, manchet, kicker, byline, dato, læsetid, lister, ticker, søgning, RSS og artiklens brødtekst.

> ⚠️ **Hvorfor reglen findes:** Knappen kan se ud til at virke, selv når den ikke gør det. i18n.js oversætter navigation og knapper, men artikelens titel og manchet kommer fra NORDLYS_INDHOLD i indhold-i18n.js. Mangler artiklen der, står overskriften på dansk, mens resten af siden skifter sprog.

### Tjekliste ved hver ny artikel

1. Titel, manchet og kicker på alle fire sprog: læg artiklen i assets/js/sprog-2026-11-30.js under ARTIKLER med da, sv, en og no — felterne t, d og k skal alle være udfyldt.
2. Nye ord i kickeren i NORDLYS_KAT, så »Udland · Logbog · 30. nov. 2026 · 11 min læsning« oversættes led for led.
3. Nye faste fraser i nordlysFraser({...}) — byline, footertekst, småetiketter. Én dansk nøgle → [svensk, engelsk, norsk].
4. Script-rækkefølgen skal holdes: indhold-i18n.js → fraser-i18n.js → sprog-tillaeg.js → sprog-2026-11-30.js → i18n.js. Modulet skal ligge FØR i18n.js.
5. `<article lang="da">` skal stå på artiklen. Brødtekst oversættes af oversaet-krop.js ud fra dette felt.
6. Cache-bump: nye/ændrede JS-filer får ny ?v=-streng i HTML.
7. Kontrollér før upload: skift til SV, EN og NO og se, at titel, manchet, kicker, byline og brødtekst skifter — og at »Vis originalteksten« fører tilbage til dansk.

Status 30.11.2026: Modulet assets/js/sprog-2026-11-30.js er oprettet og indlæst på de tre artikelsider i repoet: logbog-30-november-2026-to-doere.html, bag-pigtraaden-gaza-whistleblowere-2026.html og hertil-og-ikke-laengere.html. Artikler der kun findes på serveren er ikke omfattet endnu.

———— OPdatering 30.11.2026 (aften): kurateret oversættelse er nu standarden — se posten nedenfor ————

## 2026-11-30 (opdateret) — Kurateret oversættelse er standarden. Ingen huller må gå live

**Regel (fast, alle artikler og sider):** Når læseren skifter sprog, skal ALT skifte — titel, manchet, kicker, byline, dato, læsetid, lister, ticker, søgning, RSS, hovedbilledets tekst og alt-tekst OG hele brødteksten. Oversættelsen skal være redaktionel (kurateret), ikke maskinelt genereret. Der må ikke være huller: en artikel med et hul i en sprogversion må ikke gå live.

> 🚫 Maskinoversættelse er ikke længere det, læseren møder. Den kan ikke garantere tal, navne, klokkeslæt eller citater og kan ikke holde en juridisk eller politisk nuance fast. På en side om krig og retsstat er det ikke en kosmetisk forskel. Derfor er kurateret tekst et stop-kriterium, ikke en anbefaling.

### Hvad et hul er — alt skal være på plads på SV, EN og NO

| Lag | Hvor | Uden det |
| --- | --- | --- |
| Titel, manchet, kicker | assets/js/sprog-<dato>.js → ARTIKLER | overskriften står på dansk |
| Brødtekst | tools/kurateret/<slug>/<sprog>.html | siden vises maskinoversat |
| Billedtekst | tools/kurateret/<slug>/hero-<sprog>.txt | billedteksten står på dansk |
| Alt-tekst | tools/kurateret/<slug>/heroalt-<sprog>.txt | skærmlæser får dansk |
| Note | tools/kurateret/<slug>/note-<sprog>.txt | læseren ved ikke, hvem der har oversat |

### Arbejdsgang ved hver ny artikel (den rotunde vi kører normalt)

1. Skriv artiklen på dansk som normalt (article-head, article-body, article-hero — ellers stopper deployet i trin 2b).
2. Læg titel, manchet og kicker på alle fire sprog i assets/js/sprog-<dato>.js.
3. Skriv en.html, sv.html, no.html + hero-\*, heroalt-\*, note-\* i tools/kurateret/<slug>/ med samme struktur som den danske krop (samme antal h2, h3, li, p).
4. Kør node tools/byg-kurateret.js → bygger assets/js/kurateret-<dato>.js. Fejler den, er der et hul.
5. Kør node tools/check-artikel-sprog.js → skal sige »ingen huller«.
6. Tilføj artiklen til forside/indeks: meta-artikler.js, articles-index.js, edition-data.js, emner.js, rss.xml, sitemap.xml (øverst, nyeste først).
7. Deploy: workflowet kører 2c-forbered (byg kurateret) og 2c (sprogtjek). Ethvert hul stopper uploaden, før noget sendes til serveren.

Status 30.11.2026: assets/js/sprog-2026-11-30.js (titler/manchetter/kickere) og assets/js/kurateret-2026-11-30.js (fuld brødtekst på SV/EN/NO) er indlæst på de tre artikelsider i repoet, og alle tre er kurateret på alle fire sprog. Udestår: artikler der kun findes på serveren (fx kronik-to-aartier-i-skyggen.html, amir-\*, emne-\*-siderne) — de er ikke dækket endnu og må ikke regnes som »på alle sprog«, før de er hentet ind og kurateret.

## 2026-11-26 — Artikelstruktur tjekkes før deploy

Ny artikel skal have article-head, article-body og article-hero. Workflowet .github/workflows/deploy-nordlysco.yml stopper deployet, hvis strukturen mangler. class="hero" er ikke tilladt.

## 2026-11-26 — Rækkefølgen ved upload (uændret)

1. REVISION — fuld filliste af hele /public_html/, gemt som artifact.
2. BACKUP — de filer der overskrives, hentes ned først.
3. DEPLOY — kun ændrede filer, intet slettes.

Deploy køres kun manuelt, aldrig automatisk ved push.
