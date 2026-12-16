#!/usr/bin/env python3
# Wiring del 2: sprog-mirakler-2026.js — ARTIKLER (da/sv/en/no), KURATERET
# (sv/en/no, fulde brødtekster 1:1) og NORDLYS_KAT (Kultur, Portræt).
# join-separatoren skrives med chr(92)+'n' — se logbogens lektion.

T = 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'
NL = chr(92) + 'n'  # JS \n i .join('...')

DEK_DA = ('Niende reserve, natkørsel fra Memphis og en pokal fejret i en McDonald’s-limo. John Daly '
          'vandt to majors på fire år, tabte omkring 50 millioner dollar på spil og blev afvist af '
          'golfens etablissement — og af ingen andre end sig selv. Portrættet af den figur, der '
          'blev større end sit cv.')
DEK_SV = ('Nionde reserv, nattkörning från Memphis och en pokal firad i en McDonald’s-limo. John Daly '
          'vann två majors på fyra år, förlorade omkring 50 miljoner dollar på spel och blev avvisad '
          'av golfens etablissemang — och av ingen utom sig själv. Porträttet av den gestalt som '
          'blev större än sitt cv.')
DEK_EN = ('The ninth alternate, an overnight drive from Memphis and a trophy celebrated in a '
          'McDonald’s limo. John Daly won two majors in four years, lost around 50 million dollars '
          'gambling and was rejected by golf’s establishment — and by no one but himself. The '
          'portrait of a figure bigger than his résumé.')
DEK_NO = ('Niende reserve, nattkjøring fra Memphis og en pokal feiret i en McDonald’s-limo. John Daly '
          'vant to majors på fire år, tapte rundt 50 millioner dollar på spill og ble avvist av '
          'golfens etablissement — og av ingen andre enn seg selv. Portrettet av figuren som ble '
          'større enn cv-en.')

IMG = '../assets/img/john-daly-portraet-2026/'
V = '?v=20261215b'

def fig(fil, w, h, alt, cap):
    return [
        '<figure class="inline-fig">',
        '<img src="' + IMG + fil + V + '" width="' + w + '" height="' + h + '" alt="' + alt + '">',
        '<figcaption>' + cap + '</figcaption>',
        '</figure>',
    ]

def box(lang):
    if lang == 'sv':
        return [
            '<div class="karriere-i-tal" style="border:1px solid #c9b26e; background:#fbf8f0; padding:18px 22px; margin:2rem 0; border-radius:.32rem;">',
            '<h2 style="margin-top:0">Karriären i siffror</h2>',
            '<p><strong>Född</strong> 28 april 1966 i Dardanelle, Arkansas. <strong>Proffs</strong> 1987. <strong>Fem segrar på PGA Touren</strong>, varav två majors: PGA Championship 1991 (som nionde reserv) och The Open 1995 (omspel mot Costantino Rocca).</p>',
            '<p><strong>Driving distance:</strong> etta på touren 11 gånger; första säsongsgenomsnittet över 300 yards 1997. <strong>Fyra äktenskap</strong>, fyra skilsmässor; sonen John Daly II debuterade på PGA Touren vid Puerto Rico Open 2026.</p>',
            '<p><strong>Spel:</strong> egna uppskattningar på 50–60 miljoner dollar i förluster (2006), 55–57 miljoner enligt genomgång av skattedeklarationer (2014). <strong>Hälsa:</strong> blåscancer konstaterad 2020, 16 operationer på fyra år — senast en handoperation i januari 2025. <strong>Seniorkarriär:</strong> en seger på PGA Tour Champions (Insperity Invitational 2017) och tourens rekord för högsta score på ett hål — 19 slag 2025.</p>',
            '</div>',
        ]
    if lang == 'en':
        return [
            '<div class="karriere-i-tal" style="border:1px solid #c9b26e; background:#fbf8f0; padding:18px 22px; margin:2rem 0; border-radius:.32rem;">',
            '<h2 style="margin-top:0">The career in numbers</h2>',
            '<p><strong>Born</strong> 28 April 1966 in Dardanelle, Arkansas. <strong>Turned pro</strong> in 1987. <strong>Five PGA Tour wins</strong>, including two majors: the 1991 PGA Championship (as the ninth alternate) and the 1995 Open (playoff against Costantino Rocca).</p>',
            '<p><strong>Driving distance:</strong> No. 1 on tour 11 times; first season average above 300 yards in 1997. <strong>Four marriages</strong>, four divorces; son John Daly II made his PGA Tour debut at the Puerto Rico Open in 2026.</p>',
            '<p><strong>Gambling:</strong> own estimates of 50–60 million dollars in losses (2006), 55–57 million according to a review of his tax returns (2014). <strong>Health:</strong> bladder cancer diagnosed in 2020, 16 surgeries in four years — most recently hand surgery in January 2025. <strong>Senior career:</strong> one PGA Tour Champions win (the 2017 Insperity Invitational) and the tour record for the highest single-hole score — 19 strokes in 2025.</p>',
            '</div>',
        ]
    return [
        '<div class="karriere-i-tal" style="border:1px solid #c9b26e; background:#fbf8f0; padding:18px 22px; margin:2rem 0; border-radius:.32rem;">',
        '<h2 style="margin-top:0">Karrieren i tall</h2>',
        '<p><strong>Født</strong> 28. april 1966 i Dardanelle, Arkansas. <strong>Profesjonell</strong> i 1987. <strong>Fem seire på PGA-touren</strong>, deriblant to majors: PGA Championship 1991 (som niende reserve) og The Open 1995 (omspill mot Costantino Rocca).</p>',
        '<p><strong>Driving distance:</strong> nummer én på touren 11 ganger; første sesongsnitt over 300 yards i 1997. <strong>Fire ekteskap</strong>, fire skilsmisser; sønnen John Daly II debuterte på PGA-touren ved Puerto Rico Open i 2026.</p>',
        '<p><strong>Spill:</strong> egne anslag på 50–60 millioner dollar i tap (2006), 55–57 millioner ifølge gjennomgang av selvangivelsene (2014). <strong>Helse:</strong> blærekreft påvist i 2020, 16 operasjoner på fire år — sist en håndoperasjon i januar 2025. <strong>Seniorkarriere:</strong> én seier på PGA Tour Champions (Insperity Invitational 2017) og tourens rekord for høyeste score på ett hull — 19 slag i 2025.</p>',
        '</div>',
    ]

