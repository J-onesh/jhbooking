#!/usr/bin/env python3
# Bygger hvorfor-bliver-rige-mennesker-onde-2026.html ud fra Daly-skabelonen:
# head genopbygges med kronikkens værdier, ticker opdateres, article-blokken
# skrives om, og chrome + footer + scripts splices verbatim fra skabelonen.
# Kør: python3 tools/byg-rige-artikel.py

import re

SRC = 'nordlysco-deploy/articles/john-daly-portraet-2026.html'
DST = 'nordlysco-deploy/articles/hvorfor-bliver-rige-mennesker-onde-2026.html'
SLUG = 'hvorfor-bliver-rige-mennesker-onde-2026'
IMG = '../assets/img/hvorfor-bliver-rige-mennesker-onde-2026/'
V = '?v=20261215g'

T = 'Hvorfor bliver rige mennesker onde? Musk ler midt i krigen, og Zuckerberg er det perfekte eksempel'
DESC = ('Den 28. februar 2026 fejrede Elon Musk, at X aldrig havde haft flere brugere, mens raketterne '
        'faldt over Teheran og gengældelsen ramte israelske byer. Psykologien har i årevis forudsagt '
        'adfærden: rigdom ændrer mennesker — og Mark Zuckerberg er skoleeksemplet.')
OGDESC = ('Musk fejrede rekordtrafik midt i krigen mellem Israel og Iran. Zuckerberg vil sælge aktier '
          'uden at slippe stemmerne. Og forskningen om rigdom og empati forklarer, hvorfor mønstret '
          'gentager sig hos dem, der ejer mest.')
TWDESC = ('Mens raketter faldt over Teheran og israelske byer, fejrede Musk X’ rekordtrafik. '
          'Kronikken om, hvad rigdom gør ved mennesker — med Zuckerberg som det perfekte eksempel.')
DEK = ('Den 28. februar 2026 faldt raketterne over Teheran, gengældelsen ramte israelske byer — og '
       'manden bag X fejrede, at platformen aldrig havde haft flere brugere. Det er ikke tilfældigt. '
       'Forskningen om rigdom og adfærd har i årevis forudsagt den slags fritfald, og Mark Zuckerberg '
       'er det skarpeste eksempel på, hvor systematisk det sker.')

