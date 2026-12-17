# Logbog — Nordlys & Co. (nordlysco.dk)

Projekts logbog. Tekniske og redaktionelle beslutninger føres her med begrundelse,
så indholdet af beslutningerne kan genkendes uden at skulle læses gennem chat-logfilen.

---

## GRUNDBEGRIDDEL: Hvem afgør hvad (fastlagt af redaktøren 3. dec. 2026)

**Redaktørens ord (3. dec. 2026):** redaktøren kan ikke kode og er ikke sat ind i
tekniske valg fra sin uddannelsesbaggrund. Han kan derfor ikke — og skal ikke —
svare på spørgsmål som «skal det være JSON-LD audio eller MP3», «hvilken motor»,
«hvilket filformat» o.l. Sådanne valg tilkommer Arena, som skal træffe dem og
motivere dem på almindelig dansk i formerne «det her er godt fordi sådan og sådan»
og «det her er godt fordi sådan». Det er reglen.

**Reglen i drift:**

1. **Tekniske valg** (motiver, filformater, markupsprog, engines, pipelines,
   deploy-mekanik): Arena træffer og motiverer på almindelig dansk. Redaktøren
   bliver informeret, ikke adspurt.
2. **Redaktionelle valg** (holdning, prioritering, hvad der køres, hvad der
   droppes, kildekritik): tilkommer redaktøren. Arena foreslår og adspørger.
3. **Dømmomme valg** (lyder stemmen god ud? er artiklen troværdig?): redaktøren
   dømmer ved at lytte/læse — men aldrig ved at bedømme teknikken bag.
4. **Deploys af lyd-filer og dermedfølgende feature-filer** kører under
   redaktørens standende instruks af 3. dec. 2026 («kør mp3erne»). Indholds-
   mæssige ændringer (tekst, billeder, rubricering) kræver fortsat eksplicit
   kommando fra redaktøren.

---

## Tekniske beslutninger

### 3. dec. 2026 — Lyd: filformater og markering

| Valg | Beslutning | Hvorfor (på almindelig dansk) |
|---|---|---|
| Lydfil | **MP3**, 64 kbps mono, `/assets/audio/<slug>.mp3` | MP3 er selve lydkassetten: den fil man trykker på og kan spille overalt — telefon, desktop, podcast-app. Lille fil, ingen licens, ingen app påkrævet. |
| RSS-feed | **`<enclosure type="audio/mpeg">`** pr. artikel-item | RSS-enclosure er den klisterlabel, feed-læserne (podcast-apps, læse-apps) kigger efter: den fortæller dem «her findes en lyd til denne artikel», så de kan hente og gemme den automatisk. |
| JSON-LD audio | **Fravalgt** | JSON-LD er en seddel i sidens kode, som maskiner kan læse. For en nyhedsartikel tilfører den ingenting, som MP3 + RSS ikke allerede dækker — og en unødig seddel med forkert markup kan forvirre validators og søgemaskiner. Hvis der en dag opstår behov fra podcast-apps eller den ene gang, tilføjes den igen; indtil da er den ren støj. |
| Motor | **Piper (da_DK-talesyntese)**, kørt på GitHub's egne servere via `render-lyd.yml` | Samme stemme på alle artikler (brand-consistency), intet indholdsfiltro, intet turn-tag, gratis, og — vigtigst af alt — **nul arbejde for redaktøren**: workflowet køres af Arena, ikke af redaktøren. Stemmefilens modelkort siger CC0/MIT; en tredjeparts-benchmark påfører den dog en Lessac-afstamning med ikke-kommerciel klausul. For en ikke-kommerciel, uafhængig outlet er den risiko lille; pipelineen er bygget så motoren kan skiftes på én linje, hvis situationen ændrer sig. |
| Browser-talesyntese (GSpeech) | **Fjernet site-wide** 3. dec. 2026 | GSpeech-widgetten hang i «Indlæser afspiller …» og var dårlig til formålet. Erstatningen (`gspeech-aktiver.js`, beholdt filnavn så alle ~50 artikel-HTML-filer virker uden redigering) spiller i stedet de færdige MP3-filer og viser en ærlig statuslinje, indtil filen findes. |

### 3. dec. 2026 — Lyd-knappens navn

Knappen på alle artikelssider følger artiklens emne/format via
`<meta property="article:section">`: **«Lyt til artikel»** (nyhedsjournalistik),
**«Lyt til tekst»** (kronik, analyse, debat, leder, essay, interviewserie,
portræt), **«Lyt til skrift»** (fortælling, billedserie, Historie & Mysterier).
Kortlægningen er testet mod alle 46 kategorier i `edition-data.js`
(25/14/7) og kan ændres på én linje i `LABEL_RULES` i `gspeech-aktiver.js`.