def kilder(lang):
    if lang == 'sv':
        return [
            '<p class="kilder"><strong>Associated Press / NBC Sports / The Star</strong> (12.–13 september 2025): 19:an på det 12:e hålet vid Sanford International och rekordet på PGA Tour Champions (<a href="https://www.nbcsports.com/golf/news/john-daly-cards-19-on-a-single-hole-during-first-round-of-pga-tour-champions-event">NBC Sports</a>). · <strong>The Guardian</strong> (13 september 2025): samma runda och Dalys senkarriär (<a href="https://theguardian.com/sport/2025/sep/13/golf-john-daly-record-19-single-hole-pga-tour-champions">theguardian.com</a>). · <strong>Golflink och Sky Sports</strong>: segern vid PGA Championship 1991 — nionde reserv, nattkörningen från Memphis, caddien Jeff »Squeaky« Medlin och donationen till Thomas Weavers döttrar (<a href="https://www.golflink.com/tour-golf/pga-championship-stories-john-dalys-unbelievable-1991-win">golflink.com</a>, <a href="https://www.skysports.com/golf/news/12176/10569997/john-dalys-pga-championship-victory-at-crooked-stick-25-years-on">skysports.com</a>). · <strong>Barstool Sports och Encyclopedia.com</strong>: The Open 1995 — Roccas putt från Valley of Sin, fyra håls omspil och Claret Jug (<a href="https://www.barstoolsports.com/blog/3425874/on-this-date-in-sports-july-23-1995-daly-wins-the-open">barstoolsports.com</a>). · <strong>ESPN 30 for 30 »Hit It Hard«</strong> (2016) och <strong>USA TODAY Sports</strong> (2 november 2016): spelskulden — omkring 98 miljoner dollar förlorat och 45 vunnet (<a href="https://www.usatoday.com/story/sports/ftw/2016/11/02/john-daly-reveals-the-staggering-amount-of-money-he-lost-gambling/93184698/">usatoday.com</a>). · <strong>SB Nation</strong> (29 maj 2014) och <strong>Graham Bensinger</strong>: 55–57 miljoner dollar i förluster efter genomgång av skattedeklarationer (<a href="https://www.sbnation.com/golf/2014/5/29/5761588/john-daly-gambling-addiction-55-million-in-losses">sbnation.com</a>). · <strong>ESPN</strong> (21 mars 2025): handoperationen — 16 operationer på fyra år (<a href="https://www.espn.com/golf/story/_/id/44344867/john-daly-calls-recovery-hand-surgery-little-brutal">espn.com</a>). · <strong>The Mirror US och EssentiallySports</strong> (9.–11 maj 2026): utgången ur Insperity Invitational efter tre hål, säsongen 2026 och sonens PGA Tour-debut. · <strong>Gameday Chatter / Yahoo Sports</strong> (19 november 2026): Sean Hannity-intervjun med Daly och Anna Cladakis — whiskeyn, tron och de fortsatta spelen (<a href="https://sports.yahoo.com/articles/john-daly-still-gambling-even-033834192.html">sports.yahoo.com</a>). · <strong>Daily Mail</strong> (2022) och <strong>Daily Star</strong>: ban-dieten — cigaretter och Diet Coke (<a href="https://www.dailymail.com/sport/golf/article-10836241/Nothing-cigarettes-Coke-M-Ms-John-Dalys-INSANE-course-diet-PGA-championship.html">dailymail.com</a>). · <strong>John Daly med John Andrisani</strong>: »Grip It and Rip It« (HarperCollins, 1992); <strong>John Daly</strong>: »My Life In and Out of the Rough« (2006). · <strong>Sports Illustrated</strong> (mars 2001): »tourens glömde man«.</p>',
            '<p class="kilder">Detta är ett porträtt byggt på öppna presskällor. Siffror för spelskulder och hälsa kommer från Dalys egna, oberoende ovisade uppskattningar och är märkta som sådana. Inga ordagranna citat från längre intervjuer återges; korta översatta formuleringar — som »grip it and rip it« och »tourens glömde man« — återges som parafras eller översättning med källangivelse. Pressfoton är krediterade enstaka.</p>',
        ]
    if lang == 'en':
        return [
            '<p class="kilder"><strong>Associated Press / NBC Sports / The Star</strong> (12–13 September 2025): the 19 on the 12th hole at the Sanford International and the PGA Tour Champions record (<a href="https://www.nbcsports.com/golf/news/john-daly-cards-19-on-a-single-hole-during-first-round-of-pga-tour-champions-event">NBC Sports</a>). · <strong>The Guardian</strong> (13 September 2025): the same round and Daly’s late career (<a href="https://theguardian.com/sport/2025/sep/13/golf-john-daly-record-19-single-hole-pga-tour-champions">theguardian.com</a>). · <strong>Golflink and Sky Sports</strong>: the 1991 PGA Championship win — the ninth alternate, the overnight drive from Memphis, caddie Jeff »Squeaky« Medlin and the donation to Thomas Weaver’s daughters (<a href="https://www.golflink.com/tour-golf/pga-championship-stories-john-dalys-unbelievable-1991-win">golflink.com</a>, <a href="https://www.skysports.com/golf/news/12176/10569997/john-dalys-pga-championship-victory-at-crooked-stick-25-years-on">skysports.com</a>). · <strong>Barstool Sports and Encyclopedia.com</strong>: the 1995 Open — Rocca’s putt from the Valley of Sin, the four-hole playoff and the Claret Jug (<a href="https://www.barstoolsports.com/blog/3425874/on-this-date-in-sports-july-23-1995-daly-wins-the-open">barstoolsports.com</a>). · <strong>ESPN’s 30 for 30 »Hit It Hard«</strong> (2016) and <strong>USA TODAY Sports</strong> (2 November 2016): the gambling losses — around 98 million dollars lost and 45 million won (<a href="https://www.usatoday.com/story/sports/ftw/2016/11/02/john-daly-reveals-the-staggering-amount-of-money-he-lost-gambling/93184698/">usatoday.com</a>). · <strong>SB Nation</strong> (29 May 2014) and <strong>Graham Bensinger</strong>: 55–57 million dollars in losses after a review of his tax returns (<a href="https://www.sbnation.com/golf/2014/5/29/5761588/john-daly-gambling-addiction-55-million-in-losses">sbnation.com</a>). · <strong>ESPN</strong> (21 March 2025): the hand surgery — 16 operations in four years (<a href="https://www.espn.com/golf/story/_/id/44344867/john-daly-calls-recovery-hand-surgery-little-brutal">espn.com</a>). · <strong>The Mirror US and EssentiallySports</strong> (9–11 May 2026): the withdrawal from the Insperity Invitational after three holes, the 2026 season and his son’s PGA Tour debut. · <strong>Gameday Chatter / Yahoo Sports</strong> (19 November 2026): the Sean Hannity interview with Daly and Anna Cladakis — the whiskey, the faith and the continued gambling (<a href="https://sports.yahoo.com/articles/john-daly-still-gambling-even-033834192.html">sports.yahoo.com</a>). · <strong>Daily Mail</strong> (2022) and <strong>Daily Star</strong>: the on-course diet — cigarettes and Diet Coke (<a href="https://www.dailymail.com/sport/golf/article-10836241/Nothing-cigarettes-Coke-M-Ms-John-Dalys-INSANE-course-diet-PGA-championship.html">dailymail.com</a>). · <strong>John Daly with John Andrisani</strong>: »Grip It and Rip It« (HarperCollins, 1992); <strong>John Daly</strong>: »My Life In and Out of the Rough« (2006). · <strong>Sports Illustrated</strong> (March 2001): »the tour’s forgotten man«.</p>',
            '<p class="kilder">This is a portrait built on open press sources. Gambling and health figures come from Daly’s own, unaudited estimates and are labelled as such. No verbatim quotes from longer interviews are reproduced; short translated phrases — such as »grip it and rip it« and »the tour’s forgotten man« — are rendered as paraphrase or translation with attribution. Press photos are credited individually.</p>',
        ]
    return [
        '<p class="kilder"><strong>Associated Press / NBC Sports / The Star</strong> (12.–13. september 2025): 19-eren på det 12. hullet ved Sanford International og rekorden på PGA Tour Champions (<a href="https://www.nbcsports.com/golf/news/john-daly-cards-19-on-a-single-hole-during-first-round-of-pga-tour-champions-event">NBC Sports</a>). · <strong>The Guardian</strong> (13. september 2025): samme runde og Dalys senkarriere (<a href="https://theguardian.com/sport/2025/sep/13/golf-john-daly-record-19-single-hole-pga-tour-champions">theguardian.com</a>). · <strong>Golflink og Sky Sports</strong>: seieren ved PGA Championship 1991 — niende reserve, nattkjøringen fra Memphis, caddien Jeff »Squeaky« Medlin og donasjonen til Thomas Weavers døtre (<a href="https://www.golflink.com/tour-golf/pga-championship-stories-john-dalys-unbelievable-1991-win">golflink.com</a>, <a href="https://www.skysports.com/golf/news/12176/10569997/john-dalys-pga-championship-victory-at-crooked-stick-25-years-on">skysports.com</a>). · <strong>Barstool Sports og Encyclopedia.com</strong>: The Open 1995 — Roccas putt fra Valley of Sin, fire hulls omspill og Claret Jug (<a href="https://www.barstoolsports.com/blog/3425874/on-this-date-in-sports-july-23-1995-daly-wins-the-open">barstoolsports.com</a>). · <strong>ESPN 30 for 30 »Hit It Hard«</strong> (2016) og <strong>USA TODAY Sports</strong> (2. november 2016): spillegjelden — rundt 98 millioner dollar tapt og 45 vunnet (<a href="https://www.usatoday.com/story/sports/ftw/2016/11/02/john-daly-reveals-the-staggering-amount-of-money-he-lost-gambling/93184698/">usatoday.com</a>). · <strong>SB Nation</strong> (29. mai 2014) og <strong>Graham Bensinger</strong>: 55–57 millioner dollar i tap etter gjennomgang av selvangivelsene (<a href="https://www.sbnation.com/golf/2014/5/29/5761588/john-daly-gambling-addiction-55-million-in-losses">sbnation.com</a>). · <strong>ESPN</strong> (21. mars 2025): håndoperasjonen — 16 operasjoner på fire år (<a href="https://www.espn.com/golf/story/_/id/44344867/john-daly-calls-recovery-hand-surgery-little-brutal">espn.com</a>). · <strong>The Mirror US og EssentiallySports</strong> (9.–11. mai 2026): utgangen av Insperity Invitational etter tre hull, sesongen 2026 og sønnens PGA Tour-debut. · <strong>Gameday Chatter / Yahoo Sports</strong> (19. november 2026): Sean Hannity-intervjuet med Daly og Anna Cladakis — whiskeyen, troen og det fortsatte spillet (<a href="https://sports.yahoo.com/articles/john-daly-still-gambling-even-033834192.html">sports.yahoo.com</a>). · <strong>Daily Mail</strong> (2022) og <strong>Daily Star</strong>: banedietten — sigaretter og Diet Coke (<a href="https://www.dailymail.com/sport/golf/article-10836241/Nothing-cigarettes-Coke-M-Ms-John-Dalys-INSANE-course-diet-PGA-championship.html">dailymail.com</a>). · <strong>John Daly med John Andrisani</strong>: »Grip It and Rip It« (HarperCollins, 1992); <strong>John Daly</strong>: »My Life In and Out of the Rough« (2006). · <strong>Sports Illustrated</strong> (mars 2001): »tourens glemte mann«.</p>',
        '<p class="kilder">Dette er et portrett bygget på åpne pressekilder. Tall for spillegjeld og helse kommer fra Dalys egne, ureviderte anslag og er merket som slike. Ingen ordrette sitater fra lengre intervjuer gjengis; korte oversatte formuleringer — som »grip it and rip it« og »tourens glemte mann« — gjengis som parafrase eller oversettelse med kildehenvisning. Pressefoto er kreditert enkeltvis.</p>',
    ]

