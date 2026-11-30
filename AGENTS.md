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
1. **Forsiden er sin egen minimaskine (`forside-maskine.js` + `api/forside-maskine.php` + `forside-annoncer.js`)**:
   - Artikler er simple HTML-filer i `nordlysco-deploy/articles/*.html`. Forsidemaskinen opdager dem automatisk og opdaterer begge forsidekarruseller (**1: på tværs** og **2: nedadgående**).
   - Forsidens annoncer styres separat i `nordlysco-deploy/assets/js/forside-annoncer.js` (og Google AdSense i `vaekst-config.js`) — aldrig ved manuelt pillearbejde i `index.html`.
2. **To obligatoriske korrekturlæsninger før enhver publicering**:
   - Kør altid `_korrektur.py` på alle ændrede HTML-filer (**0 fund** er et ufravigeligt krav; huset bruger `»…«` og tankestreg `–` i talintervaller).
   - Gennemlæs brødtekst, rubrik, manchet, billedtekster og kildekreditering manuelt og krydstjek alle tal mod mindst to kilder hvor muligt.
3. **Sikkerhed**: Gem aldrig adgangskoder eller FTP-hemmeligheder i git-repoet. Arbejd altid kun på den aktive session-branch, og hold repoets samlede størrelse langt under 128 MB.