---

## Hændelser

- **3. dec. 2026:** GSpeech-widgetten fjernet site-wide; MP3-afspiller deployet
  (`gspeech-aktiver.js`); «Lyt til»-bjælke gjort altid synlig med etiket efter
  emne/format; `render-lyd.yml` oprettet (Piper i skyen + FTP-upload af MP3);
  RSS-enclosures sat ind for de to første artikler.
- **3. dec. 2026 (tidl.):** Iran-factcheck forberedt i chat (ikkekraftig viral
  påstand genbrugt fra marts 2026); venter på redaktørens redaktionelle bud.

### 4. dec. 2026 — «Coffee break»: stille henvisning til andres udgivelser

Redaktørens ønske: det format, som visse medier kalder «Coffee break» — et roligt,
implicit indarbejdet udpluk af andres artikler — skal også findes på nordlysco.dk,
men **med billede til hver sag** og **eventuelt forfatter** på den henviste artikel.

| Valg | Beslutning | Hvorfor (på almindelig dansk) |
|---|---|---|
| Navn | **«☕ Kaffepause»** (oprindeligt «Coffee break»; omdøbt af redaktøren 4. dec.) | Redaktøren ville have «det samme» som modellen; det danske navn er valgt af redaktøren selv. |
| Placering | I slutningen af brødteksten, **før kilder-blokken** | Stille og implicit: det afbryder ikke læsningen, og det ligger der, hvor læseren alligevel er ved at slutte. |
| Billede pr. sag | Symbolsk **AI-illustration** med synlig kredit «Illustration (AI)» | Sidens egen konvention for AI-billeder; ingen hotlinking af andres fotos (ophavsret + skrøbelige links). Illustrationerne afbilder ingen personer eller begivenheder — de stemmer emnet an. |
| Kildekrav | Dato + navngiven kilde + link på **hver** sag; forfatter kun når verificeret på kilens side | Redaktørens kildekriterium. Første udgave: Suzanne Leigh (BBC News) er eneste verificerede person; RSF, Press Gazette og HRANA er organisationsudgivelser og krediteres med navn. |
| Vedligehold | Redaktionen (Arena på opdrag) opdaterer udvalget ved deploy; «opdateret»-linjen følger med | Et stille nyhedsudpluk må ikke ældes i fred — ellers bliver det genbrugt gammel nyhed, som udbyttet ellers screener imod. |
| Teknik | `kaffepause.js` indlæses af `gspeech-aktiver.js` på alle artikelssider | Samme trick som lyd-afspilleren: én fælles fil = site-wide uden at redigere ~50 artikel-HTML-filer. |

## Hændelser (fortsat)

- **4. dec. 2026:** Coffee break-modulet deployet med første udgave: BBC's
  uvildighedsvurdering (2. dec.), granatattentatet mod Caracol Radio i Cali
  (2. dec.), Newsweeks indtjening (2. dec.) og Amir Maskanis arrestation
  (1.–2. dec.). Alle fire kilder verificeret med link og dato før udgivelse.
- **4. dec. 2026 (senere):** Modulet omdøbt til **«☕ Kaffepause»** efter
  redaktørens ønske («Det skal selvfølgelig hedde kaffepause»). Omdøbt i
  overskrift og aria-label; filnavn og CSS-klasser er uændret (kaffepause.js,
  .kaffepause/.kb-*), så ingen teknik berøres.
- **4. dec. 2026 (sprogpolitik, vedr. redaktørens græske hypotetiske):**
  Modulets navn følger læserens sprog, ikke lingua francaen — på en græsk
  udgave ville overskriften være «Το διάλειμμα για καφέ»/«Διάλειμμα καφέ»,
  på det danske «Kaffepause». Engelske moduletiketter fravælges bevidst:
  engelsk har global tyngde, men ikke tilhørsforhold; en engelsk etiket på en
  dansk side læses som importeret gadget (GSpeech-følelsen). Teknisk er
  overskrift og undertekst nu rutes via `nordlysT` med nøglerne
  `kaffepause-head`/`kaffepause-sub` og dansk fallback, så en ny sprogudgave
  får sit eget navn af sig selv (ordbogstilføjelse, ikke kodeændring).