NEW_HEAD = '''<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>''' + T + ''' — Nordlys &amp; Co.</title>
<meta name="description" content="''' + DESC + '''">
<link rel="canonical" href="https://nordlysco.dk/articles/''' + SLUG + '''.html">
<!-- delemeta:start — skrevet af tools/delemeta.py, ret ikke i hånden -->
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Nordlys &amp; Co.">
<meta property="og:locale" content="da_DK">
<meta property="og:locale:alternate" content="sv_SE">
<meta property="og:locale:alternate" content="en_GB">
<meta property="og:locale:alternate" content="nb_NO">
<meta property="og:title" content="''' + T + '''">
<meta property="og:description" content="''' + OGDESC + '''">
<meta property="og:url" content="https://nordlysco.dk/articles/''' + SLUG + '''.html">
<meta property="og:image" content="https://nordlysco.dk/assets/img/''' + SLUG + '''/delekort-1200x630.jpg?v=20261215g">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AI-genereret delekort: gyldne vægtskåle med en mikrofon i den ene og en lille overvågningsdrone i den anden">
<meta property="article:published_time" content="2026-12-15T22:00:00+01:00">
<meta property="article:section" content="Kronik · Samfund & Teknologi">
<meta name="author" content="Jonas Håkansson">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="''' + T + '''">
<meta name="twitter:description" content="''' + TWDESC + '''">
<meta name="twitter:image" content="https://nordlysco.dk/assets/img/''' + SLUG + '''/delekort-1200x630.jpg?v=20261215g">
<meta name="twitter:image:alt" content="AI-genereret delekort: gyldne vægtskåle med en mikrofon i den ene og en lille overvågningsdrone i den anden">
<script type="application/ld+json" data-delemeta="newsarticle">{"@context": "https://schema.org", "@type": "NewsArticle", "headline": "''' + T + '''", "description": "''' + DESC + '''", "inLanguage": "da-DK", "datePublished": "2026-12-15T22:00:00+01:00", "dateModified": "2026-12-15T22:00:00+01:00", "author": {"@type": "Person", "name": "Jonas Håkansson", "jobTitle": "Ansvarshavende redaktør", "url": "https://nordlysco.dk/about.html#masthead", "sameAs": ["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449"]}, "publisher": {"@type": "Organization", "name": "Nordlys & Co.", "url": "https://nordlysco.dk", "sameAs": ["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449", "https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder"], "logo": {"@type": "ImageObject", "url": "https://nordlysco.dk/assets/img/icon-512.png?v=20261215g"}}, "mainEntityOfPage": "https://nordlysco.dk/articles/''' + SLUG + '''.html", "image": ["https://nordlysco.dk/assets/img/''' + SLUG + '''/delekort-1200x630.jpg?v=20261215g", "https://nordlysco.dk/assets/img/''' + SLUG + '''/hero-musk-netanyahu-live-2023.jpg?v=20261215g"], "articleSection": "Kronik · Samfund & Teknologi", "about": [{"@type": "Thing", "name": "Elon Musk"}, {"@type": "Thing", "name": "Mark Zuckerberg"}, {"@type": "Thing", "name": "rigdom og adfærd"}], "keywords": "Elon Musk, Mark Zuckerberg, rigdom, empati, rigdomspsykologi, Dacher Keltner, Paul Piff, Anduril, Palantir, våbenindustri, X, Meta, Iran-krigen 2026, milliardærer, UBS Billionaire Ambitions, kronik", "citation": "Fox Business (1. marts 2026); WIRED (28. februar 2026); Fortune (7. december 2026); Forbes (13. december 2026); Brennan Center for Justice (marts 2026); UBS Billionaire Ambitions Report (3. december 2026); Kraus, Piff & Keltner (2011); Greater Good Science Center (2015)", "isAccessibleForFree": true}</script>
<!-- delemeta:slut -->

<link rel="manifest" href="../site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="The Nordlys Dispatch — RSS" href="../rss.xml">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"NewsMediaOrganization","name":"Nordlys & Co.","url":"https://nordlysco.dk",
"logo":"https://nordlysco.dk/assets/img/icon-512.png?v=20261215g","description":"Uafhængige nordiske nyheder og analyser om politik, samfund, teknologi og klima.",
"sameAs":["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449","https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder"],"publishingPrinciples":"https://nordlysco.dk/standards.html","masthead":"https://nordlysco.dk/about.html",
"address":{"@type":"PostalAddress","addressLocality":"København","addressCountry":"DK"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
{"@type":"ListItem","position":1,"name":"Nordlys & Co.","item":"https://nordlysco.dk/"},
{"@type":"ListItem","position":2,"name":"Kronik & Debat","item":"https://nordlysco.dk/emne-kronik-debat.html"},
{"@type":"ListItem","position":3,"name":"''' + T + '''","item":"https://nordlysco.dk/articles/''' + SLUG + '''.html"}
]}
</script>
<meta name="google-site-verification" content="5IRx5OGDKyK9kJJcadGbdQg6pq0AYjsBXZ_C3ygwN_Y">
<script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="2345dafc-4c29-430e-9f88-67b090e5da22" data-blockingmode="auto" data-culture="DA" type="text/javascript"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6886037267057484" crossorigin="anonymous"></script>
<link rel="stylesheet" href="../assets/css/styles.css?v=20261214a">
<link rel="icon" type="image/png" sizes="32x32" href="../assets/img/nordlys-icon-32-2026.png?v=20261214a">
<link rel="apple-touch-icon" sizes="180x" href="../assets/img/nordlys-apple-2026.png?v=20261214a">
<style>.ticker{background:#f2c53d!important;color:#172337!important}.ticker .ticker-label{background:#dcae23!important;color:#172337!important}.ticker .ticker-track a{color:#172337!important}
figure.article-hero img{display:block;width:100%;height:auto!important;aspect-ratio:auto!important;object-fit:contain!important}
.article-body figure.inline-fig{margin:1.75rem 0;border:1px solid var(--line,#e2ddd3);background:#faf8f3;border-radius:.32rem;overflow:hidden}
.article-body figure.inline-fig img{display:block;width:100%;height:auto}
.article-body figure.inline-fig figcaption{padding:.7rem .95rem;font-size:.78rem;line-height:1.5;color:var(--muted,#5a6472)}
.article-body table.tal-tabel{width:100%;border-collapse:collapse;font-size:.88rem;margin:.75rem 0 .25rem}
.article-body table.tal-tabel th,.article-body table.tal-tabel td{border-top:1px solid #e5d9b8;padding:.55rem .7rem;text-align:left;vertical-align:top}
.article-body table.tal-tabel th{font-weight:700;width:38%}
</style>
<link rel="stylesheet" href="../assets/css/broadsheet.css?v=20261214a">
</head>'''