def metode(lang):
    if lang == 'sv':
        return ('<div class="metode-note" style="border:1px solid #d5d5d5; padding:14px 18px; margin:28px 0 0; font-size:.75em;">'
                '<p><em>Porträtt. Skrivet i tredje person utifrån reportage från Associated Press, NBC Sports, The Guardian, Sky Sports, ESPN, USA TODAY Sports, SB Nation, Daily Mail och Gameday Chatter, korskollat mot Dalys egna utsagor i självbiografin (2006), ESPN-dokumentären »Hit It Hard« (2016) och Hannity-intervjun (19 november 2026). Siffrorna för spelskulder är Dalys egna uppskattningar och inte reviderade räkenskaper. Inga ordagranna citat från intervjuer eller videovärk återges.</em></p></div>')
    if lang == 'en':
        return ('<div class="metode-note" style="border:1px solid #d5d5d5; padding:14px 18px; margin:28px 0 0; font-size:.75em;">'
                '<p><em>Portrait. Written in the third person from reporting by Associated Press, NBC Sports, The Guardian, Sky Sports, ESPN, USA TODAY Sports, SB Nation, Daily Mail and Gameday Chatter, cross-checked against Daly’s own accounts in his autobiography (2006), the ESPN documentary »Hit It Hard« (2016) and the Hannity interview (19 November 2026). The gambling figures are Daly’s own estimates, not audited accounts. No verbatim quotes from interviews or video works are reproduced.</em></p></div>')
    return ('<div class="metode-note" style="border:1px solid #d5d5d5; padding:14px 18px; margin:28px 0 0; font-size:.75em;">'
            '<p><em>Portrett. Skrevet i tredje person på grunnlag av reportasjer fra Associated Press, NBC Sports, The Guardian, Sky Sports, ESPN, USA TODAY Sports, SB Nation, Daily Mail og Gameday Chatter, kryssjekket mot Dalys egne utsagn i selvbiografien (2006), ESPN-dokumentaren »Hit It Hard« (2016) og Hannity-intervjuet (19. november 2026). Tallene for spillegjeld er Dalys egne anslag, ikke reviderte regnskaper. Ingen ordrette sitater fra intervjuer eller videoverk gjengis.</em></p></div>')