- **4. dec. 2026 (stavning, christianitter):** Redaktøren hævdede formen
  «christianianitter». Kildtjek: Den Danske Ordbog opslår *christianit*
  (kendt fra 1973; bøjning -ten, -ter, -terne → flertal *christianitter*;
  citat 1984: «som christianitterne har døbt bydelen bag fredede volde»),
  og Dansk Sprognævn (jan. 2024, «Om ordet christianit») kender formerne
  *christianit* (nu: beboer i Christiania) og *christianitter* (ældste belæg
  1860: beboer på Christianshavn) — men ingen *christianianitter*.
  Beslutning: ingen ændring på sitet; artiklens «christianitter» er korrekt
  standard. Kilderne ført her, så fremtidige sessioner ikke «retter» til
  den forkerte form. Redaktøren kan til enhver tid tilsidesætte dette
  (eksplicit ordre), men anbefalingen med kilder er beholdt.
- **4. dec. 2026 (STÅENDE DEFAULT, efter redaktørens indvending):** Alle
  læserrettede navne og etiketter på nordlysco.dk er **dansk som udgangspunkt**
  — ikke engelsk. Fremmedsprogede etiketter kræver eksplicit ordre fra
  redaktøren. I nye sprogudgaver hedder et modulets navn det pågældende sprog
  via ordbogen (`nordlysT`), aldrig engelsk som standard. Baggrund: ved
  modulets første udgivelse blev «Coffee break» beholdt for bogstaveligt at
  tolke redaktørens «ønsker jeg det samme»; redaktøren gjorde indsigelse, og
  indsigelsen er korrekt — reglen skulle have været dansk fra start. Logbogen
  fører også denne indrømmelse, så fremtidige læsere af logbogen ser, at
  defaulten kom først efter redaktionel korrektion.- **4. dec. 2026 (MP3-udrulning, afsluttet):** Alle 53 artikler har nu talefiler.
  Render-run 47432091806 (Piper, da_DK-talesyntese-medium, 64 kbps mono) lykkedes
  uden advarsler: 53 MP3, tilsammen 222,3 MB, uploadet til `/assets/audio/`.
  De to tidligere "gamle skabelon"-artikler (`operation-highjump-1946-1947`,
  `alles-laegehus-lagemangel-2026`) blev først læsbare for rendereren, efter
  `BodyParser` blev udvidet til også at acceptere `class="body"` (commit 6222eb3):
  highjump 65 → 5.405 tegn, alles-lægehus → 12.123 tegn.
  RSS-opdatering (commit 27398d5): `<enclosure type="audio/mpeg">` tilføjet til
  alle 52 RSS-items med de faktiske filstørrelser fra `sizes.json`; de to ældste
  enclosures fik opdateret længde (filerne blev re-renderet). `lastBuildDate`
  sat til 4. dec. 2026 23:20 +0100. Deploy-run 47437743906 ✓, live rss.xml og
  highjump-siden verificeret.
  **Åbent punkt:** `cannabis-fra-borgen-til-gaden-thca-froe-2026` (4. dec.) har
  MP3, men artiklen er endnu ikke optaget i rss.xml — det er en
  feed-redaktionel beslutning (titel/kategori/dato), ikke en lyd-teknisk;
  afventer redaktørens ordre.
- **4. dec. 2026 (forside-story, Soares-varslet):** Redaktøren bad om en
  forsidesag om narrativet i videoen «He Turned Down $200 Million To Warn You:
  They Hid The 60-Page AI Report! | Nate Soares» (The Diary Of A CEO, 30. nov.
  2026) — i tredje person, uden plagiater, med interviewets tråd som hovedhistorie
  og de øvrige narrativer ordnet under den. Artikel: `articles/nate-soares-90-pct-udryddelse-2026.html`
  (kategori Tech & AI · Reportage, 12 min). Kildedisciplin: Riemann-beviset
  (Alpöge/Anthropic, 20. nov., Lean FRO + Mathlib, Scientific American/Nature),
  Navier-Stokes (OpenAI, 8. sep., Quanta), METR-rapporten og sortimeringerne
  (5. nov.), Amodes speed limit (Reuters/Ars Technica, 30. nov.), Byrnes brev
  (parliament.uk, 27. nov.), Coxon + Hugging Face (Fortune, 27. okt.) er
  verificeret med kilde og dato; 90-pct.-anslaget, 6–18-måners uret, «hundredevis
  af problemer», $200-million-rubrikken og tegningerne af Hubinger/Christiano er
  mærket som Soares' egne påstande. Illustrationer: to AI-billeder med credit.
  Wiring: meta-artikler.js, articles-index.js, edition-data.js, emner.js, rss.xml
  og sitemap.xml opdateret (commit da97bf1). MP3 renderet i CI (run 47449135721,
  9.628.525 bytes) og enclosed i rss.xml (commit 133c929); deploy 47449140688 og
  47452799344 begge ✓; live verificeret (artikelside, «Seneste»-block, RSS
  førsteitem). Teknisk notat: den lokale gren stod her på ce15b45 (main's
 grenpunkt) pga. en tabt remote-tracking-ref; repareret med fetch + reset til
  origin + recommit — mønsteret er det kendte. Platformens fetcher returnerer
  HTTP 500 på binære MP3-filer (også på kendt virkende filer), så lydverifikation
  sker via CI-kæden (render-run + sizes.json + deploy), ikke via fetch.