TICKER_ITEMS = [
    (SLUG, T),
    ('john-daly-portraet-2026', 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'),
    ('joe-kent-havana-syndrom-hustru-2026', 'Et skjult våben mod hustruen? Havana-syndromet er tilbage i Washington'),
    ('g20-florida-chips-putin-2026', 'Motorer som generatorer og chips fra regnemaskiner: Ruslands krigsøkonomi under G20'),
    ('anthropic-model-7-sikkerhedsstop-2026', 'Model 7 krydsede Anthropics sikkerhedstråd: selskabet tør ikke love at fange en løbsk kopi'),
]

BODY = '''    <nav aria-label="Brødkrumme" style="font-size:.7rem;color:var(--muted);margin-bottom:.6rem"><a href="../index.html">Nordlys &amp; Co.</a> › Kronik · Samfund &amp; Teknologi</nav>

    <div class="article-head">
      <span class="kicker">Kronik · Samfund &amp; Teknologi</span>
      <h1>''' + T + '''</h1>
      <p class="article-dek">''' + DEK + '''</p>
      @@META@@
    </div>
    <figure class="article-hero">
      <img src="''' + IMG + '''hero-musk-netanyahu-live-2023.jpg''' + V + '''" width="1024" height="640" alt="Elon Musk og Israels premierminister Benjamin Netanyahu i samtale i hvide stole foran blåt gardin under en live-udsendelse på X fra Tesla-fabrikken i Fremont, september 2023">
      <figcaption>Elon Musk og Israels daværende premierminister Benjamin Netanyahu under en live-samtale streamet på X fra Tesla-fabrikken i Fremont, 18. september 2023. Tre uger senere lå krigen mellem Israel og Hamas der — og en måned efter lo Musk af sine egne vittigheder om den på Joe Rogans podcast. Foto: Avi Ohayon/GPO.</figcaption>
    </figure>
    <div class="article-body">
      <p><strong>KØBENHAVN.</strong> Den 28. februar 2026 gik det løs. Præsident Trump annoncerede, at USA og Israel havde indledt en »storstilet militæroperation« mod Iran. Raketterne slog ned i Teheran, og i løbet af timer spredte røg, billeder og påstande sig over kloden — også mod gengældelsesangreb, der ramte israelske byer og amerikanske baser i Golfen. Dagen efter stod det klart, at angrebene havde dræbt Iran øverste leder, Ayatollah Ali Khamenei, og flere af landets øverste militære chefer.</p>

      <p>Og midt i det hele — manden, der ejer den platform, det hele blev delt på. »Største dag på X nogensinde,« skrev Elon Musk, da hans produktchef havde kaldt lørdagen »den største dag i X’ historie«. En milliardær, der offentligt fejrede trafiktal, mens mennesker i både Israel og Iran blev dræbt, sårede og fordrevet. For mange lignede det ondskab. For psykologien ligner det noget langt mere interessant: forudsigelig adfærd.</p>

      <p>Spørgsmålet i denne kronik er det, folk stiller sig selv, når de ser rige mennesker opføre sig, som om andre menneskers lidelse er indhold: <em>Hvorfor bliver rige mennesker onde?</em> Svaret, jeg vil give, er dobbelt. For det første: rigdom ændrer gennemsnitsmenneskets adfærd målbart og målbart værre — det er ikke jalousi, det er data. For det andet: de rigeste bygger systemer, der forstærker ændringen — og det kalder vi fejlagtigt en sammensværgelse. Det er værre. Det er en struktur.</p>

      <h2>Det, forskningen faktisk finder</h2>

      <p>I mere end et tiår har psykologerne Dacher Keltner og Paul Piff ved University of California, Berkeley, og Michael Kraus ved UC San Francisco undersøgt et enkelt spørgsmål: Hvad gør rang og rigdom ved menneskers adfærd? I en sammenfatning af 12 studier fra 2011 fandt de, at personer fra højere sociale klasser konsekvent er dårligere til at læse andre menneskers følelser, giver mindre til fremmede og er mere optaget af sig selv i samtaler — de kigger mere væk, tjekker telefonen, lader som ingenting.</p>

      <p>Et af eksperimenterne er næsten komisk enkelt. Deltagere fik 10 dollar og kunne dele med en fremmed. De, der tjente under 25.000 dollar om året, gav 44 procent mere end gruppen, der tjente mellem 150.000 og 200.000. I et andet studie stod forskere ved et fodgængerfelt i Californien i 152 observationer: ikke én eneste af de billigste biler kørte forbi den ventende fodgænger. Halvdelen af de dyre gjorde.</p>

      <p>Mest berømt er Monopoly-eksperimentet. To studerende spillede mod hinanden, men møntkastet bestemte, hvem der startede som »rig« med dobbelt løn og dobbelt terningekast. Optagelserne viser, at de begunstigede inden for minutter blev højrøstede, hånende og demonstrative — bankede i bordet, viste pengene frem, blev ufølsomme over for modstanderens elendige spil. Og da spillet var slut, forklarede de deres sejr med deres egen indsats. Møntkastet var væk. Den tilfældigt tildelte fordel var blevet til fortjeneste inde i hovedet på dem.</p>

      <p>Det fysiologiske lag er endnu mere ubehageligt. Keltners laboratorier har målt aktivitet i vagusnerven — den længste nervebundt i kroppen, forbundet med medfølelse — mens deltagerne så billeder af syge børn. Personer fra lavere klasser reagerede. De velstillede gjorde stort set ikke. »Jo rigere de er, desto mindre interesserede er de generelt i politik, der hjælper de nødstedte,« siger Keltner. Piff formulerer mønstret sådan her: med stigende rigdom følger faldende medfølelse og empati og voksende følelse af berettigelse — og en ideologi om egeninteresse, der ligner Ayn Rands.</p>

      <p>En vigtig nuance, før vi hænger nogen til tørre: forskerne siger ikke, at rige mennesker er født onde. De siger, at de er <em>fleksibelt selviske</em> — i nogle situationer giver de lige så meget som alle andre, i andre ikke. Og studierne er primært lavet med mennesker fra den øvre middelklasse, ikke med milliardærer. Men det er netop pointen: Hvis den almindelige chef for klinikken allerede mister empatien en smule, hvad sker der så i toppen, hvor afstanden til konsekvenserne er astronomisk?</p>

      <h2>Manden, der lo midt i krigen</h2>

      <p>Tilbage til billedet. Elon Musk har i tre år optrådt som kommentator, hovedperson og ejer på samme tid i de krige, der har brændt mellem Israel og Iran. Mønstret er dokumenteret gang på gang.</p>

      <p>Den 18. september 2023 sad han i hvide stole på Tesla-fabrikken i Fremont med Israels premierminister Benjamin Netanyahu og sendte samtalen live på X. Tre uger efter lå krigen der. Den 1. november — midt i de værste ugers bombardementer og gidseldramaer — gæstede han Joe Rogans podcast og afbrød værten med ordet »hummus?«, da samtalen faldt på Hamas’ angreb, og lo af sine egne ordspil om at standse kikærte-eksporten mod Gaza. Rogan, ellers kendt for alt, forsøgte to gange at skifte emne. Den 27. november sendte Musk igen live — denne gang fra Israel, om massakren og krigen. Og den 28. februar 2026, da raketterne faldt over Teheran, og gengældelsen ramte israelske og arabiske byer, fejrede han altså X’ rekord.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''rogan-musk-still.jpg''' + V + '''" width="1500" height="844" alt="Elon Musk med høretelefoner taler ind i en podcastmikrofon foran mørkt gardin hos Joe Rogan">
        <figcaption>Elon Musk i studiet hos Joe Rogan (arkivfoto fra podcasten). Ved udsendelsen 1. november 2023 — udklædt til Halloween — lo han af sine egne ordspil om krigen mellem Israel og Hamas, mens værten forsøgte at tale om noget andet. Skærmbillede: The Joe Rogan Experience.</figcaption>
      </figure>

      <p>Det er her, »ondskab«-følelsen opstår — og det er her, den skal prøves. Fordi det ikke bare er latteren. Det er maskinen omkring den. Under angrebene i februar og marts 2026 druknede X i desinformation, dokumenterede WIRED: spilvideo udstillet som missilangreb set af millioner, gamle klip fra 2024 genbrugt som nye, AI-genererede billeder fra et regimetilknyttet iransk medie. De mest virale opslag kom fra konti med blå flueben — brugere, der betaler X for privilegiet og kan tjene penge på, hvor mange der klikker. Platformen indførte først regler mod udækkede AI-krigsvideoer 4. marts — efter skaden.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''tehran-luftangreb-marts-2026.jpg''' + V + '''" width="770" height="513" alt="Røg og ild stiger op fra et luftangreb i et centralt kvarter i Teheran, 6. marts 2026">
        <figcaption>Røg og ild over Teheran, 6. marts 2026 — dag otte i den krig, hvis første weekend Elon Musk fejrede som X’ største nogensinde. Foto: Atta Kenare/AFP.</figcaption>
      </figure>

      <p>Bag platformen ligger det tredje lag: krigen som forretning og netværk. SpaceX’ Starlink kørte videre midt i krigen, iransk erobret udstyr blev ifølge Teheran »krigsbytte« brugt til at pejle amerikanske styrker — og ifølge New York Times deltog Musk privat i et opkald mellem Trump og Indiens premierminister Modi om Hormuz-strædet, angiveligt uden at nogen kunne forklare hvorfor. Hans selskaber har interesser i mellemøstlige suveræne fonde. Da demokraterne ved midtvejsvalget i november 2026 vandt begge kamre, var det delvis på en historie om, at én mand havde brugt over 515 millioner dollar på valgkamp — 80 procent mere end i 2024 — heraf over 200 millioner på et senatsvalg i Texas, som hans kandidat tabte. Nu vil Kongressens nye kontrolformand begrænse donationer fra chefer i føderale kontraktvirksomheder, og efterretningsudvalgets nye formand er skeptisk over for SpaceX’ militære satellitsystemer. Musk selv er god for omkring 899,8 milliarder dollar.</p>

      <h2>Zuckerberg: det perfekte eksempel</h2>

      <p>Hvis Musk er følelsen, er Mark Zuckerberg beviset for systemet. Og han er — som brugerne siger — det bedste eksempel på den adfærdsmæssige alignment, fordi han gør alt det rigtige i offentligheden og alt det strategiske i vedtægterne.</p>

      <p>Den 11. december 2026 overhalede han Google-stifteren Larry Page og blev verdens tredjerigeste: 235,9 milliarder dollar, ifølge Forbes’ realtidsliste, efter en måned med en aktiestigning, der alene på én dag lagde 12 milliarder til hans formue. Samme efterår skete det, der definerer ham. I oktober godkendte Metas bestyrelse en ny klasse af ikke-stemmeberettigede aktier: Zuckerberg kan sælge op til 20 procent af sin beholdning uden at reducere sin stemmekontrol med et gram. De uafhængige direktører forsøgte at forhandle grænser ind — måske en udløbsdato for den særlige magt. Han sagde nej. Aktionærerne uden for hans kontrollerende blok fik ikke engang en separat afstemning.</p>

      <p>Det er anden gang. I 2016 foreslog Facebook præcis samme model; mere end 70 procent af de ikke-interesserede aktier stemte imod, sagsøgerne kom, og planen blev opgivet fem dage før retssagen. Nu lykkedes det alligevel — med lidt hjælp udefra: Da Californien stemte om en engangsskat på fem procent af milliardærers formue (Proposition 40), overvejede Zuckerberg ifølge Metas egne dokumenter at forlade staten. Vælgerne stemde skatten ned i november. Aftalen om C-klassen stod ved magt.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''zuckerberg-meta-connect-2026.jpg''' + V + '''" width="1440" height="960" alt="Mark Zuckerberg præsenterer nye VR-briller på Meta Connect i Menlo Park, 23. september 2026">
        <figcaption>Mark Zuckerberg præsenterer Metas VR-briller ved Meta Connect i Menlo Park, 23. september 2026 — tre måneder før bestyrelsen gav ham ret til at sælge aktier uden at slippe stemmerne. Foto: Getty Images.</figcaption>
      </figure>

      <p>Regnestykket er koldt: 13 procent af ejerskabet, omkring 61 procent af stemmerne. »Jeg tror grundlæggende ikke på delegation,« sagde han selv i 2025. Og regningerne sendes videre. Metas eget SEC-dokument beskriver et forlig på op til 18,59 milliarder dollar over ti år i sager om teenage-mentalhed og sociale medier; 17. november 2026 sagsøgte aktionærer igen ledelsen for ikke at have håndteret risici for børn. Det er selskabet, der betaler — altså aktionærerne, pensionsfondene, dem uden stemmeret. Samtidig har Meta købt 49 procent af Scale AI og ansat dets direktør, og selskabets AI-assistent Muse ruller ud i alle 27 EU-lande som markedets mest downloadede gratis app.</p>

      <p>Zuckerberg er ikke en tyran i en tegnefilm. Han er en mand, der griller, dyrker MMA og lancerer smarte briller med Kardashian-familien som partner — og som i vedtægterne har skrevet, at ansvaret er frivilligt. Det er alignmenten: jo højere oppe, desto mindre modvægt, desto blødere PR og desto større afstand til dem, produktet rammer.</p>

      <h2>Våbnene og det, vi kalder »deep state«</h2>

      <p>Det tredje spor handler om de våben, som de riges selskaber i stigende grad bygger — og om den smeltedigel af magt, kritikere kalder »deep state«, og som mere præcist bare er en struktur uden modvægt.</p>

      <p>Tallene er svimlende. I marts 2026 gav den amerikanske hær teknologiselskabet Anduril den største kontrakt, hæren nogensinde har givet en ikke-traditionel entreprenør: op til 20 milliarder dollar over ti år, samlet fra mere end 120 indkøb. Selskabet, der laver droner, overvågning og kommandosystemet Lattice, blev i maj værdiansat til 61 milliarder dollar — dobbelt så meget som elleve måneder før — og handles på det sekundære marked til omkring 95 milliarder. Konkurrenten Palantir, hvis software samler krigens data til ét billede, er værd mere end fire af de fem klassiske forsvarsgiganter tilsammen og venter en omsætning på 8,5 milliarder dollar i 2026 — en fordobling.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''lattice-anduril-skarmbillede.jpg''' + V + '''" width="1024" height="639" alt="Skærmbillede af Andurils Lattice-system: korts over terræn med droner, sporingspaneler og knapper mærket Classify og Engage">
        <figcaption>Andurils kommandosystem Lattice: droner spores på kortet, og operatøren vælger mellem knapperne »Classify« og «Engage«. Systemet er kernen i hærens 20 milliarder dollars aftale fra marts 2026. Skærmbillede: Anduril Industries.</figcaption>
      </figure>

      <p>Bag kontrakterne sidder menneskene. Brennan Center for Justice beskrev i marts 2026, hvordan en tidligere Anduril-chef blev godkendt som viceminister for hæren med ansvar for netop indkøb, og hvordan Trump-administrationen lod chefer fra Palantir, Meta, OpenAI og Thinking Machines indtræde som oberstløjtnanter i hæren. Microsofts kuldsejlede milliardkontrakt om soldaters briller blev givet videre til — Anduril. Og de klassificerede AI-programmer, der formentlig er de største, optræder slet ikke i de offentlige budgetter. Det er ikke en sammensværgelse med hætteklædte mænd. Det er en svingdør med regneark.</p>

      <p>Bag det hele vokser laget af penge. Ifølge UBS’ årsrapport fra 3. december 2026 er der nu 3.302 milliardærer i verden — første gang over 3.000 — med en samlet formue på 19,7 billioner dollar, en stigning på 25 procent på ét år, mens krigen rasede og inflationen bed. 440 af dem er »moonshot«-milliardærer med 5,6 billioner bundet i projekter, hvoraf omkring 40 procent er kunstig intelligens. Krigene er bagtæppet: Iran lukkede universiteter af energimangel i december, Hormuz-strædet blev lukket for skibe til israelske havne fra nytår, og Houthi-bevægelsen befalede indbyggere i Riyadh at evakuere. Samme uge steg de riges formuer videre.</p>

      <div style="border:1px solid #c9b26e; background:#fbf8f0; padding:18px 22px; margin:2rem 0; border-radius:.32rem;">
        <h2 style="margin-top:0">Rigdommen i tal</h2>
        <table class="tal-tabel">
          <tr><th>Tal</th><th>Beløb</th><th>Kilde</th></tr>
          <tr><td>Elon Musks formue</td><td>899,8 mia. dollar (nr. 1)</td><td>Forbes realtid, 13. dec. 2026</td></tr>
          <tr><td>Mark Zuckerbergs formue</td><td>235,9 mia. dollar (nr. 3)</td><td>Forbes realtid, 13. dec. 2026</td></tr>
          <tr><td>Verdens milliardærer</td><td>3.302 personer · 19,7 billioner dollar (+25 % på ét år)</td><td>UBS Billionaire Ambitions, 3. dec. 2026</td></tr>
          <tr><td>Andurils hærkontrakt</td><td>Op til 20 mia. dollar over 10 år</td><td>US Army, 14. marts 2026</td></tr>
          <tr><td>Palantirs hærkontrakt</td><td>Op til 10 mia. dollar over 10 år</td><td>US Army, juli 2025</td></tr>
          <tr><td>Musks valgdonationer 2026</td><td>Over 515 mio. dollar (+80 % vs. 2024)</td><td>FEC-indberetninger, dec. 2026</td></tr>
          <tr><td>Meta-forlig om teenage-mentalhed</td><td>Op til 18,59 mia. dollar over 10 år</td><td>Meta SEC-indberetning</td></tr>
          <tr><td>Zuckerberg: ejerskab vs. stemmer</td><td>13 % af aktierne · ~61 % af stemmerne</td><td>Meta proxy 2026 / Fortune</td></tr>
        </table>
      </div>

      <h2>Alignmenten: fire trin, der gentager sig</h2>

      <p>Læg mærke til, hvordan de tre spor passer sammen. Mønstret har fire trin, og de går igen fra Monopoly-bordet til bestyrelseslokalet:</p>

      <p><strong>Ét: Tilfældigheden omskrives til fortjeneste.</strong> Møntkastet forsvinder fra erindringen. Musk var på det rigtige sted med den rigtige teknologi i et land, der subsidierede elbiler og raketfart; Zuckerberg arvede timingen for det sociale netværk. Begge dele er dygtighed — og held. Men heldet forsvinder fra selvforståelsen, præcis som i eksperimentet, og tilbage står fornemmelsen af at have fortjent det hele — inklusive retten til at sætte reglerne.</p>

      <p><strong>To: Afstanden sløver medfølelsen.</strong> De ofre, der fylder, er dem tæt på. De fjerne — iranere i en lukket universitetsby, en 13-årig på Instagram, en fodgænger i regnen — bliver tal, trafik og andres problem. Vagusnerven reagerer ikke på det, den ikke ser; rigdommen bygger muren, så den ikke ser det.</p>

      <p><strong>Tre: Magten institutionaliseres.</strong> Først i personen, så i vedtægterne. Stemmeaktier uden tidsfrist. Kontraktlofter på 20 milliarder. Svingdøre mellem selskab og ministerium. Donationer, der betaler lovgivningens tempo. Hvert skridt er lovligt. Summen er det, kritikere kalder »deep state« — ikke en hemmelig loge, men en offentlig struktur, hvor få stemmer tæller mere end millioners.</p>

      <p><strong>Fire: Krigen bliver produkt.</strong> Raketter bliver til visningstal, krigene til aktiekurser, og platformsejeren står midt i sendefladen og griner. Ikke fordi han er født uden samvittighed — men fordi systemet omkring ham for længst har holdt op med at spørge efter den.</p>

      <h2>Men: det kan lovgives om</h2>

      <p>Her skal kronikken være ærlig to gange. For det første: rigdom er ikke en dom. Mange velhavende mennesker handler anstændigt, og forskningen viser netop, at den selviskhed, rigdommen avler, kan overstyres bevidst. Keltners pointe er, at hjernen grundlæggende er indrettet til at tage sig af andre — det er de rige, der skal arbejde hårdere for det, fordi deres omgivelser ikke længere hjælper dem.</p>

      <p>For det andet: de værste trin i alignmenten er lovgivningens værk. Det er loven, der tillader stemmeaktier uden modvægt, det er indkøbsreglerne, der skaber 20 milliarders aftaler til selskaber uden ansvar, og det er manglen på regler for platforme i krigstid, der lader spilvideo blive til falske nyheder. Løsningerne er derfor kedelige og konkrete: svingdørsregler af den type, Kongressens nye kontrolformand nu foreslår; krav om separat aktionærstemme, når stiftere skaber nye aktieklasser — forslaget, Meta og Google i årevis har kæmpet imod; ansvar for platforme under væbnede konflikter; og en skat, der i det mindste spørger, om 3.302 mennesker skal eje 19,7 billioner, mens krigene regeres af de samme menneskers kontrakter.</p>

      <p>Ondskab er det forkerte ord. Forklaringen er bedre, end følelsen er: det, vi ser, er mennesker, hvis adfærd er forudsigeligt ændret af penge, omgivet af systemer, der belønner ændringen. Det er derfor, Musk kan le midt i krigen mellem Israel og Iran. Og det er derfor, Zuckerberg kan sidde med 61 procent af stemmerne for 13 procent af aktierne og planlægge at sælge — uden at slippe.</p>

      <p>Spørgsmålet var, hvorfor rige mennesker bliver onde. Svaret er, at de bliver præcis så ligegyldige over for andre, som deres omgivelser tillader. Endnu. Reglerne kan ændres. Det er det, der adskiller en kronik fra et suk.</p>

      <hr>
      <h2>Kilder og dokumentation</h2>

      <p class="kilder"><strong>Fox Business</strong> (1. marts 2026): Musk bekræfter X’ hidtil største brug under angrebene på Iran; samme dag dræbte angrebene Khamenei og øverste iranske militærchefer (<a href="https://www.foxbusiness.com/technology/musk-points-highest-ever-usage-x-amid-us-israel-strikes-iran">foxbusiness.com</a>). · <strong>WIRED</strong> (28. februar 2026): desinformationen på X under angrebene — spilvideo som krigsoptagelser, blå fluebene bag de mest virale falskheder (<a href="https://www.wired.com/story/x-is-drowning-in-disinformation-following-us-and-israles-attack-on-iran/">wired.com</a>). · <strong>Upstox/CNBC TV18</strong> (4. marts 2026): X suspenderer indtægtsdeling for udækkede AI-krigsvideoer. · <strong>The Independent og CNBC TV18</strong> (1.–2. november 2023): Rogan-udsendelsen — »hummus«-vittighederne midt i Israel-Hamas-krigen (<a href="https://www.independent.co.uk/news/world/americas/elon-musk-joe-rogan-israel-hamas-b2440707.html">independent.co.uk</a>). · <strong>The Times of Israel</strong> (27. november 2023) og <strong>Avi Ohayon/GPO</strong>: live-sendingerne med Netanyahu — hero-billedet er fra samtalen på Tesla-fabrikken 18. september 2023.</p>

      <p class="kilder"><strong>Forbes</strong> (13. december 2026): Zuckerberg passerer Page som verdens tredjerigeste, 235,9 mia. dollar (<a href="https://www.forbes.com/sites/zacharyfolk/2026/12/13/mark-zuckerberg-moved-ahead-of-larry-page-as-worlds-third-richest-heres-how/">forbes.com</a>). · <strong>Fortune</strong> (7. december 2026): de ikke-stemmeberettigede aktier, direktørernes afviste grænser og 61 procent stemmekontrol (<a href="https://fortune.com/2026/12/07/zuckerberg-meta-nonvoting-shares-shareholder-vote/">fortune.com</a>); samme medie (22. marts 2026) om Andurils mega-aftale (<a href="https://fortune.com/2026/03/22/anduril-pentagon-contract-turning-point/">fortune.com</a>). · <strong>TechCrunch</strong> (14. marts 2026) og <strong>Axis Intelligence</strong> (28. august 2026): hærkontrakterne til Anduril (20 mia.) og Palantir (10 mia.). · <strong>Brennan Center for Justice</strong> (marts 2026): »The Business of Military AI« — svingdøren Obadal, tech-cheferne som oberstløjtnanter, Microsoft-kontrakten til Anduril og de usynlige klassificerede budgetter (<a href="https://www.brennancenter.org/media/15340/download/bcj-167_business_of_military_ai_final.pdf?inline=1">brennancenter.org</a>). · <strong>UBS Billionaire Ambitions Report</strong> (3. december 2026) via AP og QUE.com: 3.302 milliardærer, 19,7 billioner dollar, 440 »moonshot«-formuer. · <strong>Yahoo Finance/GuruFocus</strong> (4. december 2026): Musks 515 mio. dollar i valgdonationer og Paxton-nederlaget i Texas. · <strong>Wikipedia »Twelve-Day War«</strong> og <strong>CBS News’ Iran-liveblog</strong> (nov.–dec. 2026): krigsforløbet, Starlink-episoden og »krigsbytte«-påstanden fra Teheran — sidstnævnte er en iransk påstand og er mærket som sådan.</p>

      <p class="kilder">Forskningsgrundlaget er <strong>Kraus, Piff &amp; Keltner: »Social Class as Culture«</strong> (Current Directions in Psychological Science, 2011), Piffs og Keltners eksperimenter gennemgået i <strong>Association for Psychological Science</strong> (2011), <strong>Greater Good Science Center</strong> (2015) og <strong>RealClearScience</strong> (2015). Undersøgelserne er primært amerikanske og gennemført med deltagere fra middelklassen, ikke milliardærer — konklusionerne er brugt som adfærdsforskning, ikke som domme over enkeltpersoner. Pressefotos er krediteret enkeltvis; ingen ordrette citater fra video eller lyd er gengivet — korte formuleringer som »hummus« og »største dag nogensinde« er oversat og parafraseret med kildeangivelse.</p>
      <div class="metode-note" style="border:1px solid #d5d5d5; padding:14px 18px; margin:28px 0 0; font-size:.75em;">
      <p><em>Kronik. Skrevet i første person på baggrund af dokumenterede hændelser: Musk og Netanyahus live-samtaler på X (september og november 2023), Rogan-udsendelsen 1. november 2023, X’ rekordfejring under angrebene på Iran 28. februar–1. marts 2026, Metas aktiestruktur (oktober–december 2026) og forsvarskontrakterne i foråret 2026. Redaktionen har ikke kunnet verificere en enkeltstående, nylig livestream, hvor Musk skulle grine mellem mennesker fra Israel og Iran; beskrivelsen i kronikken bygger derfor på de dokumenterede tilfælde af live-sendinger og latter midt i krige, der berører netop israelere og iranere. Kanalpåstande — iransk »krigsbytte« med Starlink, Musks deltagelse i et privat statslederopkald — er gengivet som påstande med kilde. Alle tal er offentligt rapporterede; tallene for formuer er realtidsestimater og kan svinge.</em></p>
      </div>
    </div>'''


def main():
    src = open(SRC, encoding='utf-8').read()

    # 1) Head
    h0 = src.index('<head>')
    h1 = src.index('</head>') + len('</head>')
    s = src[:h0] + NEW_HEAD + src[h1:]

    # 2) Ticker
    t0 = s.index('<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">')
    t1 = s.index('</div></div>', t0) + len('</div></div>')
    lines = ['<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">']
    for slug, title in TICKER_ITEMS:
        lines.append('    <a href="../articles/%s.html">%s — Jonas Håkansson</a>' % (slug, title))
    lines.append('  </div></div>')
    ticker = '\n'.join(lines)
    s = s[:t0] + ticker + s[t1:]

    # 3) Meta-blok (share-knapper m.m.) kopieres fra skabelonen; læsetid rettes
    m0 = s.index('<div class="article-meta">')
    m1s = s.index('share-row')
    m1 = s.index('        </div>\n      </div>', m1s) + len('        </div>\n      </div>')
    meta = s[m0:m1]
    meta = meta.replace('12 min', '20 min')

    # 4) Article-blok
    a0 = s.index('<article lang="da">')
    a1 = s.index('</article>') + len('</article>')
    article = '<article lang="da">\n' + BODY.replace('@@META@@', meta) + '\n  </article>'
    s = s[:a0] + article + s[a1:]

    # 5) Cache-bump: alt, hvad skabelonen arvede fra Daly-cyklen, får ny version
    s = s.replace('?v=20261215b', V)

    open(DST, 'w', encoding='utf-8').write(s)
    print('SKREVET:', DST, len(s), 'bytes')


if __name__ == '__main__':
    main()