def body_sv():
    b = []
    b.append('<p><strong>SIOUX FALLS, SOUTH DAKOTA.</strong> Den 12 september 2025 gick John Daly upp till ett par 5-hål på Minnehaha Country Club och använde 19 slag på att få bollen i hålet. Sju bollar försvann i vattnet. Slog rekordet på PGA Tour Champions med tre slag, rundan slutade på 88 — nio slag sämre än någon annan i fältet — och historien gick världen runt. Så hade det alltid varit med John Daly: till och med hans katastrofer var större än alla andras.</p>')
    b.append('<p>I nästan 40 år har golfens mest otämjbara spelare varit mer gestalt än idrottsman. En persona så stark att den överlevde fyra äktenskap, avvänjningar, spelskulder i miljonklassen och en karriär som enligt golfens egna regler borde ha varit slut för länge sedan. Det här är porträttet av mannen som grep bollen och flängde den — »grip it and rip it« — och av den gestalt som blev hans livsverk.</p>')
    b.append('<h2>Natten som skapade Wild Thing</h2>')
    b.append('<p>Den 8 augusti 1991 satte John Daly sig i sin bil i Memphis och körde de cirka 1 000 kilometrarna norrut. Han var nummer nio — den sista — på reservlistan till PGA Championship på Crooked Stick Golf Club i Indiana, och åtta spelare före honom hade anmält återbud. Bland dem den försvarande mästaren Nick Price, vars hustru var på väg att föda. Daly var 25 år, berygtad på de amerikanska minitouren för sitt temperament och sin whiskey, och utan en enda seger på PGA Touren. Han ankom vid midnattstid, sov några timmar och gick ut till en första runda på en bana han aldrig sett.</p>')
    b.append('<p>Med caddien Jeff »Squeaky« Medlin — Prices fasta man, som hade gått banan fyra dagar i rad och nu blev Dalys ögon — började han skicka bollen över Pete Dyes hinder som ingen annan kunde flyga över. Rundorna löd 69-67-69-71. Han vann med tre slag på Bruce Lietzke, inkasserade 230 000 dollar och utnämningen till årets rookie, och firade med att åka limousine till McDonald’s. Samma dag hade åskådaren Thomas Weaver dödats av ett blixtnedslag på banan; Daly donerade omedelbart 30 000 dollar till en fond för Weavers två döttrar.</p>')
    b.append('<p>Så föddes »Wild Thing« — inte bara som smeknamn, utan som gestalt. TV-kanalen TBS hade för första gången sänt de två första rundorna av en major, och hela Amerika såg den piga killen från Arkansas med mullethåret, cigaretterna och drives som skickade bollen i omlopp. Hemligheten, sade han, var att »grip it and rip it« — greppa den och flänga den. Meningen gick in i golfens folklore.</p>')
    b.append('<h2>Mannen som inte hörde hemma</h2>')
    b.append('<p>John Daly växte upp i Dardanelle i Arkansas, var tonåring när han började vinna delstatsmästerskap, och fick ett golfstipendium till University of Arkansas. 1987 hoppade han av och blev proffs — finansierat av 300 dollar han lånat av sin mor, och av prispengar för småslantar på minitouren. Han spelade med en whiskeyflaska i bagvagnen, kraschade ett hotellrum i Sydafrika 1990, och liknade på inget sätt sportens män i blazer.</p>')
    b.append('<p>Det var just poängen. Golf är en sport av klubbar, etikett och blått blod; Daly var arbetarklassens id — mullethår, snabbmat, ett öppet cigarettpaket och en Diet Coke i byxfickan, ofta i byxor så brokiga att de senare blev ett varumärke i sig (samarbetet med Loudmouth Golf). Och han hade det alla kunde se: »Long John« — längden. Han toppade PGA Tourens driving-distance-lista 11 gånger och var 1997 den första med ett säsongsgenomsnitt över 300 yards.</p>')
    b += fig('diet-coke-1999.jpg', '962', '1192', 'John Daly 1999 med en flaska Diet Coke i handen när han promenerar bland åskådarna', 'Personan i en bild: John Daly under träningen före US Open 1999 — colabottle i handsken, mulle i vinden och ett galleri som följde varje rörelse. Foto: Daily Mail.')
    b.append('<h2>Fallet</h2>')
    b.append('<p>Segern 1991 gav omkring 10 miljoner dollar i sponsravtal och fem års fritagelse på touren. Den gav också en scen han inte kunde styra. Daly diskvalificerades från två internationella turneringar på grund av scorekortsprocedurer, åtalades för överfall på sin andra hustru, Bettye, vid en julfest i Denver — åtalet nedsattes till trakasserier, och han gick i sin första avvänjning — och suspenderades i tre månader av tourens kommissarie Deane Beman efter att ha lämnat en turnering på Kapalua mitt i det hela. Reebok droppade honom när drandet tog fart igen.</p>')
    b.append('<p>Värst gick det vid spelbordet. I sin självbiografi från 2006, »My Life In and Out of the Rough«, satte Daly — efter att ha gått igenom sina egna skattedeklarationer — sina förluster till mellan 50 och 60 miljoner dollar över cirka tolv år. I ESPN-dokumentären »Hit It Hard« (2016) lät räkneexemplet ännu vildare: omkring 98 miljoner förlorat, 45 miljoner vunnet. Det mest berömda exemplet kom 2005, då han förlorade en omspilsfinal mot Tiger Woods, for till Las Vegas med sin andrapris på 750 000 dollar — och förlorade 1,65 miljoner på spelautomater på fem timmar.</p>')
    b.append('<p>Förbilderna för katastroferna var lika stora som triumferna. Vid Bay Hill 1998 gjorde han 18 slag på ett enda hål — sex 3-woods i vattnet i rad — och vid Australian Open 2011 skickade han sex bollar i sjön på det 11:e hålet innan han bröt. Det hörde till gestalten: Daly kunde vinna en major som nionde reserv och göra sportens värsta hål samma säsong. Galleriet älskade honom för båda delarna.</p>')
    b.append('<p>Fyra äktenskap slutade i skilsmässa. Det blev vistelser på Betty Ford-kliniken, depressioner och en period då han i Sports Illustrated i mars 2001 kallade sig »tourens glömde man« — vald bort av sponsrerna, men aldrig av galleriet. Och så var det vaddemålen som bara kunde hända honom: kollegan Fuzzy Zoeller satsade 150 000 dollar på att Daly inte skulle leva till sin 50-årsdag. Daly vann genom att överleva — och firade födelsedagen 2016 med att kassera.</p>')
    b.append('<h2>Återkomsten på St. Andrews</h2>')
    b.append('<p>Sommaren 1995 var Dalys sista stora ögonblick. Old Course på St. Andrews med de breda fairwayerna var skräddarsydd för hans spel, och efter fyra rundor i 67-71-73-71 delade han förstaplatsen i 6 under par med italienske Costantino Rocca. Rocca hade tvingat omspillet med ett putt från den så kallade Valley of Sin på 18:e hålet — ett av mästerskapens mest berömda slag. I det fyra hål långa omspillet bröt Rocca samman med en triple bogey på tredje playoff-hålet, och Daly stod med den så kallade Claret Jug.</p>')
    b += fig('swilken-1995.jpg', '472', '612', 'John Daly sitter på muren vid Swilken Bridge med Claret Jug efter segern vid The Open 1995', 'Morgonen efter segern vid The Open 1995: John Daly med pokalen vid Swilken Bridge på St. Andrews. Fyra år efter triumfen som nionde reserv var han mästare i golfens äldsta turnering. Foto: Getty Images.')
    b += box('sv')
    b.append('<h2>Personan som affär</h2>')
    b.append('<p>Det var personan som betalade räkningarna — och personan som brände dem upp. Daly skrev två böcker: »Grip It and Rip It« (1992) och självbiografin (2006). Han spelade in tre album, det senaste med Willie Nelson som gäst, turnerade med Hooters-loggan på bröstet och lät sig porträtteras i ESPNs »30 for 30: Hit It Hard« (2016), där han som alltid var ärligare än bra var. Siffrorna chockade tittarna: mer förlorat på spel än någon annan golfspelare i historien har tjänat på banan.</p>')
    b.append('<p>Men tittarna älskade honom just för det. I en sport som belönar disciplin var Daly kaoset som folk kände igen från sina egna liv. Han sålde inte drömmen om det perfekta slaget — han sålde rätten att missa och ändå vara älskad.</p>')
    b.append('<h2>Femtio, sextio — och fortfarande Wild Thing</h2>')
    b.append('<p>John Daly fyllde 60 år i april 2026 och spelar fortfarande på PGA Tour Champions. Säsongen 2026 har varit som resten av karriären: ett utgång efter tre hål vid Insperity Invitational i maj — på samma bane där hans enda seniotriumf föll 2017 — och en 21:e plats vid Hoag Classic som bästa resultat. I juli spelade han Kaulig Companies PGA Championship på Firestone. Vid hans sida i kulisserna: sonen John Daly II, som debuterade på PGA Touren vid Puerto Rico Open tidigare samma år.</p>')
    b += fig('wild-pants-2025.jpg', '720', '405', 'John Daly i brokiga byxor och vitt skäg slår ett drive inför ett galleri med mobiltelefoner', 'Den 59-årige John Daly under Kaulig Companies Championship 2025 — brokiga byxor, vitt skäg och ett galleri som filmar varje slag. Personan är intakt. Foto: Sports Illustrated.')
    b.append('<p>I en intervju med Sean Hannity i november 2026 berättade Daly att han lagt whiskeyn på hyllan, att tron spelar en allt större rol, och att sambon i mer än 20 år, Anna Cladakis, fick honom på rätt köl. Han spelar fortfarande — nu på 25 dollars-automaterna, som han säger. Och han ångrar enligt sig själv inte spelåren: det var dumt, men det var hans eget, och han är vidare.</p>')
    b.append('<h2>Karriären som persona</h2>')
    b.append('<p>Räkna efter: fem segrar på PGA Touren. Tiger Woods har 82. Men när Daly 2025 gjorde en 19:a på ett hål gick historien jorden runt — inte på grund av scoren, utan på grund av namnet. Det är poängen med det här porträttet: John Dalys karriär <em>var</em> personan. Den var inte en roll han spelade för att sälja byxor och cola; den var han — samma ostyriga som gjorde honom till mästare som 25-åring, tömde hans konto och höll honom på banan länge efter att resultaten borde ha skickat honom hem.</p>')
    b.append('<p>Golfen har alltid sålt precision och kontroll. Daly sålde det motsatta — och blev just därför den gestalt som sporten inte kunde sluta titta på. »Grip it and rip it.« Han grep den. Och han flängde den.</p>')
    b.append('<hr>')
    b.append('<h2>Källor och dokumentation</h2>')
    b += kilder('sv')
    b.append(metode('sv'))
    return b

