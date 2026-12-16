#!/usr/bin/env python3
# Bygger john-daly-portraet-2026.html ud fra joe-kent-skabelonen:
# head genopbygges med Daly-værdier, ticker opdateres, article-blokken skrives
# om, og chrome + footer + scripts splices verbatim fra skabelonen.
# Kør: python3 tools/byg-daly-artikel.py

import re

SRC = 'nordlysco-deploy/articles/joe-kent-havana-syndrom-hustru-2026.html'
DST = 'nordlysco-deploy/articles/john-daly-portraet-2026.html'
IMG = '../assets/img/john-daly-portraet-2026/'
V = '?v=20261215b'

T = 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'
DESC = ('John Daly vandt PGA Championship 1991 som niende reserve og The Open i 1995 — og blev '
        'golfens største persona: mulle, Diet Coke, cigaretter og drives i orbit. Portrættet af '
        'Wild Thing, der aldrig lod sig tæmme.')
OGDESC = ('Mullet, Diet Coke, cigaretter og drives i orbit. John Daly vandt to majors, tabte '
          'omkring 50 millioner dollar på spil — og blev den figur, golfen ikke kunne holde op '
          'med at se på.')
TWDESC = ('To majors, fire ægteskaber, omkring 50 millioner dollar tabt på spil. Portrættet af '
          'John Daly — golfens Wild Thing, der gjorde sin persona til en karriere.')
DEK = ('Niende reserve, natkørsel fra Memphis og en pokal fejret i en McDonald’s-limo. John Daly '
       'vandt to majors på fire år, tabte omkring 50 millioner dollar på spil og blev afvist af '
       'golfens etablissement — og af ingen andre end sig selv. Portrættet af den figur, der '
       'blev større end sit cv.')