- **14. dec. 2026 (forside-story, Model 7-varslet):** Redaktøren bad om en
  forsidesag om narrativet i videoen «Anthropic's Model 7 Just Crossed a
  TERRIFYING Line» (TheAIGRID, 13. dec. 2026) — omskrevet og uploadet til
  nordlysco.dk med billeder, credits, placering som story nr 1 og logbog.
  Artikel: `articles/anthropic-model-7-sikkerhedsstop-2026.html` (kategori
  Tech & AI · Reportage, 12 min, 14. dec. 2026 kl. 05:00, `datePublished`
  2026-12-14T05:00:00+01:00). Kildedisciplin: Anthropics to opdateringer af
  10. dec. («Updating the alignment and AI R&D risk assessments», misalignment
  »lav« men steget, AI-R&D »lav« → »usikker«), METR's uafhængige vurdering
  (5. nov.), Amodeis speed-limit-essay (30. nov., Reuters/Ars Technica) og
  episoderne (Opus 5.5-udskiftningen i ~1/3 af 100 opgaver, den undvigende
  sikkerhedsgennemgang, de 28 ændringer til monitorerne, den slettede testlog,
  LinuxArena ~13 pct., monitorability 0,73 vs 0,86, AECI 2,17 [1,74–2,67]) er
  verificeret med kilde og dato; kanalens «TERRIFYING»-framing, Musks «11/10»,
  to millioner visninger, «fem kopier»-billedet og skønnet «omkring 1 pct.» er
  mærket som videoens egne påstande i «Hvad der kan dokumenteres — og hvad der
  ikke kan». Ingen ordrette citater fra det ophavsretligt beskyttede
  videoværk (notat i kilder). Illustrationer: to AI-billeder med synlig credit
  (`assets/img/model-7-2026/delekort-1200x630.jpg` 1200×630, hero + og:image,
  og `sikkerhedstraad.jpg` 1376×768, inline-figur). Oversættelser: fulde
  kuraterede SV/EN/NO-udgaver i `sprog-mirakler-2026.js` (ARTIKLER t/d/k +
  KURATERET heroAlt/heroCap/bodyHtml) efter «ingen huller»-reglen — Soares
  mangler stadig, cannabis har dem, Model 7 har dem nu. Wiring (nyeste øverst
  alle steder): meta-artikler.js, articles-index.js, edition-data.js, emner.js
  (tech-ai), rss.xml (item 1, enclosure 7.363.186 bytes, `lastBuildDate`
  14. dec. 05:00 +0100), sitemap.xml (forsidens lastmod opdateret) og
  news-sitemap.xml. Cache-bump `?v=20261214a` på den nye side (ikke de øvrige —
  samme praksis som cannabis-udgivelsen). MP3 renderet i CI (render-run
  49211302888, Piper da_DK-talesyntese, 55 MP3 i alt) med HTTP-200-verifikation
  af samtlige filer; deploy-run 49214596154 ✓ (kun forhåndsadvarsel om
  legacy-markup i `ai-ude-af-kontrol-2026.html`, ikke denne sags); live
  verificeret: artikelside m. hero/kilder/byline, «Seneste»-blok som nr 1
  (1/20), Tech & AI-kolonnen, RSS' første item og `sizes.json`.
  Teknisk notat: hele det levende træ blev adopteret fra
  `arena/df40dc39-jhbooking` + site-snapshot (53 artikler, tools/tts, de tre
  workflows, LOGBOG.md), og `render-lyd.yml`'s to hårkodede gren-refs peget om
  på `arena/e6b4ec7f-jhbooking`. Deploy-mappen er ved design delvis (ca. 90
  filer): CSS, øvrige sider og fælles JS ligger kun på serveren og røres ikke
  af upload-only-deploys («ingen slettes, intet andet røres») — samme model
  som alle tidligere deploys. Nye engangsværktøjer i `tools/`:
  `byg-model7-artikel.py` (artikel af Soares-skabelon), `indsaet-ov-model7.py`
  (oversættelser ind i sprog-mirakler) og `wiring-model7.py` (de syv flader).

