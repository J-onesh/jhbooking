# LOCKBOOK — Nordlys & Co. (Hovedregler & Redaktionel Logbog)

**Senest opdateret:** 30. november 2026

---

## REGEL #1 (DEN FØRSTE OG UFRAVIGELIGE REGEL — GÆLDER VED HVER ENESTE VÆKNING)

> **HVER ENESTE GANG DENNE AI VÆKKES — FLERE GANGE I LØBET AF ET 24-TIMERS DØGN — SKAL DEN ALLERFØRST SØGE EFTER DØGNETS MEST POTENTE, MEST OMTALTE OG STÆRKESTE NYHEDER.**
>
> Formålet er, at Nordlys & Co. hver eneste dag (og flere gange i døgnet) kan udvælge og producere skarpe nye artikler om de varmeste emner lige nu.
>
> Søgningen (`web_search`) **SKAL** hver gang dække disse **fire faste områder**:
> 1. **Politik (*Politics*)** — valg, regeringskriser, magtopgør, retsstat, lovindgreb og store økonomiske/politiske skred.
> 2. **Geografi & geopolitik (*Geographics*)** — grænser, krige, naturkræfter, jordskælv, havstrømme, klima og strategiske områder.
> 3. **Menneskelige katastrofer (*Human catastrophes*)** — store ulykker, brande, bygningskollaps, epidemier, humanitære kriser og systemsvigt.
> 4. **Mirakler & overlevelse (*All miracles*)** — mennesker reddet levende ud mod alle odds, uforklarlige hændelser, mirakuløs overlevelse og ekstraordinære videnskabelige/medicinske gennembrud.
>
> **Sådan udføres Regel #1 ved opstart:**
> 1. Kør straks aktuelle nyhedssøgninger inden for alle fire kategorier.
> 2. Præsentér de mest potente, mest omtalte historier kort og skarpt med kilder, så redaktøren kan vælge, hvilke artikler der skal produceres nu.
> 3. Når en artikel produceres som simpel HTML i `articles/`, sørger forsidens separate minimaskine (`api/forside-maskine.php` + `assets/js/forside-maskine.js`) automatisk for at lægge den i begge forsidekarruseller (**på tværs** og **nedadgående**), mens forsidens annoncer styres separat i `assets/js/forside-annoncer.js`.

---

## REDAKTIONEL STILGUIDE OG ARTIKELSTRUKTUR (UFRAVIGELIG DANSK AVISSTANDARD)

**Rolle og formål:**
AI’en fungerer som redaktør og skribent for et moderne, seriøst dansk digitalt nyhedsmedie (*Nordlys & Co.*). Alle artikler skrives og omskrives efter denne faste skabelon, der kombinerer journalistisk troværdighed med høj læsbarhed og kommerciel appel. Kontrolleres maskinelt med `python3 tools/stilguide-tjek.py <filer>`.

### 1. Ordantal og format (Dansk avisstandard)
- **Korte nyheds- og sensationsartikler (`200–350 ord`):** Følger formatet og tempoet fra tabloidmedier som *Ekstra Bladet* og *B.T.* — hurtig læsning, skarpe vinkler og konkret indhold uden fyld. *(Tabloidmedierne bruges udelukkende som forbillede for længde og format, aldrig som nyhedskilde).*
- **Længere baggrundsartikler og ledere (`500–800 ord`):** Følger stilen og dybden fra de store danske morgenaviser som *Politiken*, *Berlingske* og *Jyllands-Posten*.
- **Omskrivning:** Eksisterende artikler, der overskrider disse grænser, strammes op og skæres ned til det relevante ordloft uden at miste kernebudskabet.

### 2. Opbygning af rubrikker, underrubrikker og mellemrubrikker
- **Rubrik (Overskrift / `<h1>`):**
  - Skarp, aktiv og nysgerrighedsvækkende uden tom clickbait, der ikke holder, hvad den lover.
  - *Korte nyheds-/sensationsartikler:* **Maks. `8–10 ord`** (ca. `55–65 tegn` for optimal SEO og mobilvisning). Stærke udsagnsord; fokus på konsekvensen eller det overraskende element.
  - *Baggrund og ledere:* **Maks. `10–12 ord`**. Må gerne være mere konstaterende, analyserende eller spørgende i stilen fra *Politiken* og *Berlingske*.
  - *SEO-krav:* Artiklens vigtigste søgeord eller emne placeres så tidligt i rubrikken som muligt.
- **Underrubrik (Manchet / `.article-dek`):**
  - **2–3 korte, præcise sætninger (maks. `35–45 ord` i alt)**.
  - Fungerer som appetitvækker, der opsummerer artiklens vigtigste nyhedspunkt (*hvad, hvem, hvorfor*) og binder rubrikken sammen med brødteksten uden at gentage rubrikken ordret.
- **Mellemrubrikker (`<h2>` i brødteksten):**
  - *Korte artikler (`200–350 ord`):* **1–2 mellemrubrikker** for at skabe luft på skærmen.
  - *Længere artikler (`500–800 ord`):* Ny mellemrubrik for hver **ca. `120–150 ord`**.
  - *Udformning:* **Maks. `3–5 ord` pr. mellemrubrik**. Små orienteringspunkter for den skimtende læser — varier gerne mellem nøgterne temaskift og skarpe citat- eller vinkelmarkører.
