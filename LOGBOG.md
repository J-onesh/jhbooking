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