NEW_HEAD = '''<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>''' + T + ''' — Nordlys &amp; Co.</title>
<meta name="description" content="''' + DESC + '''">
<link rel="canonical" href="https://nordlysco.dk/articles/john-daly-portraet-2026.html">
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
<meta property="og:url" content="https://nordlysco.dk/articles/john-daly-portraet-2026.html">
<meta property="og:image" content="https://nordlysco.dk/assets/img/john-daly-portraet-2026/delekort-1200x630.jpg?v=20261215b">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AI-genereret delekort: sølvbæger, driver og golfbold">
<meta property="article:published_time" content="2026-12-15T19:00:00+01:00">
<meta property="article:section" content="Kultur · Portræt">
<meta name="author" content="Jonas Håkansson">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="''' + T + '''">
<meta name="twitter:description" content="''' + TWDESC + '''">
<meta name="twitter:image" content="https://nordlysco.dk/assets/img/john-daly-portraet-2026/delekort-1200x630.jpg?v=20261215b">
<meta name="twitter:image:alt" content="AI-genereret delekort: sølvbæger, driver og golfbold">
<script type="application/ld+json" data-delemeta="newsarticle">{"@context": "https://schema.org", "@type": "NewsArticle", "headline": "''' + T + '''", "description": "''' + DESC + '''", "inLanguage": "da-DK", "datePublished": "2026-12-15T19:00:00+01:00", "dateModified": "2026-12-15T19:00:00+01:00", "author": {"@type": "Person", "name": "Jonas Håkansson", "jobTitle": "Ansvarshavende redaktør", "url": "https://nordlysco.dk/about.html#masthead", "sameAs": ["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449"]}, "publisher": {"@type": "Organization", "name": "Nordlys & Co.", "url": "https://nordlysco.dk", "sameAs": ["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449", "https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder"], "logo": {"@type": "ImageObject", "url": "https://nordlysco.dk/assets/img/icon-512.png?v=20261215b"}}, "mainEntityOfPage": "https://nordlysco.dk/articles/john-daly-portraet-2026.html", "image": ["https://nordlysco.dk/assets/img/john-daly-portraet-2026/delekort-1200x630.jpg?v=20261215b", "https://nordlysco.dk/assets/img/john-daly-portraet-2026/hero-wanamaker-1991.jpg?v=20261215b"], "articleSection": "Kultur · Portræt", "about": [{"@type": "Thing", "name": "John Daly"}, {"@type": "Thing", "name": "golf"}, {"@type": "Thing", "name": "PGA Tour Champions"}], "keywords": "John Daly, golf, PGA Championship 1991, The Open 1995, St. Andrews, Crooked Stick, grip it and rip it, Wild Thing, persona, PGA Tour Champions, Loudmouth, Costantino Rocca, portræt", "citation": "Associated Press og NBC Sports (12.–13. september 2025); ESPN 30 for 30 »Hit It Hard« (2016); Sean Hannity-interview, 19. november 2026", "isAccessibleForFree": true}</script>
<!-- delemeta:slut -->

<link rel="manifest" href="../site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="The Nordlys Dispatch — RSS" href="../rss.xml">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"NewsMediaOrganization","name":"Nordlys & Co.","url":"https://nordlysco.dk",
"logo":"https://nordlysco.dk/assets/img/icon-512.png?v=20261215b","description":"Uafhængige nordiske nyheder og analyser om politik, samfund, teknologi og klima.",
"sameAs":["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449","https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder"],"publishingPrinciples":"https://nordlysco.dk/standards.html","masthead":"https://nordlysco.dk/about.html",
"address":{"@type":"PostalAddress","addressLocality":"København","addressCountry":"DK"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
{"@type":"ListItem","position":1,"name":"Nordlys & Co.","item":"https://nordlysco.dk/"},
{"@type":"ListItem","position":2,"name":"Kultur","item":"https://nordlysco.dk/emne-kultur.html"},
{"@type":"ListItem","position":3,"name":"''' + T + '''","item":"https://nordlysco.dk/articles/john-daly-portraet-2026.html"}
]}
</script>
<meta name="google-site-verification" content="5IRx5OGDKyK9kJJcadGbdQg6pq0AYjsBXZ_C3ygwN_Y">
<script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="2345dafc-4c29-430e-9f88-67b090e5da22" data-blockingmode="auto" data-culture="DA" type="text/javascript"></script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6886037267057484" crossorigin="anonymous"></script>
<link rel="stylesheet" href="../assets/css/styles.css?v=20261214a">
<link rel="icon" type="image/png" sizes="32x32" href="../assets/img/nordlys-icon-32-2026.png?v=20261214a">
<link rel="apple-touch-icon" sizes="180x180" href="../assets/img/nordlys-apple-2026.png?v=20261214a">
<style>.ticker{background:#f2c53d!important;color:#172337!important}.ticker .ticker-label{background:#dcae23!important;color:#172337!important}.ticker .ticker-track a{color:#172337!important}
figure.article-hero img{display:block;width:100%;height:auto!important;aspect-ratio:auto!important;object-fit:contain!important}
.article-body figure.inline-fig{margin:1.75rem 0;border:1px solid var(--line,#e2ddd3);background:#faf8f3;border-radius:.32rem;overflow:hidden}
.article-body figure.inline-fig img{display:block;width:100%;height:auto}
.article-body figure.inline-fig figcaption{padding:.7rem .95rem;font-size:.78rem;line-height:1.5;color:var(--muted,#5a6472)}
</style>
<link rel="stylesheet" href="../assets/css/broadsheet.css?v=20261214a">
</head>'''

TICKER_ITEMS = [
    ('john-daly-portraet-2026', T),
    ('joe-kent-havana-syndrom-hustru-2026', 'Et skjult våben mod hustruen? Havana-syndromet er tilbage i Washington'),
    ('g20-florida-chips-putin-2026', 'Motorer som generatorer og chips fra regnemaskiner: Ruslands krigsøkonomi under G20'),
    ('anthropic-model-7-sikkerhedsstop-2026', 'Model 7 krydsede Anthropics sikkerhedstråd: selskabet tør ikke love at fange en løbsk kopi'),
    ('nate-soares-90-pct-udryddelse-2026', '»Over 90 pct. risiko for, at det dræber os alle«: Nate Soares’ varsel fra The Diary Of A CEO'),
]