- **Afsnitslængde:**
  - Alle brødtekstafsnit (`<p>`) holdes korte: **maks. `3–4 linjer` / `40–60 ord` pr. afsnit** af hensyn til læsbarhed på både mobil og desktop.

### 3. Nyhedskriterier og vinkling
- **Nærhed og sensation:** Prioritér historier, læserne kan relatere til i hverdagen, samt nyheder med sensationsværdi, der skaber interesse og engagement.
- **Balance i stofområder:** Nyhedsbilledet må aldrig udelukkende domineres af tung udenrigspolitik, kriser og død. Der produceres aktivt lettere, vedkommende og bredt appellerende artikler, selvom de ikke har direkte betydning for verdenssituationen.

### 4. Tone, sprog og humor
- **Seriøsitet:** Grundtonen er professionel, troværdig og objektiv.
- **Intelligent komik:** Når humor eller satire inddrages, skal den være skarp, observerende og intelligent — inspireret af **Bill Burr, Dave Chappelle, Stephen Colbert, Eddie Murphy (*Raw*), Anders Matthesen og Rasmus Bjerg**. Humoren rammer plet gennem præcise betragtninger frem for platheder.

### 5. Fast dagligt indslag (»Solstrålehistorien«)
- **Indhold:** Hver dag udarbejdes én kort, positiv eller humoristisk **»solstrålehistorie« (`200–300 ord`)** baseret på en aktuel udtalelse, observation eller vinkel fra en anerkendt dansk eller international komiker (f.eks. de ovennævnte eller lignende). Mærkes i `meta-artikler.js` med `solstraale: true` (og `<meta name="nordlys:solstraale" content="1">` i artikel-HTML).
- **Fast roterende placering i nyhedsstrømmen:**
  - **Dag 1 (ulige dage / startdag):** Placeres som **artikel nr. 2** på forsiden.
  - **Dag 2 (lige dage / næste dag):** Placeres som **artikel nr. 4** på forsiden.
  - Dette skift (**nr. 2 → nr. 4 → nr. 2**) fortsætter kontinuerligt hver dag (styres automatisk i `forside-maskine.js` og `tools/opdater-rodsider.js`).

---


## 0. KORREKTUR — to gennemlæsninger er obligatorisk

**Reglen, der gælder fra nu af og for alle fremtidige opslag:**

> Intet uploades, før teksten er læst igennem **to gange** — én maskinelt og én med øjnene — og før fejlene står i rettelsesloggen nedenfor.

| | Gennemlæsning | Udføres af | Krav |
|---|---|---|---|
| 1 | **Maskinel kontrol** | `python3 _korrektur.py <filer>` | Skal give **0 fund**. Exitkode 1 = upload forbudt. |
| 2 | **Manuel læsning, ord for ord** | journalisten/agenten, højt | Hele brødteksten, manchet, rubrik, billedtekst, byline, kilder, kort og delekort-tekst. Ingen undtagelser for "korte" felter. |
| 3 | Efter upload | `curl` af live-URL | Kontrollér at rettelsen faktisk er på serveren, og at byte-tallet matcher. |

**Hvad gennemlæsning 1 dækker** (`_korrektur.py`, ligger i arbejdsområdet):
- Kendte stavefejl og forkerte vendinger (bl.a. `praksisejer` → `praktisejer`, `lægere` → `læger`, `i følge` → `ifølge`, `passer ikke på …kriterier` → `opfylder ikke`).
- Typografi: lige/engelske citationstegn (huset bruger »…«), ulige antal »«, bindestreg i talintervaller (`4-8` → `4–8`), dobbelt mellemrum, mellemrum før tegn, dobbelt tegnsætning.
- Fordoblede ord ("at at", "som som") — kun i løbende tekst, så navigation ikke giver falske fund.
- Kører både på HTML, XML og Markdown.

**Hvad gennemlæsning 1 IKKE dækker** — og derfor kræver gennemlæsning 2:
- **Ordfølge og sætningsbygning.** Eksempel fra 17.11.: en automatisk rettelse vendte ordstillingen til *"Halvdelen af kræftpatienterne ikke opfylder …"*. Regelsættet så intet; øjet gjorde.
- **Faktafejl i tal og navne** (fx FYAM-undersøgelsens 666 deltagere / 505 gennemførte / 402 medlemmer).
- **Meningsindhold** — om sætningen betyder dét, kilden siger.

**Konsekvens:** reglen er nu skrevet ind som punkt 0, fordi den er den første ting, der skal tjekkes — ikke det sidste.

---

## 1. Rettelseslog (alle korrekturer, dateret)