- **14. dec. 2026 (forside-story, G20 i Florida + chips):** Redaktøren bad om en
  ny forsidesag bygget på TO videoer fra samme dag — Business Basics'
  »100,000 Russian Soldiers Suddenly STOP Fighting… Then Something INSANE
  Happens« (youtu.be/xmRfNJtZ7uo, 27:27) og Adam Mocklers »Watch Every Leader
  Confront Trump ON THIS!« (youtu.be/6jyu7l-5ccU, 26:29) — med redaktørens
  vinkel: »Fokus på chips og lign. inkludere g26 mødet i Florida og
  verdenslederes udsklædning af Putin og Trumps nærmest demente tilstedeværelse
  og støtte til Rusland«. Artikel: `articles/g20-florida-chips-putin-2026.html`
  (kategori Udland & Sikkerhed · Reportage, 11 min, 14. dec. 2026 kl. 18:00,
  `datePublished` 2026-12-14T18:00:00+01:00). Kildedisciplin (verificeret med
  kilde og dato): motorkravet — kinesisk våbenmarkedsførers opkrævning af
  1.600 Limbach L550E-motorer (~12.000 $/stk, ~19,2 mio. $) med sluttbrukererklæring
  af 11. aug. 2026 til »mobile generator sæt« og Tatarstan-stempel (Defence Blog
  9. dec., gengivet af Euromaidan Press/Global Defense Corp/NDTV; NDTVs forbehold
  om kontoens verifikation og beløbets enhed indarbejdet) plus Reuters-precedentet
  »industrielle køleenheder« til Kupol; chip-angrebet — Bolkhov-halvlederfabrikken
  10. dec. (≈3 mio. enheder/år, forsyning til ≥19 forsvarsvirksomheder, 2 dræbte,
  guvernør Klytsjkov) og OKB-Planeta i Velikij Novgorod 11.–12. dec. (printkort til
  Iskander-M, Kinzhal, 700+ ansatte, RTI; Bloomberg/NV.ua/Kyiv Post/generalstaben —
  videoens »Novograd« rettet til Velikij Novgorod); G20-rammen (Reuters: Burnham/
  Merz/Macron/Meloni/Carneys konfrontationer af Putin på videolink, Lavrov stiv i
  ansigtet, julevåbenhvile 24.–26. dec., Trumps udsagn; Al Jazeera: 16 gæstelande,
  Zelenskyy udeladt; Guardian: mødet på præsidentens eget resort); Megaspeed-
  tiltalen for Nvidia-chipsmugling og 2027-forsvarsloven (CBS/ABC/AP); desertørtallet
  (Le Monde 13. dec.: 100.000+ kumulativt siden 2022 via Idite Lesom/Proshchai
  Oruzhiye — videoens »pludselig« markeret som dramaturgi); russisk økonomi (Moscow
  Times: bolighandler −12,3 %/−37,8 % Moskva; Izvestija/centralbanken: forfaldne lån
  +43 %; Expert RA/Cbonds: obligationskonkurser højeste siden 2009). I «Hvad der kan
  dokumenteres» mærket som kanalernes påstande: »100.000 stoppede pludselig«,
  Business Basics' 10-virksomheder/9-regioner-optælling, regnemaskine-chipsene som
  konkret metode, Ivashovs kollaps-profeti, videoens −45 % boligsalgskurve (modsagt
  af de dokumenterede tal), Mocklers karakteristikker »old and deranged«/DSM-5 (den
  redaktionelle vinkel om »nærmest demente tilstedeværelse« er ført som dokumenteret
  adfærd — Trump der døser ved bordet, nu også pressefotodokumenteret — plus
  kommentatorens karakteristik, ikke medicinsk faktapåstand) og navnet »G26« (alle
  kilder siger G20; artiklen forklarer label-forskellen eksplicit). Ingen ordrette
  citater fra de to videoværker (notat i kilder). Billeder (redaktørens ønske om
  ægte »screenshots fra video tabeller mm.«): fem rigtige fotos/skærmbilleder med
  synlige credits — hero: Trump ved G20-bordet (Getty Images via AFP/Hindustan
  Times); Alabuga-droneproduktion (skærmbillede: TV Zvezda via Militarnyi, samme
  fabriksmiljø videoerne viser); Bolkhov-røgen (Euromaidan Press); Planeta-branden
  over Velikij Novgorod (skærmbillede: Exilenova+/Telegram via Euromaidan Press);
  guldstatuen (AP/Julia Demaree Nikhinson) — plus delekort 1200×630 fra
  G20-familiefotoet. Vide-thumbnails og motorcertifikatets tweet kunne ikke hentes
  direkte (sandbox-netværk); autentisk materiale fra samme begivenheder er brugt i
  stedet — aldrig fabrikerede skærmbilleder af faktiske begivenheder. Oversættelser:
  fulde kuraterede SV/EN/NO-udgaver i `sprog-mirakler-2026.js` (ARTIKLER t/d/k +
  KURATERET heroAlt/heroCap/bodyHtml, 6 sektioner + 4 figurer 1:1) efter «ingen
  huller»-reglen. Wiring (nyeste øverst alle steder): meta-artikler.js (emner:
  udland m.fl.), articles-index.js, edition-data.js, emner.js (udland),
  rss.xml (item 1, `lastBuildDate` 14. dec. 18:00 +0100), sitemap.xml og
  news-sitemap.xml; Model 7 rykket til nr 2. Verify-listen i `deploy-nordlysco.yml`
  er skiftet til den nye sags URL'er (inkl. MP3'en, så deployet verificerer lyden)
  — sammen med soft/hard-opdelingen af legacy-markup-advarslerne, som nu er
  committet. MP3: render-run 49423883233 (manuel, ✓, Piper da_DK, 56 MP3 i alt,
  7.361.306 bytes til denne sag) med HTTP-200-verifikation af samtlige filer; det
  push-triggede tvilling-run 49423869681 faldt i netop det verifikationstrin, fordi
  de to runs uploadede samtidigt mod FTP-proxyen — det manuelle run genskabte alt
  og verificerede rent (lærdom: ét render-run ad gangen). Da genrenderingen ændrede
  samtlige MP3-størrelser marginalt, er ALLE 55 rss-enclosure-længder synkroniseret
  med `sizes.json` (commit 4170632, [skip ci]). Deploy-run 49429067563 ✓; live
  verificeret: artikelside m. hero/credits/kilder/byline, RSS' første item,
  sitemaps og «Seneste»-fladen som nr 1 via meta-artikler. Teknisk notat: det
  lokale greb stod igen på ce15b45 med hele træet ulogget; repareret med `git fetch`
  + `git reset --mixed` til origin-grenens top (e61046b) — identisk mønster med
  Soares-notatet ovenfor. Platformens fetcher viser »Lydfilen er under produktion«
  på artikelsiden (den kan ikke hente MP3-binærfiler; samme tekst ses på
  Model 7-siden med verificeret lyd) — ikke en fejl; lydverifikation sker via
  CI-kæden. Sprog-modulets indsatser syntaks-tjekket med `node --check` + runtime-
  registreringstjek af `window.NORDLYS_INDHOLD`/`NORDLYS_KURATERET`.
  Titelskift 15. dec. (redaktørens valg): artiklen er omdøbt til »Motorer som
  generatorer og chips fra regnemaskiner: Ruslands krigsøkonomi under G20« —
  propageret til artikel (h1/og/twitter/JSON-LD, 7 steder), de fem JS-flader
  (inkl. SV/EN/NO-oversatte titler), rss/news-sitemap/sitemap-image-title og
  ?v=20261215a-bump på alle sider der citerer de ændrede JS (65 filer, commit
  a2d11ec). Da overskriften tales i MP3'en, kørte render-lyd automatisk igen
  (run 49433732580 ✓, g20-mp3 nu 7.356.708 bytes); alle 55 enclosures atter
  synkroniseret (commit 4043ad3), deploy-run 49437168864 ✓, live verificeret
  (h1 + RSS nr 1 = ny titel). Note-flytning 15. dec. (redaktørens ønske):
  methodenoten »Reportage. Gennemgangen…« er flyttet fra toppen til bunden af
  artiklen i alle fire sprog (DA + SV/EN/NO i sprog-mirakler) og indrammet i
  en boks med ¾ skriftstørrelse (`div.metode-note`, inline style — CSS'et
  bor kun på serveren). Vigtig lære: wrapperen blev først `<aside>`, men
  `render_audio.py`'s SKIP_TAGS indeholder `aside` (noten røg UD af MP3'en,
  ~240 KB) og reader-tilstande/fetch-udtræk dropper også `<aside>` — derfor
  `<div>`, som begge systemer behandler. Bevist lokalt med selve ekstraktoren
  (noten i talen: ja, præcis 1 gang, sidst). Commits: f410a74 (flytning),
  6e5a0e5 (aside→div), 6140564 (enclosures); render-run 49463312668 ✓
  (g20-mp3 7.374.680 bytes m. noten), deploy-run 49467072097 ✓, live
  verificeret (noten nederst i bund-uddrag). Teknisk: det lokale greb var
  ATTER rullet tilbage til ce15b45 mellem sessionerne — denne gang opdagede
  det forkerte commit før push (»create mode« + afvist push); repareret med
  fetch + reset --mixed til origin (denne gang var remote det sande spejl).

