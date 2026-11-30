# AGENTS.md — Obligatoriske arbejdsregler for Nordlys & Co.

## REGEL #1 (ALLERFØRSTE PLIGT VED HVER ENESTE VÆKNING — FLERE GANGE I DØGNET)

Hver eneste gang denne AI vækkes i en ny eller genoptaget session — også flere gange inden for samme 24-timers døgn — **SKAL** AI'en straks bruge `web_search` til at afsøge verdens og Nordens **mest potente, mest omtalte og stærkeste aktuelle nyheder** lige nu, så siden løbende kan producere nye artikler, der tiltrækker læsere.

Søgningen **SKAL** hver gang dække disse **fire faste søjler**:
1. **Politik & magt (*Politics*)**: Valg, regeringskriser, lovindgreb, retsstat, økonomiske chok og magtopgør.
2. **Geografi & geopolitik (*Geographics*)**: Grænser, krige, alliancer, jordskælv, klima-/havstrømme, Arktis og strategiske territorier.
3. **Menneskelige katastrofer (*Human catastrophes*)**: Store ulykker, kollaps, brande, epidemier, humanitære tragedier og dokumenterede systemsvigt.
4. **Mirakler, overlevelse & ekstraordinære gennembrud (*All miracles*)**: Mennesker reddet levende ud mod alle odds, uforklarlige hændelser, mirakuløs overlevelse og banebrydende medicinske/videnskabelige gennembrud.

Se den fulde logbog i `LOCKBOOK.md` (og `nordlysco-deploy/LOCKBOOK.md`) samt driftsvejledningen i `SOME-SEO-ADSENSE-GUIDE.md`.

---

## Øvrige faste regler
1. **ALT SKAL OP PÅ LIVE `nordlysco.dk` MED DET SAMME — ALDRIG KUN LOKALT I PREVIEWET**:
   - Når nye artikler eller forsideændringer er færdige og har bestået to-trins korrektur (`_korrektur.py` = 0 fund), **SKAL** du i samme runde:
     1) Opdatere `meta-artikler.js`, `articles-index.js`, `edition-data.js`, `emner.js`, `kilder.js`, `assets/img/KILDER.md`, feeds (`node tools/byg-seo-feeds.js`) samt `index.html` og de berørte `emne-*.html` med nyt `?v=`-cachestempel (`node tools/opdater-rodsider.js`).
     2) Committe og pushe til den aktive session-branch og køre `gh workflow run deploy-nordlysco.yml --ref <aktiv-branch> -f confirm=JA` (medmindre brugeren udtrykkeligt har bedt om kun kladde).
     3) Afvente at både `revision_og_backup` og `deploy` bliver grønne, og verificere byte-identitet mod live `nordlysco.dk`.
2. **Forsiden er sin egen minimaskine (`forside-maskine.js` + `api/forside-maskine.php` + `forside-annoncer.js`) + statisk HTML-synk**:
   - Artikler er simple HTML-filer i `nordlysco-deploy/articles/*.html`. `api/.htaccess` tillader både `forum.php` og `forside-maskine.php`, så forsidemaskinen opdager dem automatisk og opdaterer begge forsidekarruseller (**1: på tværs** og **2: nedadgående**), mens `tools/opdater-rodsider.js` samtidig opdaterer den statiske HTML i `index.html` og `emne-*.html` samt skifter `?v=`-cachetoken på alle JS-filer.
   - Forsidens annoncer styres separat i `nordlysco-deploy/assets/js/forside-annoncer.js` (og Google AdSense i `vaekst-config.js`).
2. **To obligatoriske korrekturlæsninger før enhver publicering**:
   - Kør altid `_korrektur.py` på alle ændrede HTML-filer (**0 fund** er et ufravigeligt krav; huset bruger `»…«` og tankestreg `–` i talintervaller).
   - Gennemlæs brødtekst, rubrik, manchet, billedtekster og kildekreditering manuelt og krydstjek alle tal mod mindst to kilder hvor muligt.
3. **Mobilversionen må ALDRIG gå i stykker igen (`tools/mobil-browsertest.py` + `deploy-nordlysco.yml`)**:
   - `assets/css/styles.css` og `assets/css/broadsheet.css` ligger nu i `nordlysco-deploy/assets/css/` og beskyttes automatisk af pre-upload- og post-upload-tjekkene i `.github/workflows/deploy-nordlysco.yml`.
   - Mobilregler der aldrig må fjernes eller overtrumfes:
     1) `.masthead` på `<=760px` skal holde `[Logo + Nordlys & Co.]` og `[🔍 + ☰]` på **samme række** (`.masthead .btn-aurora` skjules på mobil; `.brand-name` nedskaleres med `!important`), og `.brand-slogan` klapper sammen ved scroll (`body.nl-scrolled`).
     2) `.front-grid` og `.article-wrap` skal bruge `minmax(0, 1fr)` (aldrig nøgen `1fr`), `html, body` skal have `overflow-x: clip`, og alle `<table>`-elementer i artikler/sider skal have `display: block; max-width: 100%; overflow-x: auto` på mobil, så `scrollWidth <= innerWidth` gælder på alle skærme ned til `320px`.
     3) `#CookiebotWidget`, `.CookiebotWidget`, `#CybotCookiebotDialog` og `#cookiebanner` skal være skjult med `display: none !important` i både CSS og `samtykke.js`.
     4) Ingen HTML-fil må mangle `<meta name="viewport">` eller indeholde Cloudflare Rocket-Loader `type="...-text/javascript"`.
   - `tools/mobil-browsertest.py` kører ægte Headless Chrome mod live `https://nordlysco.dk` ved hvert deploy på både `354×784` (Android 1080px @ 3x DPR) og `390×844` (iPhone) og fejler deployet, hvis en eneste af ovenstående regler brydes.
4. **Sikkerhed**: Gem aldrig adgangskoder eller FTP-hemmeligheder i git-repoet. Arbejd altid kun på den aktive session-branch, og hold repoets samlede størrelse langt under 128 MB.