def body_en():
    b = []
    b.append('<p><strong>SIOUX FALLS, SOUTH DAKOTA.</strong> On 12 September 2025, John Daly stepped up to a par-5 at Minnehaha Country Club and needed 19 strokes to get the ball in the hole. Seven balls vanished into the water. The score broke the PGA Tour Champions record by three strokes, the round ended at 88 — nine shots worse than anyone else in the field — and the story went around the world. That is how it had always been with John Daly: even his disasters were bigger than everyone else’s.</p>')
    b.append('<p>For nearly 40 years, golf’s most untameable player has been more character than sportsman. A persona strong enough to outlive four marriages, stints in rehab, gambling debts in the millions and a career that, by golf’s own rules, should have ended long ago. This is the portrait of the man who gripped the ball and ripped it — »grip it and rip it« — and of the figure that became his life’s work.</p>')
    b.append('<h2>The night that created Wild Thing</h2>')
    b.append('<p>On 8 August 1991, John Daly got into his car in Memphis and drove the thousand-odd kilometres north. He was number nine — the last — on the reserve list for the PGA Championship at Crooked Stick Golf Club in Indiana, and eight players before him had withdrawn. Among them the defending champion Nick Price, whose wife was about to give birth. Daly was 25, notorious on the American mini-tours for his temper and his whiskey, and without a single PGA Tour win. He arrived around midnight, slept a few hours and went out to a first round on a course he had never seen.</p>')
    b.append('<p>With caddie Jeff »Squeaky« Medlin — Price’s regular man, who had walked the course four days running and now became Daly’s eyes — he began launching the ball over Pete Dye’s obstacles that no one else could clear. The rounds went 69-67-69-71. He won by three from Bruce Lietzke, collected 230,000 dollars and the rookie of the year award, and celebrated by riding a limousine to McDonald’s. That same day, spectator Thomas Weaver had been killed by a lightning strike on the course; Daly immediately donated 30,000 dollars to a fund for Weaver’s two daughters.</p>')
    b.append('<p>That is how »Wild Thing« was born — not just as a nickname, but as a figure. The TBS network had, for the first time, broadcast the first two rounds of a major, and all of America saw the chubby kid from Arkansas with the mullet, the cigarettes and the drives that sent the ball into orbit. The secret, he said, was to »grip it and rip it«. The phrase entered golf folklore.</p>')
    b.append('<h2>The man who didn’t belong</h2>')
    b.append('<p>John Daly grew up in Dardanelle, Arkansas, was still a teenager when he started winning state championships, and earned a golf scholarship to the University of Arkansas. In 1987 he dropped out and turned pro — bankrolled by 300 dollars borrowed from his mother and by prize money from the mini-tours. He played with a whiskey bottle in the bag well, wrecked a hotel room in South Africa in 1990, and looked nothing like the sport’s men in blazers.</p>')
    b.append('<p>That was precisely the point. Golf is a sport of clubs, etiquette and blue blood; Daly was working-class id — mullet, fast food, an open pack of cigarettes and a Diet Coke in his pocket, often in trousers so loud they later became a brand in their own right (the collaboration with Loudmouth Golf). And he had what everyone could see: »Long John« — the length. He topped the PGA Tour’s driving-distance list 11 times and in 1997 became the first with a season average above 300 yards.</p>')
    b += fig('diet-coke-1999.jpg', '962', '1192', 'John Daly in 1999 with a bottle of Diet Coke in hand as he walks through the crowd', 'The persona in one picture: John Daly during practice before the 1999 US Open — Coke bottle in the glove, mullet in the wind and a gallery following his every move. Photo: Daily Mail.')
    b.append('<h2>The fall</h2>')
    b.append('<p>The 1991 win brought some 10 million dollars in endorsements and a five-year tour exemption. It also brought a stage he could not control. Daly was disqualified from two international tournaments over scorecard procedures, was charged with assaulting his second wife, Bettye, at a Christmas party in Denver — the charge was reduced to harassment, and he entered his first rehab — and was suspended for three months by tour commissioner Deane Beman after walking off an event at Kapalua mid-round. Reebok dropped him when the drinking resumed.</p>')
    b.append('<p>It went worst at the gambling table. In his 2006 autobiography, »My Life In and Out of the Rough«, Daly — after reviewing his own tax returns — put his losses at between 50 and 60 million dollars over some twelve years. In the ESPN documentary »Hit It Hard« (2016) the sums sounded even wilder: around 98 million lost, 45 million won. The most famous example came in 2005, when he lost a playoff final to Tiger Woods, flew to Las Vegas with his 750,000-dollar runner-up cheque — and lost 1.65 million on slot machines in five hours.</p>')
    b.append('<p>The landmark collapses were as big as the triumphs. At Bay Hill in 1998 he took 18 strokes on a single hole — six 3-woods into the water in a row — and at the 2011 Australian Open he hit six balls into the lake at the 11th before withdrawing. It came with the figure: Daly could win a major as the ninth alternate and post the worst hole in the sport in the same season. The gallery loved him for both.</p>')
    b.append('<p>Four marriages ended in divorce. There were stays at the Betty Ford Clinic, depression and a period when, in Sports Illustrated in March 2001, he called himself »the tour’s forgotten man« — dropped by the sponsors, never by the gallery. And then there were the bets that could only happen to him: fellow pro Fuzzy Zoeller wagered 150,000 dollars that Daly would not live to see his 50th birthday. Daly won by surviving — and celebrated the birthday in 2016 by collecting.</p>')
    b.append('<h2>The return at St. Andrews</h2>')
    b.append('<p>The summer of 1995 was Daly’s last great moment. The Old Course at St. Andrews, with its wide fairways, was made for his game, and after four rounds of 67-71-73-71 he shared the lead at six under par with Italy’s Costantino Rocca. Rocca had forced the playoff with a putt from the so-called Valley of Sin on the 18th — one of championship golf’s most famous shots. In the four-hole playoff, Rocca collapsed with a triple bogey at the third playoff hole, and Daly stood with the so-called Claret Jug.</p>')
    b += fig('swilken-1995.jpg', '472', '612', 'John Daly sitting on the wall at Swilken Bridge with the Claret Jug after winning the 1995 Open', 'The morning after winning the 1995 Open: John Daly with the trophy at Swilken Bridge in St. Andrews. Four years after his triumph as the ninth alternate, he was champion of golf’s oldest tournament. Photo: Getty Images.')
    b += box('en')
    b.append('<h2>The persona as a business</h2>')
    b.append('<p>It was the persona that paid the bills — and the persona that burned them. Daly wrote two books: »Grip It and Rip It« (1992) and the autobiography (2006). He recorded three albums, the latest with Willie Nelson as a guest, toured with the Hooters logo on his chest and let himself be profiled in ESPN’s »30 for 30: Hit It Hard« (2016), where, as always, he was more honest than was good for him. The numbers shocked viewers: more lost gambling than any golfer in history has earned on the course.</p>')
    b.append('<p>But viewers loved him precisely for that. In a sport that rewards discipline, Daly was the chaos people recognised from their own lives. He did not sell the dream of the perfect shot — he sold the right to miss and still be loved.</p>')
    b.append('<h2>Fifty, sixty — and still Wild Thing</h2>')
    b.append('<p>John Daly turned 60 in April 2026 and still plays on the PGA Tour Champions. The 2026 season has been like the rest of his career: a withdrawal after three holes at the Insperity Invitational in May — at the same course where his only senior triumph came in 2017 — and a tie for 21st at the Hoag Classic as his best result. In July he played the Kaulig Companies PGA Championship at Firestone. At his side in the wings: son John Daly II, who made his PGA Tour debut at the Puerto Rico Open earlier in the year.</p>')
    b += fig('wild-pants-2025.jpg', '720', '405', 'John Daly in loud trousers and a white beard teeing off in front of a gallery with mobile phones', 'John Daly, 59, at the 2025 Kaulig Companies Championship — loud trousers, white beard and a gallery filming every shot. The persona is intact. Photo: Sports Illustrated.')
    b.append('<p>In an interview with Sean Hannity in November 2026, Daly said he has put the whiskey aside, that faith plays an ever bigger role, and that his partner of more than 20 years, Anna Cladakis, got him back on track. He still plays — now on the 25-dollar machines, as he puts it. And he does not, by his own account, regret the gambling years: it was stupid, but it was his own, and he has moved on.</p>')
    b.append('<h2>The career as a persona</h2>')
    b.append('<p>Do the sums: five PGA Tour wins. Tiger Woods has 82. But when Daly carded a 19 on a single hole in 2025, the story went around the world — not because of the score, but because of the name. That is the point of this portrait: John Daly’s career <em>was</em> the persona. It was not a role he played to sell trousers and cola; it was him — the same recklessness that made him champion at 25, emptied his account and kept him on the course long after the results should have sent him home.</p>')
    b.append('<p>Golf has always sold precision and control. Daly sold the opposite — and that is exactly why he became the figure the sport could not stop watching. »Grip it and rip it.« He gripped it. And he ripped it.</p>')
    b.append('<hr>')
    b.append('<h2>Sources and documentation</h2>')
    b += kilder('en')
    b.append(metode('en'))
    return b