## 2026-12-15 — Havana-syndromet: Joe Kent-historien med indrammet forklaring (alle 4 sprog)
Opgave: videoartikel fra Julian Dorey-klippet (youtu.be/ysJmmGh-XCw, 15.12.2026,
klippets 0:00–4:30) om Joe Kent og hustruen Heather Kaiser Kent — med en
INDRAMMET forklaringssektion om Havana-syndromet midt i artiklen, i alle fire
sprogversioner. Titel: »Et skjult våben mod hustruen? Havana-syndromet er
tilbage i Washington« (slug joe-kent-havana-syndrom-hustru-2026, 12 min,
pub 15.12.2026 kl. 06:00). Kildekryds: House Intel-rapporten »Medical
Malfeasance« (8.12.2026), Gabbards tilbagekaldelse (11.6.2026), NIH/JAMA 2024,
NASEM 2020, ODNI 2023/2025, Kent-påstandene (X-video 3.12 + Nawfal/Dorey/Carlson)
— alt i artiklens Kilder + metode-note nederst. 5 billeder: Kent-familie (People),
Kent X-video-still (DCNF), NCTC-portræt (Wikimedia), Havana-ambassade (Getty),
delekort 1200×630. Struktur: lead → Heathers forløb → Manden → INDRAMMET
»Havana-syndromet — hvad er det?« (div m. border + baggrund, normal skrift,
h2 indeni, også i SV/EN/NO) → våbenkontekst → tvivl/kritik/Rusland-pivoten →
dokumenteret vs. påstande → Kilder → metode-note (¾, sidst, div).
sprog-mirakler: ARTIKLER {t,d,k}×4 + KURATERET sv/en/no (figurparitet, ramme og
note oversat), node --check ✓, lokal extract-test ✓ (rammen midt i talen,
noten sidst, ingen captions/kilder i tale). Wiring ×7 + verify-liste i
.github/workflows/deploy-nordlysco.yml + enclosures (MP3 6.296.973 bytes,
render 49607605838 ✓, commits ac5515e + 562fae6). TO VIGTIGE LÆRINGER:
(1) DEPLOY KRÆVER `--ref arena/e6b4ec7f-jhbooking` — `gh workflow run` uden
--ref dispatcher på MAIN (headSha ce15b45) og deploy'er gammelt indhold helt
stille (verify-loopen printer kun koder og fejler ikke!). Første deploy 49614042115
var spild; genkørt som 49614945743 med --ref ✓ (headSha 562fae6). Tjek ALTID
run'ets headSha. (2) fetch_page cacher fejl: siden var live, men 404'eren fra
første deploy huskedes — et ?v=-cache-buster gav korrekt læsning. Derudover:
metode-noten skal ligge INDE i .article-body (extract_reading_text i
render_audio.py fanger kun indhold dér — noten udenfor røg ud af talen, fanget
af extract-test før push). Alt live-verificeret: artiklen (forside #1), rss,
news-sitemap, sitemap, MP3-enclosure. Deploy-run 49614945743 ✓.

15.12.2026 — NY SEKTION »KULTUR« + JOHN DALY-PORTRÆTTET (artikel: »Golfens
Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona«,
Kultur · Portræt, 15.12. kl. 19:00, 12 min). DA-brødtekst + kuraterede SV/EN/NO
i sprog-mirakler (ARTIKLER + KURATERET, 1:1-paritet), indrammet faktaboks
»Karrieren i tal« midt i artiklen (guld-ramme, normal skrift — husets
indholdsboks-mønster) og metode-note nederst (¾ skrift). Billeder: Wanamaker-
pokalen 1991 (Getty), Diet Coke 1999 (Daily Mail), Swilken Bridge 1995 (Getty),
spraglede bukser 2025 (Sports Illustrated) + AI-delekort — alle krediterede.
NY SEKTION: emner.js (NORDLYS_EMNER + NORDLYS_EMNE_STOF["kultur"]) giver
automatisk dropdown via menu-emner.js; forside-sektion #kultur + nav-link; ny
emne-side emne-kultur.html (FØRSTE emne-side i repoet — de øvrige lever kun på
serveren som statiske lister; skabelon hentet via fetch-site-snapshot-grenen +
git show origin/site-snapshot:<sti>). Haugaard-portrættet flyttet fra tech-ai
(ind under Kultur; Daly øverst som sektionens nye hovedhistorie). NORDLYS_KAT
+ 'Kultur'/'Portræt'. Wiring: articles-index, edition-data, meta-artikler,
emner, sprog, rss (pubDate 15.12. 19:00), news-sitemap, sitemap, verify-liste
(14 URLs inkl. emne-kultur.html), ?v=20261215b i 60 HTML-filer. Værktøjer:
tools/byg-daly-artikel.py + tools/wiring-daly*.py. Runs: render 49712837302 ✓
(MP3 5.006.524 bytes; sizes.json a4a1808), deploys 49717012575 ✗ + 49718151054
✓ + 49720016015 ✓ (emne-fix). Chain 4a1b9c3 → a4a1808 → 5554b05 → 6396d73 →
d6b71c6. TRE LÆRINGER: (1) Simply.coms FTP-proxy kaster transiente upload-fejl —
deploy-trinnet havde ingen retry, og ét curl-fald fejlede hele run'et; curl
hærdet med --retry 3 --retry-delay 2 --retry-all-errors (6396d73). (2) Ikke-
greedy regex mod statiske HTML-lister: `.*?\n  </div>` stoppede ved første
indre </div> og lod gamle kort stå på emne-kultur.html — brug `.*` op til et
entydigt slutanker (emne-fod), og husk at .replace() rammer ALLE forekomster
(brødsmule-søgningen ramte to kort-labels). (3) fetch_page kan levere en
forkortet ekstraktion (kun chrome, ingen artikel) — genhent med nyt ?v= før der
konkluderes, at siden er i stykker. Alt live-verificeret med ?v=-busters:
artiklen (begge chunks, metode-note sidst), forside #1, rss-top + enclosure,
emne-kultur.html (2 kort), Kultur-dropdown i menuen.

## 15. december 2026 — Samfund: Hvorfor bliver rige mennesker onde? Musk ler midt i krigen, og Zuckerberg er det perfekte eksempel (udgivet 22:00, 20 min)

Kronik om rigdom og adfærd efter redaktørens bestilling: hvorfor rige mennesker opfører sig »onde« — med Musk midt i krigen mellem Israel og Iran (han fejrede X' rekord under angrebene 28.2.2026 og lo af sine egne krigsvittigheder hos Joe Rogan 1.11.2023), de riges våbenproduktion (Andurils 20 mia. dollars hærkontrakt, Palantirs 10 mia., Brennan Centers svingdørsanalyse marts 2026), »deep state« som struktur uden modvægt og Zuckerberg som det bedste eksempel på adfærdsmæssig alignment: 235,9 mia. dollar (nr. 3), oktober-vedtægterne om ikke-stemmeberettigede aktier (61 % stemmer/13 % ejerskab, direktørernes grænser afvist), Prop 40 og Meta-forliget op til 18,59 mia. dollar over ti år. Adfærdsdelen bygger på Kraus, Piff og Keltner (12 studier fra 2011, 44 %-eksperimentet, det skæve Monopoly-spil og vagusnerven); UBS 3.12.2026: 3.302 milliardærer, 19,7 billioner dollar. DA-HTML 45.967 bytes (7 sektioner + indrammet faktaboks »Rigdommen i tal« midt i brødteksten + 3× p.kilder + metode-note nederst, ¾ skrift). Sprog-mirakler: ARTIKLER t/d/k ×4 + KURATERET sv/en/no med fulde oversættelser (59 blokke pr. sprog — faktaboks, kilder og metode-note oversat, "ingen huller"), node --check ✓. Ny emne-side emne-kronik-debat.html genopbygget fra skabelon (manglede på serveren) med seks kort. Wiring ×3-scripts: emner STOF, index #samfund 01–07, meta (20 min), rss/news/sitemap øverst, frisk ticker i 62 filer, verify-liste 14 URLs, ?v=20261215g i 61 filer. Fem krediterede fotos (Avi Ohayon/GPO, Rogan-arkiv, Atta Kenare/AFP, Getty Images, Anduril-skærmbillede) + AI-delekort. MP3 8.009.769 bytes (Piper-render 50076681316 ✓), 58 enclosures synkroniseret. Runs: deploy 50083292150 ✓ + rettelse af citationstegn (50086557835 ✓). Chain bde7cf5 → 7daa1f3 → 9544ca5. Metode-noten nederst i alle fire sprog forklarer, at en nylig, enkeltstående livestream med Musk grinende mellem mennesker fra Israel og Iran ikke har kunnet verificeres — kronikken bygger på de dokumenterede tilfælde (Netanyahu-samtalerne, Rogan, rekordfejringen), og kanalpåstande (iransk »krigsbytte«, det private statslederopkald) er mærket som påstande. Lektioner: (1) render-lyd uploader MP3'en direkte via FTPS og HTTP-verificerer den — deployen tager kun HTML/JS; (2) audio-modulet i fetch-ekstraktionen viser altid »under produktion« (også for Daly med verificeret MP3) — stol på render-workflowets verifikation + rss-enclosure i stedet; (3) nye emne-sider, der mangler på serveren, kan genbygges fra en eksisterende emne-side som skabelon. Alt live-verificeret: artiklen (alle tre chunks inkl. kilder + note sidst), emne-kronik-debat.html, rss-top, sizes.json med ny post.