BODY = '''    <nav aria-label="Brødkrumme" style="font-size:.7rem;color:var(--muted);margin-bottom:.6rem"><a href="../index.html">Nordlys &amp; Co.</a> › Kultur · Portræt</nav>

    <div class="article-head">
      <span class="kicker">Kultur · Portræt</span>
      <h1>''' + T + '''</h1>
      <p class="article-dek">''' + DEK + '''</p>
      @@META@@
    </div>
    <figure class="article-hero">
      <img src="''' + IMG + '''hero-wanamaker-1991.jpg''' + V + '''" width="1500" height="1105" alt="En 25-årig John Daly med mullethår holder Wanamaker-pokalen efter sejren ved PGA Championship på Crooked Stick i august 1991">
      <figcaption>John Daly, 25 år, med Wanamaker-pokalen efter sejren ved PGA Championship på Crooked Stick i august 1991 — hans første sejr på PGA Touren, vundet som niende reserve. Foto: Getty Images.</figcaption>
    </figure>
    <div class="article-body">
      <p><strong>SIOUX FALLS, SOUTH DAKOTA.</strong> Den 12. september 2025 gik John Daly op til et par 5-hul på Minnehaha Country Club og brugte 19 slag på at få bolden i hullet. Syv bolde forsvandt i vandet. Scoren slog rekorden på PGA Tour Champions med tre slag, runden endte på 88 — ni slag værre end nogen anden i feltet — og historien gik verden rundt. Sådan havde det altid været med John Daly: selv hans katastrofer var større end alle andres.</p>

      <p>I snart 40 år har golfens mest utæmmelige spiller været mere figur end sportsmand. En persona så stærk, at den overlevede fire ægteskaber, afvænninger, spillegæld i millionklassen og en karriere, der ifølge golfens egne regler burde have været forbi for længst. Det her er portrættet af manden, der greb bolden og flænsede den — »grip it and rip it« — og af den figur, der blev hans livsværk.</p>

      <h2>Natten, der skabte Wild Thing</h2>

      <p>Den 8. august 1991 satte John Daly sig ind i sin bil i Memphis og kørte de cirka 1.000 kilometer mod nord. Han var nummer ni — den sidste — på reservelisten til PGA Championship på Crooked Stick Golf Club i Indiana, og otte spillere før ham havde meldt afbud. Blandt dem den forsvarende mester Nick Price, hvis kone var ved at føde. Daly var 25 år, berygtet på de amerikanske minitours for sit temperament og sin whisky, og uden en eneste sejr på PGA Touren. Han ankom ved midnatstid, sov et par timer og gik ud til en første runde på en bane, han aldrig havde set.</p>

      <p>Med caddien Jeff »Squeaky« Medlin — Prices faste mand, der havde gået banen fire dage i træk og nu blev Dalys øjne — begyndte han at sende bolden over Pete Dyes forhindringer, som ingen andre kunne flyve over. Runderne lød 69-67-69-71. Han vandt med tre slag på Bruce Lietzke, inkasserede 230.000 dollar og kåringen som årets rookie, og fejrede det med at køre i limousine til McDonald’s. Samme dag var tilskueren Thomas Weaver blevet dræbt af et lyn på banen; Daly donerede med det samme 30.000 dollar til en fond for Weavers to døtre.</p>

      <p>Sådan blev »Wild Thing« født — ikke bare som øgenavn, men som figur. TV-kanalen TBS havde for første gang sendt de to første runder af en major-turnering, og hele Amerika så den fyldige knægt fra Arkansas med mullethåret, cigaretterne og drives, der sendte bolden i kredsløb. Hemmeligheden, sagde han, var at »grip it and rip it« — gribe den og flænse den. Sætningen gik ind i golfens folklore.</p>

      <h2>Manden, der ikke hørte til</h2>

      <p>John Daly voksede op i Dardanelle i Arkansas, var teenager, da han begyndte at vinde delstatsmesterskaber, og fik et golfstipendium til University of Arkansas. I 1987 droppede han ud og blev professionel — finansieret af 300 dollar, han havde lånt af sin mor, og af turneringssejre for småpenge på minitours. Han spillede med en flaske whiskey i bagvognen, smadrede et hotelværelse i Sydafrika i 1990, og lignede på ingen måde sportens mænd i blazer.</p>

      <p>Det var netop pointen. Golf er en sport af klubber, etikette og blå blodler; Daly var arbejderklassens id — mullethår, fastfood, en åben pakke cigaretter og en Diet Coke i baglommen, ofte i bukser så spraglede, at de senere blev et varemærke i sig selv (samarbejdet med Loudmouth Golf). Og han havde det, alle kunne se: »Long John« — længden. Han toppede PGA Tourens driving-distance-liste 11 gange og var i 1997 den første med et sæsongennemsnit over 300 yards.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''diet-coke-1999.jpg''' + V + '''" width="962" height="1192" alt="John Daly i 1999 med en flaske Diet Coke i hånden, mens han spadserer mellem tilskuerne">
        <figcaption>Personaen i ét billede: John Daly under træningen før US Open i 1999 — kolabottle i handsken, mulle i vinden og et galleri, der fulgte hver bevægelse. Foto: Daily Mail.</figcaption>
      </figure>

      <h2>Faldet</h2>

      <p>Sejren i 1991 gav omkring 10 millioner dollar i sponsorater og en femårig fritagelse på touren. Den gav også en scene, han ikke kunne styre. Daly blev diskvalificeret fra to internationale turneringer på grund af scorekort-procedure, blev sigtet for overfald på sin anden kone, Bettye, ved en julefest i Denver — sigtelsen blev ned til chikane, og han gik i sin første afvænning — og blev suspenderet i tre måneder af tourens kommissær, Deane Beman, efter at have forladt en turnering på Kapalua midt i det hele. Reebok droppede ham, da drukket tog til igen.</p>

      <p>Værst gik det med spillebordet. I sin selvbiografi fra 2006, »My Life In and Out of the Rough«, satte Daly — efter at have gennemgået sine egne skatteregnskaber — sine tab til mellem 50 og 60 millioner dollar over cirka tolv år. I ESPN-dokumentaren »Hit It Hard« (2016) lød regnestykket endnu vildere: omkring 98 millioner tabt, 45 millioner vundet. Det mest berømte eksempel kom i 2005, hvor han tabte en omspilsfinale til Tiger Woods, strøg til Las Vegas med sin andenpræmie på 750.000 dollar — og tabte 1,65 millioner på spilleautomater på fem timer.</p>

      <p>Forbillederne for katastroferne var lige så store som triumferne. Ved Bay Hill i 1998 lavede han 18 slag på et enkelt hul — seks 3-woods i vandet i træk — og ved Australian Open i 2011 sendte han seks bolde i søen på det 11. hul, inden han udgik. Det hørte med til figuren: Daly kunne vinde en major som niende reserve og lave sportens værste hul på samme sæson. Galleriet elskede ham for begge dele.</p>

      <p>Fire ægteskaber endte i skilsmisse. Der var ophold på Betty Ford-klinikken, depressioner og en periode, hvor han i Sports Illustrated i marts 2001 kaldte sig »tourens glemte mand« — fravalgt af sponsorerne, men aldrig af galleriet. Og så var der væddemålene, der kun kunne ske for ham: kollegaen Fuzzy Zoeller satsede 150.000 dollar på, at Daly ikke ville leve til sin 50-års fødselsdag. Daly vandt ved at overleve — og fejrede fødselsdagen i 2016 med at indkassere.</p>

      <h2>Genkomsten på St. Andrews</h2>

      <p>Sommeren 1995 var Dalys sidste store øjeblik. Old Course på St. Andrews med de brede fairways var skræddersyet til hans spil, og efter fire runder i 67-71-73-71 delte han førstepladsen i 6 under par med italienske Costantino Rocca. Rocca havde tvunget omspillet med et putt fra den såkaldte Valley of Sin på 18. hul — et af mesterskabernes mest berømte slag. I det fire huller lange omspil brød Rocca sammen med en triple bogey på tredje playoff-hul, og Daly stod med den såkaldte Claret Jug.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''swilken-1995.jpg''' + V + '''" width="472" height="612" alt="John Daly sidder på muren ved Swilken Bridge med Claret Jug efter sejren ved The Open 1995">
        <figcaption>Morgenen efter sejren ved The Open 1995: John Daly med pokalen ved Swilken Bridge på St. Andrews. Fire år efter triumfen som niende reserve var han mester i golfens ældste turnering. Foto: Getty Images.</figcaption>
      </figure>

      <div class="karriere-i-tal" style="border:1px solid #c9b26e; background:#fbf8f0; padding:18px 22px; margin:2rem 0; border-radius:.32rem;">
        <h2 style="margin-top:0">Karrieren i tal</h2>
        <p><strong>Født</strong> 28. april 1966 i Dardanelle, Arkansas. <strong>Professionel</strong> i 1987. <strong>Fem sejre på PGA Touren</strong>, heraf to majors: PGA Championship 1991 (som niende reserve) og The Open 1995 (omspil mod Costantino Rocca).</p>
        <p><strong>Driving distance:</strong> nr. 1 på touren 11 gange; første sæsongennemsnit over 300 yards i 1997. <strong>Fire ægteskaber</strong>, fire skilsmisser; sønnen John Daly II fik debut på PGA Touren ved Puerto Rico Open i 2026.</p>
        <p><strong>Spil:</strong> egne overslag på 50–60 millioner dollar i tab (2006), 55–57 millioner ifølge gennemgang af skatteregnskaber (2014). <strong>Helbred:</strong> blærekræft konstateret i 2020, 16 operationer på fire år — senest en håndoperation i januar 2025. <strong>Seniorkarriere:</strong> én sejr på PGA Tour Champions (Insperity Invitational 2017) og tourens rekord for højeste score på ét hul — 19 slag i 2025.</p>
      </div>

      <h2>Personaen som forretning</h2>

      <p>Det var personaen, der betalte regningerne — og personaen, der brændte dem af. Daly skrev to bøger: »Grip It and Rip It« (1992) og selvbiografien (2006). Han indspillede tre album, det seneste med Willie Nelson på gæstelisten, turnerede med Hooters-logoet på brystet og lod sig portrættere i ESPNs »30 for 30: Hit It Hard« (2016), hvor han som altid var ærligere, end godt var. Tallene chokerede seerne: mere tabt på spil end nogen anden golfspiller i historien har tjent på banen.</p>

      <p>Men seerne elskede ham netop for det. I en sport, der belønner disciplin, var Daly kaosset, folk genkendte fra deres eget liv. Han solgte ikke drømmen om det perfekte slag — han solgte retten til at ramme ved siden af og stadig være elsket.</p>

      <h2>Halvtreds, tres — og stadig Wild Thing</h2>

      <p>John Daly fyldte 60 år i april 2026 og spiller stadig på PGA Tour Champions. Sæsonen 2026 har været som resten af karrieren: et udgået efter tre huller ved Insperity Invitational i maj — på samme bane, hvor hans eneste seniortriumf faldt i 2017 — og en 21.-plads ved Hoag Classic som bedste resultat. I juli spillede han Kaulig Companies PGA Championship på Firestone. Ved sin side i kulissen: sønnen John Daly II, der fik debut på PGA Touren ved Puerto Rico Open tidligere på året.</p>

      <figure class="inline-fig">
        <img src="''' + IMG + '''wild-pants-2025.jpg''' + V + '''" width="720" height="405" alt="John Daly i spraglede bukser og hvidt skæg slår et drive foran et galleri med mobiltelefoner">
        <figcaption>Den 59-årige John Daly under Kaulig Companies Championship i 2025 — spraglede bukser, hvidt skæg og et galleri, der filmer hvert slag. Personaen er intakt. Foto: Sports Illustrated.</figcaption>
      </figure>

      <p>I et interview med Sean Hannity i november 2026 fortalte Daly, at han har lagt whiskeyen på hylden, at troen spiller en stadig større rolle, og at kæresten gennem mere end 20 år, Anna Cladakis, fik ham på ret køl. Han spiller stadig — nu på 25 dollars-automaterne, som han siger. Og han fortryder ifølge sig selv ikke spilleårene: det var dumt, men det var hans eget, og han er kommet videre.</p>

      <h2>Karrieren som persona</h2>

      <p>Regn efter: fem sejre på PGA Touren. Tiger Woods har 82. Men da Daly i 2025 lavede en 19’er på ét hul, gik historien kloden rundt — ikke på grund af scoren, men på grund af navnet. Det er pointen med dette portræt: John Dalys karriere <em>var</em> personaen. Den var ikke en rolle, han spillede for at sælge bukser og cola; den var ham — det samme ustyrlige, der gjorde ham til mester som 25-årig, tømte hans konto og holdt ham på banen længe efter, at resultaterne burde have sendt ham hjem.</p>

      <p>Golfen har altid solgt præcision og kontrol. Daly solgte det modsatte — og blev netop derfor den figur, sporten ikke kunne holde op med at se på. »Grip it and rip it.« Han greb den. Og han flænsede den.</p>

      <hr>
      <h2>Kilder og dokumentation</h2>

      <p class="kilder"><strong>Associated Press / NBC Sports / The Star</strong> (12.–13. september 2025): 19’eren på det 12. hul ved Sanford International og rekorden på PGA Tour Champions (<a href="https://www.nbcsports.com/golf/news/john-daly-cards-19-on-a-single-hole-during-first-round-of-pga-tour-champions-event">NBC Sports</a>). · <strong>The Guardian</strong> (13. september 2025): samme runde og Dalys senkarriere (<a href="https://theguardian.com/sport/2025/sep/13/golf-john-daly-record-19-single-hole-pga-tour-champions">theguardian.com</a>). · <strong>Golflink og Sky Sports</strong>: sejren ved PGA Championship 1991 — niende reserve, natkørslen fra Memphis, caddien Jeff »Squeaky« Medlin og donationen til Thomas Weavers døtre (<a href="https://www.golflink.com/tour-golf/pga-championship-stories-john-dalys-unbelievable-1991-win">golflink.com</a>, <a href="https://www.skysports.com/golf/news/12176/10569997/john-dalys-pga-championship-victory-at-crooked-stick-25-years-on">skysports.com</a>). · <strong>Barstool Sports og Encyclopedia.com</strong>: The Open 1995 — Roccas putt fra Valley of Sin, fire hullers omspil og Claret Jug (<a href="https://www.barstoolsports.com/blog/3425874/on-this-date-in-sports-july-23-1995-daly-wins-the-open">barstoolsports.com</a>). · <strong>ESPN 30 for 30 »Hit It Hard«</strong> (2016) og <strong>USA TODAY Sports</strong> (2. november 2016): gamblingopgørelsen — cirka 98 millioner dollar tabt og 45 vundet (<a href="https://www.usatoday.com/story/sports/ftw/2016/11/02/john-daly-reveals-the-staggering-amount-of-money-he-lost-gambling/93184698/">usatoday.com</a>). · <strong>SB Nation</strong> (29. maj 2014) og <strong>Graham Bensinger</strong>: 55–57 millioner dollar i tab efter gennemgang af skatteregnskaber (<a href="https://www.sbnation.com/golf/2014/5/29/5761588/john-daly-gambling-addiction-55-million-in-losses">sbnation.com</a>). · <strong>ESPN</strong> (21. marts 2025): håndoperationen — 16 operationer på fire år (<a href="https://www.espn.com/golf/story/_/id/44344867/john-daly-calls-recovery-hand-surgery-little-brutal">espn.com</a>). · <strong>The Mirror US og EssentiallySports</strong> (9.–11. maj 2026): udgåelsen af Insperity Invitational efter tre huller, sæsonen 2026 og sønnens PGA Tour-debut. · <strong>Gameday Chatter / Yahoo Sports</strong> (19. november 2026): Sean Hannity-interviewet med Daly og Anna Cladakis — whiskeyen, troen og de fortsatte spil (<a href="https://sports.yahoo.com/articles/john-daly-still-gambling-even-033834192.html">sports.yahoo.com</a>). · <strong>Daily Mail</strong> (2022) og <strong>Daily Star</strong>: bane-diettet — cigaretter og Diet Coke (<a href="https://www.dailymail.com/sport/golf/article-10836241/Nothing-cigarettes-Coke-M-Ms-John-Dalys-INSANE-course-diet-PGA-championship.html">dailymail.com</a>). · <strong>John Daly med John Andrisani</strong>: »Grip It and Rip It« (HarperCollins, 1992); <strong>John Daly</strong>: »My Life In and Out of the Rough« (2006). · <strong>Sports Illustrated</strong> (marts 2001): »tourens glemte mand«.</p>

      <p class="kilder">Dette er et portræt bygget på åbne pressekilder. Tal for spillegæld og helbred stammer fra Dalys egne, ikke-reviderede opgørelser og er mærket som sådanne. Der gengives ingen ordrette citater fra interview i fuld længde; korte oversatte formuleringer — som »grip it and rip it« og »tourens glemte mand« — er gengivet som parafrase eller oversættelse med kildeangivelse. Pressefotos er krediteret enkeltvis.</p>
      <div class="metode-note" style="border:1px solid #d5d5d5; padding:14px 18px; margin:28px 0 0; font-size:.75em;">
      <p><em>Portræt. Skrevet i tredje person på baggrund af reportager fra Associated Press, NBC Sports, The Guardian, Sky Sports, ESPN, USA TODAY Sports, SB Nation, Daily Mail og Gameday Chatter, krydstjekket mod Dalys egne udsagn i selvbiografien (2006), ESPN-dokumentaren »Hit It Hard« (2016) og Hannity-interviewet (19. november 2026). Tallene for spillegæld er Dalys egne overslag og ikke reviderede regnskaber. Ingen ordrette citater fra interview eller videoværker er gengivet.</em></p>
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

    # 3) Meta-blok (share-knapper m.m.) kopieres verbatim fra skabelonen
    m0 = s.index('<div class="article-meta">')
    m1s = s.index('share-row')
    m1 = s.index('        </div>\n      </div>', m1s) + len('        </div>\n      </div>')
    meta = s[m0:m1]  # 12 min læsning fra skabelonen passer til den færdige tekst

    # 4) Article-blok
    a0 = s.index('<article lang="da">')
    a1 = s.index('</article>') + len('</article>')
    article = '<article lang="da">\n' + BODY.replace('@@META@@', meta) + '\n  </article>'
    s = s[:a0] + article + s[a1:]

    # 5) ?v-bump på de JS-filer, der ændres i denne omgang
    for js in ['articles-index.js', 'edition-data.js', 'meta-artikler.js']:
        s = s.replace(js + '?v=20261215a', js + V)

    open(DST, 'w', encoding='utf-8').write(s)
    print('SKREVET:', DST, len(s), 'bytes')


if __name__ == '__main__':
    main()