def body_no():
    b = []
    b.append('<p><strong>SIOUX FALLS, SOUTH DAKOTA.</strong> Den 12. september 2025 gikk John Daly opp til et par 5-hull på Minnehaha Country Club og brukte 19 slag på å få ballen i hullet. Sju baller forsvant i vannet. Scoren slo rekorden på PGA Tour Champions med tre slag, runden endte på 88 — ni slag verre enn noen andre i feltet — og historien gikk verden rundt. Slik hadde det alltid vært med John Daly: til og med katastrofene hans var større enn alle andres.</p>')
    b.append('<p>I snart 40 år har golfens mest utemmelige spiller vært mer figur enn idrettsmann. En persona så sterk at den overlevde fire ekteskap, avvenninger, spillegjeld i millionklassen og en karriere som ifølge golfens egne regler burde ha vært over for lenge siden. Dette er portrettet av mannen som grep ballen og flerret den — »grip it and rip it« — og av figuren som ble hans livsverk.</p>')
    b.append('<h2>Natten som skapte Wild Thing</h2>')
    b.append('<p>Den 8. august 1991 satte John Daly seg i bilen i Memphis og kjørte de rundt 1 000 kilometerne nordover. Han var nummer ni — den siste — på reservelisten til PGA Championship på Crooked Stick Golf Club i Indiana, og åtte spillere før ham hadde meldt forfall. Blant dem den regjerende mesteren Nick Price, hvis kone var i ferd med å føde. Daly var 25 år, beryktet på de amerikanske minitourene for temperamentet sitt og whiskyen, og uten en eneste seier på PGA-touren. Han ankom ved midnattstid, sov noen timer og gikk ut til en første runde på en bane han aldri hadde sett.</p>')
    b.append('<p>Med caddien Jeff »Squeaky« Medlin — Prices faste mann, som hadde gått banen fire dager på rad og nå ble Dalys øyne — begynte han å sende ballen over Pete Dyes hindringer som ingen andre kunne fly over. Rundene lød 69-67-69-71. Han vant med tre slag på Bruce Lietzke, innkasserte 230 000 dollar og kåringen til årets rookie, og feiret med å kjøre limousin til McDonald’s. Samme dag var tilskueren Thomas Weaver blitt drept av et lynnedslag på banen; Daly donerte umiddelbart 30 000 dollar til en fond for Weavers to døtre.</p>')
    b.append('<p>Slik ble »Wild Thing« født — ikke bare som kallenavn, men som figur. TV-kanalen TBS hadde for første gang sendt de to første rundene av en major, og hele Amerika så den fyldige gutten fra Arkansas med mulleten, sigarettene og drivene som sendte ballen i bane. Hemmeligheten, sa han, var å »grip it and rip it« — gripe den og flerre den. Setningen gikk inn i golfens folklore.</p>')
    b.append('<h2>Mannen som ikke hørte til</h2>')
    b.append('<p>John Daly vokste opp i Dardanelle i Arkansas, var tenåring da han begynte å vinne delstatsmesterskap, og fikk golfstipend til University of Arkansas. I 1987 droppet han ut og ble profesjonell — finansiert av 300 dollar han hadde lånt av moren sin, og av premiepenger fra minitourene. Han spilte med en whiskeyflaske i bagvogna, knuste et hotellrom i Sør-Afrika i 1990, og lignet på ingen måte sportens menn i blazer.</p>')
    b.append('<p>Det var nettopp poenget. Golf er en sport av klubber, etikette og blått blod; Daly var arbeiderklassens id — mullet, hurtigmat, en åpen sigarettpakke og en Diet Coke i bukselomma, ofte i bukser så spraglete at de senere ble et varemerke i seg selv (samarbeidet med Loudmouth Golf). Og han hadde det alle kunne se: »Long John« — lengden. Han toppet PGA-tourens driving-distance-liste 11 ganger og var i 1997 den første med et sesongsnitt over 300 yards.</p>')
    b += fig('diet-coke-1999.jpg', '962', '1192', 'John Daly i 1999 med en flaske Diet Coke i hånden mens han går gjennom publikum', 'Personaiet i ett bilde: John Daly under treningen før US Open i 1999 — colabottle i hansken, mullet i vinden og et galleri som fulgte hver bevegelse. Foto: Daily Mail.')
    b.append('<h2>Fallet</h2>')
    b.append('<p>Seieren i 1991 ga rundt 10 millioner dollar i sponsoravtaler og fem års fritak på touren. Den ga også en scene han ikke kunne styre. Daly ble diskvalifisert fra to internasjonale turneringer på grunn av scorekortprosedyrer, ble siktet for overfall på sin andre kone, Bettye, ved en julefest i Denver — siktelsen ble redusert til trakassering, og han gikk i sin første avvenning — og ble suspendert i tre måneder av tourens kommissær Deane Beman etter å ha forlatt en turnering på Kapalua midt i det hele. Reebok droppet ham da drikkingen tok seg opp igjen.</p>')
    b.append('<p>Verst gikk det ved spillebordet. I selvbiografien fra 2006, »My Life In and Out of the Rough«, satte Daly — etter å ha gått gjennom sine egne selvangivelser — tapene sine til mellom 50 og 60 millioner dollar over rundt tolv år. I ESPN-dokumentaren »Hit It Hard« (2016) lød regnestykket enda villere: rundt 98 millioner tapt, 45 millioner vunnet. Det mest berømte eksempelet kom i 2005, da han tapte en omspillsfinale mot Tiger Woods, dro til Las Vegas med andreprisen på 750 000 dollar — og tapte 1,65 millioner på spilleautomater på fem timer.</p>')
    b.append('<p>Forbildene for katastrofene var like store som triumfene. Ved Bay Hill i 1998 brukte han 18 slag på ett enkelt hull — seks 3-woods i vannet på rad — og ved Australian Open i 2011 sendte han seks baller i sjøen på det 11. hullet før han trakk seg. Det hørte med til figuren: Daly kunne vinne en major som niende reserve og lage sportens verste hull samme sesong. Galleriet elsket ham for begge deler.</p>')
    b.append('<p>Fire ekteskap endte i skilsmisse. Det ble opphold på Betty Ford-klinikken, depresjoner og en periode der han i Sports Illustrated i mars 2001 kalte seg »tourens glemte mann« — vraket av sponsorene, men aldri av galleriet. Og så var det veddemålene som bare kunne skje ham: kollegaen Fuzzy Zoeller satt 150 000 dollar på at Daly ikke ville leve til sin 50-årsdag. Daly vant ved å overleve — og feiret fødselsdagen i 2016 med å innkassere.</p>')
    b.append('<h2>Gjenkomsten på St. Andrews</h2>')
    b.append('<p>Sommeren 1995 var Dalys siste store øyeblikk. Old Course på St. Andrews med de brede fairwayene var skreddersydd for spillet hans, og etter fire runder på 67-71-73-71 delte han førsteplassen i 6 under par med italienske Costantino Rocca. Rocca hadde tvunget omspillet med et putt fra den såkalte Valley of Sin på 18. hullet — ett av mesterskapenes mest berømte slag. I det fire hull lange omspillet brøt Rocca sammen med en triple bogey på tredje playoff-hull, og Daly sto med den såkalte Claret Jug.</p>')
    b += fig('swilken-1995.jpg', '472', '612', 'John Daly sitter på muren ved Swilken Bridge med Claret Jug etter seieren i The Open 1995', 'Morgenen etter seieren i The Open 1995: John Daly med pokalen ved Swilken Bridge på St. Andrews. Fire år etter triumfen som niende reserve var han mester i golfens eldste turnering. Foto: Getty Images.')
    b += box('no')
    b.append('<h2>Personaiet som forretning</h2>')
    b.append('<p>Det var personaiet som betalte regningene — og personaiet som brant dem opp. Daly skrev to bøker: »Grip It and Rip It« (1992) og selvbiografien (2006). Han spilte inn tre album, det siste med Willie Nelson som gjest, turnerte med Hooters-logoen på brystet og lot seg portrettere i ESPNs »30 for 30: Hit It Hard« (2016), der han som alltid var ærligere enn godt var. Tallene sjokkerte seerne: mer tapt på spill enn noen annen golfspiller i historien har tjent på banen.</p>')
    b.append('<p>Men seerne elsket ham nettopp for det. I en sport som belønner disiplin var Daly kaoset folk kjente igjen fra sine egne liv. Han solgte ikke drømmen om det perfekte slaget — han solgte retten til å bomme og fortsatt være elsket.</p>')
    b.append('<h2>Femti, seksti — og fortsatt Wild Thing</h2>')
    b.append('<p>John Daly fylte 60 år i april 2026 og spiller fortsatt på PGA Tour Champions. Sesongen 2026 har vært som resten av karrieren: en utgang etter tre hull ved Insperity Invitational i mai — på samme bane der hans eneste seniortriumf falt i 2017 — og en 21.-plass ved Hoag Classic som beste resultat. I juli spilte han Kaulig Companies PGA Championship på Firestone. Ved hans side i kulissene: sønnen John Daly II, som debuterte på PGA-touren ved Puerto Rico Open tidligere samme år.</p>')
    b += fig('wild-pants-2025.jpg', '720', '405', 'John Daly i spraglete bukser og hvitt skjegg slår et drive foran et galleri med mobiltelefoner', 'Den 59 år gamle John Daly under Kaulig Companies Championship i 2025 — spraglete bukser, hvitt skjegg og et galleri som filmer hvert slag. Personaiet er intakt. Foto: Sports Illustrated.')
    b.append('<p>I et intervju med Sean Hannity i november 2026 fortalte Daly at han har lagt whiskeyen på hyllen, at troen spiller en stadig større rolle, og at samboeren gjennom mer enn 20 år, Anna Cladakis, fikk ham på rett kjøl. Han spiller fortsatt — nå på 25-dollarsautomatene, som han sier. Og han angrer ifølge seg selv ikke spilleårene: det var dumt, men det var hans eget, og han er kommet videre.</p>')
    b.append('<h2>Karrieren som persona</h2>')
    b.append('<p>Regn etter: fem seire på PGA-touren. Tiger Woods har 82. Men da Daly i 2025 lagde en 19-er på ett hull, gikk historien kloden rundt — ikke på grunn av scoren, men på grunn av navnet. Det er poenget med dette portrettet: John Dalys karriere <em>var</em> personaiet. Den var ikke en rolle han spilte for å selge bukser og cola; den var han — samme ustyrlige som gjorde ham til mester som 25-åring, tømte kontoen hans og holdt ham på banen lenge etter at resultatene burde ha sendt ham hjem.</p>')
    b.append('<p>Golfen har alltid solgt presisjon og kontroll. Daly solgte det motsatte — og ble nettopp derfor figuren sporten ikke kunne slutte å se på. »Grip it and rip it.« Han grep den. Og han flerret den.</p>')
    b.append('<hr>')
    b.append('<h2>Kilder og dokumentasjon</h2>')
    b += kilder('no')
    b.append(metode('no'))
    return b