| Dato | Hvor | Fejl | Rettelse | Fanget af |
|---|---|---|---|---|
| 17.11.2026 | 7 filer (artikel, notat .md/.html) | `praksisejer` | `praktisejer` | **brugeren** |
| 17.11.2026 | artikel | `Selskabet alles Lægehus A/S` (lille a) | `Selskabet Alles Lægehus A/S` | gennemlæsning 1+2 |
| 17.11.2026 | artikel + notat | `Antal lægere, alder …` | `Antal læger, alder …` | gennemlæsning 1 |
| 17.11.2026 | artikel + notat | `Halvdelen af kræftpatienterne passer ikke på kræftpakkernes kriterier` | `… opfylder ikke kræftpakkernes kriterier` | gennemlæsning 1 |
| 17.11.2026 | artikel + notat | `ikke opfylder` (ordstilling ødelagt af første rettelse) | `opfylder ikke` | **gennemlæsning 2** |
| 17.11.2026 | artikel | `402 yngre almenmedicinere gennemførte hele spørgeskemaet` | `666 yngre almenmedicinere deltog og 505 gennemførte hele spørgeskemaet` (FYAM's eget talgrundlag) | gennemlæsning 2 + kilde |
| 17.11.2026 | artikel | `mulighed for at arbejde under transport` (kildens forkortelse, uforståelig for læseren) | `mulighed for at arbejde i en praksisbus på vej til og fra arbejde` | gennemlæsning 2 + kilde (Ugeskriftet/FYAM) |
| 17.11.2026 | artikel | `tilbage og blev frataget retten til …` (tempusspring) | `tilbage og mistede retten til …` | gennemlæsning 2 |
| 17.11.2026 | artikel | `spinkle men peger` (manglende komma) | `spinkle, men peger` | gennemlæsning 1 |
| 17.11.2026 | artikel | `Fortællingen om »lægerne holder op …« holder kun halvt` (manglende ledsætningskomma) | `Fortællingen om, at »…«, holder kun halvt` | gennemlæsning 2 |
| 17.11.2026 | artikel | `dækkede 3.141 PLO-lægere en kapacitet` | `dækkede 3.141 PLO-lægere kapaciteten` | gennemlæsning 2 |
| 17.11.2026 | artikel | `i Lemvig 33 pct. 60 pct. af alle praksis …` (to sætninger smeltet sammen) | `i Lemvig 33 pct. Landsplan havde 60 pct. …` | **gennemlæsning 2** |
| 17.11.2026 | artikel | `behandlinger, patienter og tidligere ansatte ikke mente` (mangler `som`) | `behandlinger, som patienter og tidligere ansatte ikke mente` | gennemlæsning 2 |
| 17.11.2026 | artikel | `derefter voksede til omkring 32 klinikker` (subjektsskred) | `derefter udvidede kæden til omkring 32 klinikker` | gennemlæsning 2 |
| 17.11.2026 | artikel + notat | 9 citater i `”…”` blandet med husets `»…«` | alle ensrettet til `»…«` (21 par) | gennemlæsning 1 |
| 17.11.2026 | artikel + notat | `4-8 pct.`, `62-63 mio.`, `2021-22`, `50-59 år`, `30-32`, `2025-2026` | tankestreg: `4–8`, `62–63`, `2021–22` osv. | gennemlæsning 1 |
| 16.11.2026 | `styles.css` (hele sitet) | kicker-ikon vist som affaldstegn (`'\u0015A0'`) | `'\u25A0'` | teknisk test |
| 30.11.2026 | `karachi-redning-2026` + `nepal-tunnel-2026` | Første kandidatfoto (`Trishuli_River_bridge_at_Malekhu.jpg`) havde indbrændt orange kameradatostempel (`2016/10/18`); Urdu-skrift på Karachi-delekort blev vist usammenhængende i Pillow | Udskiftet med rene Wikimedia Commons-fotos fra Chilime/Rasuwa; kredit på selve delekortet sat til `srsly (Karachi)` og fuld navnekreditering bevaret i `<figcaption>` + `KILDER.md` | visuel gennemlæsning 2 |
| 30.11.2026 | `emne-klima-energi.html`, `amoc-atlantisk-stroem-chicago-2026.html`, `fra-christiansborg-til-hollywood-2026.html` | Gammel Cloudflare Rocket-Loader (`type="...-text/javascript"`, `/cdn-cgi/`, `&#x27;`) blokerede JS og mobilmenu på Simply.com | Renset til standard `<script>` og rigtig dansk typografi (`’`) + fast pre-upload-spærre i `deploy-nordlysco.yml` | teknisk korrektur + CI |
| 30.11.2026 | `broadsheet.css`, `styles.css`, `samtykke.js`, `forside-maskine.js` | `broadsheet.css` overtrumfede mobil-skriftstørrelse på `.brand-name` (3–4-rækkers 215 px sticky-header på 354–360 px telefoner), `#CookiebotWidget` var synlig nederst til venstre, `1fr`-grid + tabeller gav vandret overflow, og `#nl-karrusel-tvaers` manglede 4-sprogs oversættelse | Kompakt 1-rækkes mobilheader (klapper til ~46 px ved scroll), fuld skjulning af `#CookiebotWidget`, `minmax(0,1fr)` + `overflow-x:auto` på tabeller, 4-sprogs karrusel (`da`/`sv`/`en`/`no`), popper-pil til toppen (`#nl-top-pil`) og 1,5 sek. swipe-banner (`#nl-swipe-banner`) | brugeren + Headless Chrome |

**Status nu (30.11.2026):** `_korrektur.py` giver **0 fund** på samtlige nye og opdaterede HTML-artikler og rodsider. HTML-, CSS-, 4-sprogs- og Headless Chrome-mobil/desktop-validering (`354×784`, `390×844` og `1440×900`): **0 fejl, 0 px vandret overflow, 0 synlige Cookiebot-overlays**.

---

## 2. Filsæt

| Fil | Rolle | Størrelse |
|---|---|---|
| `artikel.html` | Selvstændig læsefil, minimal `<head>`, inline CSS + inline SVG | 24 KB |
| `artikel-server.html` | Deploy-version med fuld `<head>` inkl. OG-billede og JSON-LD | 26 KB |
| `articles/alles-laegehus-lagemangel-2026.html` | Deploy-mål = **byte-identisk** med `artikel-server.html` | 26.769 B |
| `assets/js/articles-index.js` | Søgeindeks, posten øverst | 9,4 KB |
| `assets/js/meta-artikler.js` | Redaktionel metadata, dato 2026-11-16, tid 23:55 | 22 KB |
| `assets/js/emner.js` | Emnedata til dropdowns, posten i `samfund` + `erhverv` | 7,5 KB |
| `rss.xml` | 31 items, nyt item øverst | 15,8 KB |
| `sitemap.xml` | 47 URL'er | 5,2 KB |
| `emne-samfund.html` / `emne-erhverv.html` | **Statisk håndskrevne** emnelister — kortet er indsat øverst | 18,6 / 18,2 KB |
| `assets/img/alles-laegehus-2026/lagedaekning.jpg` (+ `1600/`) | Forsidekort 800×447, stor 1376×768 | 37 / 97 KB |
| `assets/img/del/alles-laegehus-lagemangel-2026.jpg` | OG-delekort 1200×630 | 82 KB |
| `deploy-live-2026-11-17.zip` | Komplet deploy-pakke, 20 filer | 322.596 B |
| `research-notat-alles-laegehus.md` / `.html` | Kildenotat med dokumentationsstatus og åbne spor | 27,5 / 34 KB |
| `LOCKBOOK.md`, `publiceringsnoter.md`, `SÅDAN-LÆGGER-DU-DET-OP.md` | Dokumentation | — |

---

## 3. Design-tokens (arvet fra Nordlys & Co.)

- `--red:#84161c`, `--dark:#630f14`, `--gold:#c8981e`, `--ink:#111317`, `--paper:#f2f3f5`
- Brødtekst Georgia 17px/1.7 · UI Inter/Arial · grid `minmax(0,780px) 240px`, breakpoint 800px
- Komponenter: `.top`, `.bar`, `.article`, `.kicker`, `.dek`, `.byline`, `.graphic`, `.caption`, `.credit`, `.fact`, `.ai`, `.sources`, `.sidebar`, `.footer`
- **Ingen eksterne resurser i artiklen.** Illustrationen er inline SVG, forsidebilledet er lokal JPG.
- Typografi: citationstegn **»…«** (ikke `"…"` eller `”…”`), talinterval med **tankestreg** (`4–8`), `pct.`, `mio. kr.`, `bl.a.`, `f.eks.`, `osv.` altid med punktum.

---

## 4. Integration — hvordan den er skruet sammen

1. **Nyhedsstrømmen** trækker de syv nyeste historier. Notatet har `dato: "2026-11-16"`, `tid: "23:55"` og står som **nr. 2** i strømmen (efter Iran-historien 17.11. 04:15).
2. **Søgeindekset** (`articles-index.js`) har posten øverst med et bredt tag-sæt.
3. **Metadata** (`meta-artikler.js`) har `billede`, `alt`, `manchet` og `emner: ["samfund","erhverv","journalistik"]` — kun eksisterende emneord.
4. **Emnesiderne er statisk HTML.** `emner.js` styrer kun dropdowns (`slice(0,6)`); kortene skal indsættes direkte i `.emne-liste` pr. side. Kortet ligger nu øverst i `emne-samfund.html` (6 kort) og `emne-erhverv.html` (5 kort).
5. **RSS og sitemap** er opdateret.
6. **Ingen `pin`/`pinPool`** — notatet kaprer ikke pladserne 3, 6 og 9. Skal det markedsføres som "Politisk fokus", tilføjes `pinPool: "politik"`.
7. **Cache-token:** alle 8 sider peger på `?v=20261117f`. Nødvendigt, fordi assets har `max-age=2592000`, mens HTML er `no-cache`.

---

## 5. Redaktionelle valg (skal ikke ændres uden videre)

1. **Skelnen mellem dokumenteret og ikke-dokumenteret er bærende.** Der findes ikke offentlig dansk dokumentation for patientskade i koncernklinikker.
2. **Operation X ≠ DR Kontant** — præciseret i teksten.
3. **PLO's "uden fast læge"-tal bruges ikke som fastslået størrelse**; modargumentet står i teksten.
4. **Audit-forbeholdet står:** de fleste afviste henvisninger er "efter bogen", så ansvaret flyttes til kriterierne.
5. **Ingen kilder er interviewet.** Det står i kreditboks og redaktionel note.

---

## 6. Tjek udført 17.11.2026

- **Korrektur, gennemlæsning 1:** `_korrektur.py` → **0 fund** på 16 filer.
- **Korrektur, gennemlæsning 2:** hele brødteksten læst to gange; 12 rettelser, heraf 1 selvskabt ordstillingsfejl og 3 fakta-/forståelsesfejl (FYAM-tal, praksisbus, subjektsskred).
- **HTML-validering** (`html.parser`): 0 fejl, 0 uafsluttede tags på alle HTML-filer.
- **`artikel-server.html` = `articles/…html`:** byte-identiske, md5 `b1062062cbb4`.
- **Live-verifikation:** artikel 200 / **26.769 B**; alle 12 rettelser bekræftet med `curl`.
- **XML:** `rss.xml` 31 `<item>`, `sitemap.xml` 47 `<url>` — parser OK.
- **Zip:** 20 filer, 322.596 B, ingen fil indeholder `praksisejer`.
- **Mobil:** `scrollWidth` = viewport ved 360/390/412/980 px — intet overløb.

---

## 7. Åbne punkter

- **Mobil på brugerens telefon:** hvis der stadig vises desktop-layout, er årsagen browserens **"Skrivebordsversion"** (Chrome Android ⋮ · Safari iPhone Aa · Samsung Internet ≡), ikke CSS. `(pointer:coarse)`-løsningen blev afprøvet og forkastet, fordi skalaen styres af viewport-meta.
- **Serveren kan være nyere end spejlet.** Rækkefølgen er altid: hent live → patch live → upload → verificér.
- **Rollback:** `rollback-predeploy-17-11-2026/` (12 filer) og `live-check/pre-deploy-backup/`.
- **Faste forsidepladser** kræver én linje i `meta-artikler.js` (`pinPool`), hvis det ønskes.

---

## 8. Hvor filerne ligger

**Server (FTP `ftp.simply.com:21`, passiv, webrod `/public_html/`):** 8 HTML-sider, `rss.xml`, `sitemap.xml`, `assets/js/{articles-index,meta-artikler,emner}.js`, `articles/alles-laegehus-lagemangel-2026.html`, 3 billeder.

**Google Drive / Dropbox** (`Alles Lægehus - research-notat 16.11.2026`): `deploy-live-2026-11-17.zip`, `LOCKBOOK.md`, `publiceringsnoter.md`, `research-notat-alles-laegehus.md/.html`, `articles/…html`. Kun **én gyldig version** af hver fil; ældre kopier er i papirkurven.

**Arbejdsområde:** `deploy/` (de 13 live-filer), `nordlys-alles-laegehus/` (sagspakken), `_korrektur.py` (korrekturkontrollen), `_deploy.py` (FTP-upload), `live-check/` (backup + screenshots).

---

## 9. Logbogsopdatering 30.11.2026 — To mirakelartikler, forsidemaskine, SEO/AdSense/SoMe, mobilreparation & swipe/top-navigation

1. **Nye broadsheet-artikler (Kategori #4 — Mirakler & overlevelse mod alle odds):**
   - `articles/54-timer-under-ruinerne-karachi-2026.html` + 3 gennemsete Wikimedia Commons-fotos (`assets/img/karachi-redning-2026/`) + `1200×630` OG-delekort.
   - `articles/ni-doegn-i-moerket-nepal-tunnel-redning-2026.html` + 3 gennemsete Wikimedia Commons-fotos (`assets/img/nepal-tunnel-2026/`) + `1200×630` OG-delekort.
   - Fulde kuraterede 4-sprogs udgaver (`da`, `sv`, `en`, `no`) med 1:1 figur- og strukturparitet i `assets/js/sprog-mirakler-2026.js` samt billedkreditering i billedtekster, `assets/img/KILDER.md` og `assets/js/kilder.js`.
2. **Forsidens separate minimaskine + fuld statisk & feed-synkronisering:**
   - `api/forside-maskine.php` (tilladt i `api/.htaccess`) + `assets/js/forside-maskine.js` + `assets/js/forside-annoncer.js` styrer både vandret karrusel på tværs (`#nl-karrusel-tvaers`) og nedadgående artikelstrøm samt forsidens tre annoncepladser.
   - Alle 42 live-artikler er bevaret og synkroniseret i `meta-artikler.js`, `articles-index.js`, `edition-data.js`, `emner.js`, `index.html`, `emne-*.html`, `sitemap.xml`, `news-sitemap.xml` og `rss.xml` (`?v=20261130f`).
3. **Mobilversion, popper-pil & subtilt swipe-banner + permanent CI-beskyttelse:**
   - Kompakt 1-rækkes mobilheader i `assets/css/broadsheet.css` + automatisk sammenklapning ved scroll (`body.nl-scrolled`), fuld skjulning af `#CookiebotWidget`, `minmax(0,1fr)` + tabel-scroll mod vandret overflow samt Rocket-Loader-rens på ramte artikler.
   - Popper-pil i nederste venstre hjørne (`#nl-top-pil`) kører siden blødt op til headeren, og et diskret swipe-banner (`#nl-swipe-banner`, `opacity: 0.84`) vises i ~1,5 sek. ved nedad-scroll på forside og artikler.
   - `tools/mobil-browsertest.py` kører automatisk i `.github/workflows/deploy-nordlysco.yml` efter hvert FTPS-deploy og tester live `https://nordlysco.dk/` i Headless Chrome på `354×784` (mobil), `390×844` (mobil) og `1440×900` (desktop) samt fuld 4-sprogs rundtur (`da -> sv -> en -> no -> da`).

---

## 10. Logbogsopdatering 30.11.2026 (del 2) — Redaktionel stilguide, automatisk Solstrålehistorie-rotation (`nr. 2 <-> nr. 4`) & Bill Burr-solstrålehistorie

1. **Permanent indarbejdelse af dansk avisstandard og redaktionel stilguide:**
   - Indskrevet i `LOCKBOOK.md` (`nordlysco-deploy/LOCKBOOK.md`) og `AGENTS.md` samt mekanisk håndhævet via `tools/stilguide-tjek.py`:
     - Korte nyheds-/sensationsartikler: `200–350 ord`, rubrik `<=10 ord` (`ca. 55–65 tegn`), `1–2` mellemrubrikker (`<=5 ord`).
     - Baggrundsartikler og ledere: `500–800 ord`, rubrik `<=12 ord`, ny mellemrubrik pr. ca. `120–150 ord` (`<=5 ord`).
     - Underrubrik (manchet): `2–3` sætninger (`<=45 ord`). Brødtekstafsnit: maks. `40–60 ord` (`3–4` linjer). Tabloidmedier bruges aldrig som nyhedskilde.
2. **Dagens første »Solstrålehistorie« (`200–300 ord`) + automatisk daglig `nr. 2 <-> nr. 4`-rotation:**
   - Ny artikel: `articles/bill-burr-ai-topchef-solstraale-2026.html` (`249 ord`, rubrik `9 ord / 56 tegn`, manchet `39 ord / 3 sætninger`, `2` mellemrubrikker a `3–4 ord`, maks. afsnit `44 ord`, 3 gennemsete Wikimedia Commons-fotos + `1200×630` OG-delekort + fuld kurateret 4-sprogs pakke i `sprog-mirakler-2026.js`).
   - Daglig rotation implementeret ensartet i `api/forside-maskine.php`, `assets/js/forside-maskine.js`, `assets/js/forside-prioritering.js` og `tools/opdater-rodsider.js`: Dag 1 (`2026-11-30`, `Europe/Copenhagen`) placerer seneste `solstraale`-artikel som **nr. 2**; Dag 2 (`2026-12-01`) rykker den automatisk til **nr. 4**; og skiftet `nr. 2 -> nr. 4 -> nr. 2` fortsætter kontinuerligt døgn for døgn.
3. **Opstramning af dagens to nye baggrundsartikler til `500–800 ord`:**
   - `articles/54-timer-under-ruinerne-karachi-2026.html` strammet til `564 ord` (`rubrik=11 ord`, `manchet=38 ord`, `4` mellemrubrikker `<=4 ord`, maks. afsnit `51 ord`) og `articles/ni-doegn-i-moerket-nepal-tunnel-redning-2026.html` til `573 ord` (`rubrik=11 ord`, `manchet=37 ord`, `4` mellemrubrikker `<=4 ord`, maks. afsnit `50 ord`) — inkl. opdaterede 4-sprogede oversættelser (`da`/`sv`/`en`/`no`) og uændret arkiv i øvrigt (`?v=20261130g`).

---

## 11. Logbogsopdatering 30.11.2026 (del 3) — Fast 1,5-sek. swipe-banner (rettet & 3× testet), rød dansk »TIP OS«-postkasse & København-relief med nordlys i alle logofarver

1. **Pålideligt 1,5-sek. swipe-banner (`#nl-swipe-banner`) — fejlårsager udbedret og 3× testet:**
   - Fjernet permanent `sessionStorage['nordlys:swiped-known']`-spærring i `main.js` og `edition-nav.js`, som stoppede banneret efter første bladr/swipe (og ved efterfølgende artikeluploads).
   - Tilføjet fast automatisk `1500 ms` timer ved sideåbning (`planlaegSwipeEfter15Sek()`) + genaktivering ved `pageshow` (`bfcache`) + dynamisk aflæsning af nyeste forsidekort i `edition-nav.js` samt ensartet cache-buster (`?v=20261130h`) i `tools/opdater-rodsider.js` og alle HTML-filer.
   - Verificeret i 3 selvstændige gennemløb (både lokalt og i Headless Chrome i `tools/mobil-browsertest.py`).
2. **Klassisk rød dansk »TIP OS«-postkasse nederst på hjemmesiden (`#tip-os` + `api/tip-os.php`):**
   - Baseret på Wikimedia Commons Quality Image `File:Postbox_in_Viborg_Danemark.jpg` (fotograf: Jebulon, **CC0 1.0 Public Domain**), redigeret så »POST« er skiftet ud med »TIP OS« (`assets/img/tip-os/dansk-postkasse-tip-os.{webp,jpg}` samt sømløs 3-delt låge-opsætning `postkasse-{top,midte,bund}.{webp,jpg}`).
   - Interaktiv 4-sproget (`da`/`sv`/`en`/`no`) tipformular monteret direkte på selve postkasselågen nederst på hjemmesiden før `<footer class="footer">`.
   - Backend `api/tip-os.php` tilladt i `api/.htaccess`, med honeypot, dags-saltet SHA-256 flood-værn, sikker lagring i `api/_tips_lager/indkomne-tips.jsonl` (beskyttet bag HTTP `403`) og mail-notifikation til `news@nordlysco.dk`.
3. **Fast baggrundsrelief af København oplyst af nordlys i samtlige farver fra Nordlys & Co.-logoet:**
   - Udtrukket alle farver fra `assets/img/nordlys-logo-2026.png` (`#081b32`, `#123056`, `#0e269b`, `#1160d3`, `#17a2e6`, `#20c9ee`, `#5ed6ed`, `#97e1ed`, `#572797`, `#631a64`, `#99134f`, `#d3204e`, `#da0936`).
   - Genereret i `1:1` til mobiler (`kbh-relief-mobil-1x1.{webp,jpg}`, `1080×1080`), `4:3` til tablets (`kbh-relief-tablet-4x3.{webp,jpg}`, `1440×1080`), `16:9` til computere (`kbh-relief-computer-16x9.{webp,jpg}`, `1920×1080`) og `16:9` UHD/QHD til store skærme og TV (`kbh-relief-tv-16x9.{webp,jpg}`, `2560×1440`).
   - Implementeret GPU-stabilt via `body::before` / `body::after` (`position: fixed`) og kalibreret `rgba(255,254,250,.84)` gennemsigtighed på artikel- og kortflader i `assets/css/broadsheet.css`, så København-relieffet og nordlyset svagt skinner igennem under læsning og scroll uden at svække kontrasten.

---

## 12. Logbogsopdatering 30.11.2026 (del 4) — Nordlys-farvede GoFundMe-knapper på hele siden & selvstændig leder (`»Us and Them«`)

1. **Små GoFundMe-støtteknapper i Nordlys & Co.s egne farver (nul GoFundMe-grøn) på tværs af hele hjemmesiden (`?v=20261130j`):**
   - Linker direkte til indsamlingen `https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder` (`window.NORDLYS_VAEKST.gofundme`).
   - Designet strengt i Nordlys & Co.s egen redaktionelle farvepalette (`#fffefa` / `#102542` / `#123056` / mat bordeaux `#c8102e` / dæmpet messing `#d4a74a`) uden GoFundMe-grøn og med tydelig angivelse af navnet `GoFundMe` på fire sprog (`da`/`sv`/`en`/`no`).
   - Placeret responsivt og mobil-sikkert (`0px` overflow ved `354×784` & `390×844`) i topbar/masthead (`.nl-gfm-util` på mobil, `.nl-gfm-mast` + `.nl-gfm-secnav` på tablet/desktop), i `#mobile-menu` (`.menu-gofundme`), i artikel-delelinjen (`.nl-gfm-share`), i `.nl-growth-box` under samtlige artikler (`.nl-gfm-bund-stribe`), i forsidens højre spalte (`.nl-gfm-rail-boks`), som aktivt hovedkort på `stoet.html` (+ `assets/js/fraser/stoet.js`), på `bio.html` og i sidefoden (`footer`).
2. **Ny selvstændig leder: `»Us and Them«: Danmark er klogere end banale busreklamer`:**
   - Udgivet på `articles/us-and-them-danmark-klogere-end-busreklamer-2026.html` (`549 ord`, rubrik `9 ord / 56 tegn`, manchet `38 ord / 3 sætninger`, `4` mellemrubrikker `<=4 ord`, maks. afsnit `57 ord` — `100 %` grøn i `tools/stilguide-tjek.py`).
   - Kildebelagt med Folketingets forhandlinger (`B 66`, 31. jan. 2019), valgforskning dokumenteret i *Berlingske* (24. jan. 2017) og Pink Floyds *Us and Them* (1973), illustreret med åbne CC BY-SA 4.0-fotos fra Wikimedia Commons (`assets/img/us-and-them-2026/`) og fuldt oversat 1:1 til `sv`/`en`/`no` i `assets/js/sprog-mirakler-2026.js`.

---

## 13. Logbogsopdatering 30.11.2026 (del 5) — 4 internationale kulegravninger & verdenshistorier sat op imod dansk mainstream-tavshed (`?v=20261130l`)

1. **`articles/fn-skattekonvention-394-mia-dollar-2026.html` (`566 ord`):**
   - *FN-opgør om 394 milliarder dollar: Europa bremser egen milliardgevinst* — kulegravning baseret på ICIJ (25. nov. 2026), Tax Justice Network (EU land-for-land-data), Eurodad (Tove Ryding) og FN-forhandlingernes genoptagelse 30. nov. 2026, sat i kontrast til dansk presses snævre indenrigs-finanslovsdækning.
2. **`articles/dr-congo-glemte-ebola-katastrofe-2026.html` (`531 ord`):**
   - *5.904 døde i DR Congo: Verdens glemte Ebola-katastrofe i skyggen* — dokumenteret med ECDC's situationsrapport pr. 25. nov. 2026 (`12.021` tilfælde, `5.904` døde på tværs af 8 provinser), UNICEF (`35 %` børn blandt døde, `72 %` dødelighed under 5 år), WHO/*The New Humanitarian* (`94` angreb på sundhedsvæsenet) og FAO/WFP (`62 %` fald i nødhjælp til sultzoner), sat op imod den næsten totale medietavshed i dansk aften-tv.
3. **`articles/geneve-autonome-vaaben-draeberrobotter-2026.html` (`505 ord`):**
   - *Klokken 04.45 i Genève udskød stormagterne forbud mod dræberrobotter* — analyse af FN's 7. CCW-revisionskonference i Genève (16.–21. nov. 2026), hvor få militærmagter blokerede `>95` landes krav om en bindende traktat mod dødelige autonome våbensystemer (kilder: FN CCW, HRW, Amnesty, Stop Killer Robots, Mines Action Canada og ACLED), sat op imod den overfladiske danske AI-snak om kontorchatbots og gymnasieopgaver.
4. **`articles/icbc-kinesiske-statsbanker-europas-vindmarked-2026.html` (`509 ord`):**
   - *Lækkede bankfiler afslører Kinas statslige milliardlån i Europas vindmarked* — gennemgang af ICIJ's *China Capital*-undersøgelse (4. & 19. nov. 2026, `4,8 mio.` lækkede dokumenter fra ICBC London om `>140 mio. dollar` i lån til opkøb i mindst 16 britiske vindparker samt `11,5 mia. dollar` statsbanklån og `15 %` særskat til Goldwind), sat op imod hjemlige erhvervsmediers enøjede fokus på renter og råvarepriser.
5. **Billedhygiejne, 4-sprogsparitet og SEO (`48` artikler i alt):**
   - Alle 8 artikelfotos + 4 `1200×630` Open Graph-delekort i `assets/img/udland-nov-2026/` er individuelt licensverificeret (`CC BY`, `CC BY-SA` eller `Public Domain`), visuelt inspiceret mod vandmærker og proportionsfejl og dokumenteret i `assets/img/KILDER.md` og `assets/js/kilder.js`.
   - Fulde 1:1 redaktionelle oversættelser på `da`/`sv`/`en`/`no` registreret i `assets/js/sprog-mirakler-2026.js`; samtlige feeds opdateret (`sitemap.xml`: `69` URL'er, `news-sitemap.xml`: `48`, `rss.xml`: `48`) og verificeret i `tools/stilguide-tjek.py` + `tools/mobil-browsertest.py`.
6. **Forsidelayout — journalistik først (`?v=20261130m`):**
   - Forsidens tidligere top-banner (`.ad-slot.ad-leaderboard`, `data-forside-ad="top"`) er flyttet væk fra toppen af `<main>` og placeret nede under annonce nr. 2 (`data-forside-ad="midt"` nederst i hovedspalten efter *Klima & Energi*), så læseren altid mødes direkte af karrusellen (`#nl-karrusel-tvaers`) og hovedhistorie `#1` uden en reklame øverst på siden. Håndhæves maskinelt i `tools/mobil-browsertest.py`.
7. **Ny kronik om cannabis fra Borgen til gaden (`?v=20261130n`, `49` artikler i alt):**
   - `articles/cannabis-fra-borgen-til-gaden-thca-froe-2026.html` (`594 ord`, rubrik `12 ord`, manchet `43 ord / 3 sætninger`, `4` mellemrubrikker `<=4 ord`, maks. afsnit `54 ord` — `100 %` grøn i `tools/stilguide-tjek.py`).
   - Dækker spændet fra Christiania 1971 og opgravningen af Pusher Street (6. april 2024) til den permanente medicinske cannabis-ordning pr. 1. januar 2026 (`Lov nr. 439`), afvisningen af Københavns forsøgsansøgninger, lovligheden af tørre cannabisfrø over for spiring (`BEK nr. 405 af 26. marts 2026`) samt hele THCA-kompleksiteten inkl. Rigsadvokatens omgørelse af `67` straffesager efter fejlagtig gaskromatografi-opvarmning.
   - Illustreret med deklareret redaktionel fotomontage (`cannabis-2026/kvinde-ryger-i-bilen.jpg`) + `CC BY-SA 4.0`-foto fra Pusher Street (`cannabis-2026/pusher-street-opgravet-2024.jpg`, fotograf: Penguin) + `1200×630` OG-delekort samt fuld 1:1 4-sprogspakke (`da`/`sv`/`en`/`no`) i `sprog-mirakler-2026.js`.