def js_array(items):
    return '[' + ','.join('\n          ' + "'" + i + "'" for i in items) + ',' + '\n        ].join(' + "'" + NL + "'" + ')'

def main():
    p = 'nordlysco-deploy/assets/js/sprog-mirakler-2026.js'
    s = open(p, encoding='utf-8').read()

    # 1) ARTIKLER — ny post tilføjes sidst (kronologisk orden i objektet)
    anchor_a = "    }\n  };\n\n  var KURATERET = {"
    assert s.count(anchor_a) == 1, 'ARTIKLER-anchor ikke unik'
    art = ("    },\n"
           "    'john-daly-portraet-2026': {\n"
           "      da: {\n"
           "        t: '" + T + "',\n"
           "        d: '" + DEK_DA + "',\n"
           "        k: 'Kultur · Portræt'\n"
           "      },\n"
           "      sv: {\n"
           "        t: 'Golfens Wild Thing blev aldrig tämjd: Porträtt av John Daly och karriären som persona',\n"
           "        d: '" + DEK_SV + "',\n"
           "        k: 'Kultur · Porträtt'\n"
           "      },\n"
           "      en: {\n"
           "        t: 'Golf’s Wild Thing was never tamed: A portrait of John Daly and the career that was a persona',\n"
           "        d: '" + DEK_EN + "',\n"
           "        k: 'Culture · Portrait'\n"
           "      },\n"
           "      no: {\n"
           "        t: 'Golfens Wild Thing ble aldri temmet: Portrett av John Daly og karrieren som persona',\n"
           "        d: '" + DEK_NO + "',\n"
           "        k: 'Kultur · Portrett'\n"
           "      }\n"
           "    }\n"
           "  };\n\n  var KURATERET = {")
    s = s.replace(anchor_a, art)

    # 2) KURATERET — ny post tilføjes sidst
    anchor_b = "    }\n  };\n\n  /* 1) Registrér titler"
    assert s.count(anchor_b) == 1, 'KURATERET-anchor ikke unik'
    kur_parts = []
    hero = {
        'sv': ("'John Daly, 25 år, med Wanamaker-pokalen efter segern vid PGA Championship på Crooked Stick i august 1991'",
               "'John Daly, 25 år, med Wanamaker-pokalen efter segern vid PGA Championship på Crooked Stick i august 1991 — hans första seger på PGA Touren, vunnen som nionde reserv. Foto: Getty Images.'"),
        'en': ("'John Daly, 25, with the Wanamaker trophy after winning the 1991 PGA Championship at Crooked Stick'",
               "'John Daly, 25, with the Wanamaker trophy after winning the PGA Championship at Crooked Stick in August 1991 — his first PGA Tour win, taken as the ninth alternate. Photo: Getty Images.'"),
        'no': ("'John Daly, 25 år, med Wanamaker-pokalen etter seieren i PGA Championship på Crooked Stick i august 1991'",
               "'John Daly, 25 år, med Wanamaker-pokalen etter seieren i PGA Championship på Crooked Stick i august 1991 — hans første seier på PGA-touren, vunnet som niende reserve. Foto: Getty Images.'"),
    }
    for lang, fn in (('sv', body_sv), ('en', body_en), ('no', body_no)):
        items = fn()
        arr = js_array(items)
        kur_parts.append(
            "      " + lang + ": {\n"
            "        heroAlt: " + hero[lang][0] + ",\n"
            "        heroCap: " + hero[lang][1] + ",\n"
            "        bodyHtml: " + arr + "\n"
            "      }")
    kur = ("    },\n"
           "    'john-daly-portraet-2026': {\n"
           + ",\n".join(kur_parts) + "\n"
           "    }\n"
           "  };\n\n  /* 1) Registrér titler")
    s = s.replace(anchor_b, kur)

    # 3) NORDLYS_KAT — Kultur + Portræt
    kat_anchor = "      'Kultur & Samfund': ['Kultur & Samhälle', 'Culture & Society', 'Kultur & Samfunn'],"
    assert s.count(kat_anchor) == 1, 'KAT-anchor ikke unik'
    s = s.replace(kat_anchor,
                  "      'Kultur': ['Kultur', 'Culture', 'Kultur'],\n"
                  "      'Portræt': ['Porträtt', 'Portrait', 'Portrett'],\n"
                  + kat_anchor)

    open(p, 'w', encoding='utf-8').write(s)
    print('SKREVET:', p, len(s), 'bytes')

if __name__ == '__main__':
    main()
