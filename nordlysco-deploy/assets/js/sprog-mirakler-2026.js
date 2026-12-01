/* Nordlys & Co. — 4-sproget redaktionelt modul (DA / SV / EN / NO) for
   artiklerne den 30. november 2026 efter den redaktionelle stilguide:
     · bill-burr-ai-topchef-solstraale-2026 (Solstrålehistorien, 200–300 ord)
     · 54-timer-under-ruinerne-karachi-2026 (Baggrund/Reportage, 500–800 ord)
     · ni-doegn-i-moerket-nepal-tunnel-redning-2026 (Baggrund, 500–800 ord)

   Udfylder både:
     1) window.NORDLYS_INDHOLD (titel, manchet og kicker på alle fire sprog)
     2) window.NORDLYS_KAT & window.NORDLYS_FRASER (kicker-ord og faste fraser)
     3) window.NORDLYS_KURATERET (fulde redaktionelle oversættelser af hele
        .article-body inkl. samtlige figurer, faktabokse og kildehenvisninger
        på svensk, engelsk og norsk — 1:1 figur- og strukturparitet). */
(function () {
  'use strict';

  var SPROG = ['da', 'sv', 'en', 'no'];

  var ARTIKLER = {
    'bill-burr-ai-topchef-solstraale-2026': {
      da: {
        t: 'Bill Burr spidder AI-hypen: »Lav dog en kunstig topchef«',
        d: 'Standupstjernen har lagt tre årtiers raseri bag sig i terapi og føler sig befriet. Men midt i sin nyfundne ro rammer amerikaneren plet på kontorernes største frygt for kunstig intelligens. Hvorfor er det altid lønmodtagerne, maskinerne skal spare væk?',
        k: 'Kultur & Samfund · Solstrålehistorien'
      },
      sv: {
        t: 'Bill Burr sågar AI-hypen: »Bygg en konstgjord vd i stället«',
        d: 'Standupstjärnan har lagt tre årtionden av ilska bakom sig i terapi och känner sig befriad. Men mitt i sitt nyfunna lugn träffar amerikanen mitt i prick i kontorens oro för artificiell intelligens. Varför är det alltid löntagarna som maskinerna ska spara bort?',
        k: 'Kultur & Samhälle · Solskenshistorien'
      },
      en: {
        t: 'Bill Burr skewers AI hype: “Why not build an artificial CEO?”',
        d: 'After three decades of trademark rage, the stand-up star found therapy and says he feels liberated. Yet in his newfound calm, Burr lands a direct hit on office workers’ biggest fear about artificial intelligence. Why is it never the boardroom that algorithms replace?',
        k: 'Culture & Society · Daily Bright Spot'
      },
      no: {
        t: 'Bill Burr spidder KI-hypen: «Lag heller en kunstig toppsjef»',
        d: 'Standupstjernen har lagt tre tiår med sinne bak seg i terapi og føler seg frigjort. Men midt i sin nyvunne ro treffer amerikaneren spikeren på hodet i kontorenes frykt for kunstig intelligens. Hvorfor er det alltid lønnsmottakerne maskinene skal spare bort?',
        k: 'Kultur & Samfunn · Solskinnshistorien'
      }
    },

    '54-timer-under-ruinerne-karachi-2026': {
      da: {
        t: 'Karachi-kollaps: Spinkelt råb reddede 28-årig marmorarbejder efter 54 timer under ruinerne',
        d: 'I over to døgn lå Muhammad Adil fastklemt i mørket under et sammenstyrtet seks-etagers nybyggeri nær Shahrah-e-Faisal. Da redningsfolk hørte en svag stemme i betonen, slukkede de gravemaskinerne og gravede med hænderne. Redningen udløste straks en omfattende korruptionssag.',
        k: 'Udland & Mirakler · Reportage'
      },
      sv: {
        t: 'Karachi-ras: Svagt rop räddade 28-årig marmorarbetare efter 54 timmar under rasmassorna',
        d: 'I mer än två dygn låg Muhammad Adil fastklämd i mörkret under ett rasat sexvåningsbygge nära Shahrah-e-Faisal. När räddningsmanskapet hörde en svag röst i betongen stängde de av grävmaskinerna och grävde för hand. Räddningen utlöste genast en omfattande byggskandal.',
        k: 'Utrikes & Mirakel · Reportage'
      },
      en: {
        t: 'Karachi collapse: Faint cry saves 28-year-old marble worker after 54 hours under rubble',
        d: 'For over two days, Muhammad Adil lay pinned in darkness beneath a collapsed six-storey building near Shahrah-e-Faisal. Hearing a weak voice under the concrete, rescuers shut off heavy machinery and dug by hand. The rescue immediately triggered a sweeping permit-corruption probe.',
        k: 'World & Miracles · Feature'
      },
      no: {
        t: 'Karachi-kollaps: Svakt rop reddet 28-årig marmorarbeider etter 54 timer under ruinene',
        d: 'I over to døgn lå Muhammad Adil fastklemt i mørket under et sammenrast seksetasjes nybygg nær Shahrah-e-Faisal. Da redningsfolk hørte en svak stemme i betongen, slo de av gravemaskinene og gravde med hendene. Redningen utløste straks en omfattende korrupsjonssak.',
        k: 'Utland & Mirakler · Reportasje'
      }
    },

    'ni-doegn-i-moerket-nepal-tunnel-redning-2026': {
      da: {
        t: 'Nepal-skred: To arbejdere reddet levende ud efter ni døgn i kraftværkstunnel',
        d: 'En lavine af gletsjeris, smeltevand og kampesten forseglede den 26. august 2026 vandkrafttunnelen ved Upper Trishuli-3A med en 50–60 meter tyk mudderprop. På tiende døgn svarede en hvisken pludselig inde fra fjeldet. Redningen chokerede selv erfarne bjergredningsfolk.',
        k: 'Udland & Mirakler · Baggrund'
      },
      sv: {
        t: 'Nepal-skred: Två arbetare räddade levande efter nio dygn i kraftverkstunnel',
        d: 'En lavin av glaciäris, smältvatten och klippblock förseglade den 26 augusti 2026 tunneln vid Upper Trishuli-3A med en 50–60 meter tjock lerpropp. På tionde dygnet svarade plötsligt en viskning inifrån berget. Räddningen chockade även erfarna bergsräddare.',
        k: 'Utrikes & Mirakel · Bakgrund'
      },
      en: {
        t: 'Nepal slide: Two workers pulled alive after nine days inside hydropower tunnel',
        d: 'An avalanche of glacier ice, meltwater and boulders sealed the Upper Trishuli-3A hydropower tunnel on 26 August 2026 behind a 50-to-60-metre mud plug. On the tenth day, a whisper answered from inside the mountain. The rescue stunned veteran Alpine engineers.',
        k: 'World & Miracles · Background'
      },
      no: {
        t: 'Nepal-skred: To arbeidere reddet levende ut etter ni døgn i kraftverkstunnel',
        d: 'Et skred av breis, smeltevann og kampestein forseglet 26. august 2026 vannkrafttunnelen ved Upper Trishuli-3A med en 50–60 meter tykk gjørmepropp. På tiende døgn svarte en hvisking plutselig inne fra fjellet. Redningen sjokkerte selv erfarne fjellredningsfolk.',
        k: 'Utland & Mirakler · Bakgrunn'
      }
    },

    'us-and-them-danmark-klogere-end-busreklamer-2026': {
      da: {
        t: '»Us and Them«: Danmark er klogere end banale busreklamer',
        d: 'Fra os-og-dem-retorik til partier, der tapetserer bybusser med løftet om at holde af dyr, undervurderer Christiansborg ofte vælgerne. Selvfølgelig går næsten alle ind for dyrevelfærd, men en selvfølgelighed på en busbagende er hverken politik eller et gyldigt argument.',
        k: 'Leder · Samfund & Demokrati'
      },
      sv: {
        t: '»Us and Them«: Danmark är klokare än banala bussreklamer',
        d: 'Från vi-och-dem-retorik till partier som tapetserar stadsbussar med löftet att tycka om djur underskattar Christiansborg ofta väljarna. Självklart står nästan alla bakom djurskydd, men en självklarhet på en bussbakdel är varken politik eller ett giltigt argument.',
        k: 'Ledare · Samhälle & Demokrati'
      },
      en: {
        t: '“Us and Them”: Denmark is wiser than banal bus ads',
        d: 'From us-and-them rhetoric to parties plastering city buses with pledges that they care about animals, Christiansborg routinely underestimates voters. Almost everyone supports animal welfare, of course, but a truism on the back of a bus is neither policy nor an argument.',
        k: 'Editorial · Society & Democracy'
      },
      no: {
        t: '«Us and Them»: Danmark er klokere enn banale bussreklamer',
        d: 'Fra oss-og-dem-retorikk til partier som tapetserer bybusser med løftet om å være glad i dyr, undervurderer Christiansborg ofte velgerne. Selvsagt går nesten alle inn for dyrevelferd, men en selvfølgelighet bak på en buss er verken politikk eller et gyldig argument.',
        k: 'Leder · Samfunn & Demokrati'
      }
    }
  };

  var KURATERET = {
    'bill-burr-ai-topchef-solstraale-2026': {
      sv: {
        heroAlt: 'Komikern Bill Burr leende med mikrofon i handen',
        heroCap: 'Efter mer än tre årtionden som amerikansk standups mest högljudda skeptiker har 58-årige Bill Burr lagt ilskan bakom sig i terapi — utan att tappa blicken för vardagens absurditeter. Foto: Gage Skidmore / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskuren).',
        bodyHtml: [
          '<p>I mer än trettio år har 58-årige Bill Burr haft världens kanske mest lönsamma blodtryck. Från källarscenen på Comedy Cellar i New York till utsålda arenor har komikern förvandlat vardagens frustrationer till en högljudd konstart som fick publiken att vika sig av skratt.</p>',
          '<h2>Slut på vreden</h2>',
          '<p>I en öppen intervju med magasinet <em>Rolling Stone</em> i höst berättar komikern dock att han har lagt rollen som »den arge mannen« på hyllan. Genom terapi och självinsikt tog han sig ur den mörka spiralen — och upptäckte till sin lättnad att humorn överlevde.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/comedy-cellar-new-york.jpg?v=20261130g" alt="Den upplysta skylten över trappan ned till standupklubben Comedy Cellar i Greenwich Village i New York">',
          '<figcaption>Nedgången till den legendariska standupklubben Comedy Cellar i Greenwich Village i New York, där Bill Burr och en hel generation amerikanska komiker har slipat sina skarpaste poänger. Foto: Ajay Suresh / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>»Jag kände mig befriad«, säger Bill Burr till <em>Rolling Stone</em> om ögonblicket då han insåg att han inte längre behövde ilskan som bränsle på scenen. Just det nya lugnet gör kontrasten ännu roligare när samtalet glider in på teknikbranschens ständiga löften om artificiell intelligens.</p>',
          '<h2>Röda och blå slipsar</h2>',
          '<p>För medan storföretagen förutspår att algoritmer snart ska ta över tangentborden från kontorsanställda, kundtjänst och skribenter vänder Burr på kalkylen med en torr kommentar: »Ingen har bett om det här. Kanske vill vd:arna ha AI för att de aldrig har velat betala någon lön.«</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/bill-burr-standup-scene.jpg?v=20261130g" alt="Bill Burr på standupscen med mikrofon och stativ i Massachusetts">',
          '<figcaption>Bill Burr på scen i hemstaten Massachusetts. Om en algoritm kan fatta felfria beslut utan semesterersättning frågar sig komikern torrt varför styrelserna inte börjar högst upp. Foto: Galatz / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Och om en dator nu kan fatta så lysande beslut utan semesterlön eller lunchrast, varför börjar styrelserna inte högst upp i ledningsgruppen och bygger en AI-vd? Enligt Burr är vi alldeles för upptagna med att bråka om »röda slipsar och blå slipsar«.</p>',
          '<p>Bakom skämtet döljer sig dagens verkliga solskenspoäng: När vi lägger ned telefonen en stund och ser upp från skärmen upptäcker de flesta vanliga människor snabbt att de faktiskt spelar i samma lag.</p>',
          '<hr>',
          '<h3>Källor och dokumentation</h3>',
          '<ul>',
          '<li><strong>Rolling Stone</strong> (22 september 2026): <em>Bill Burr: ‘I Didn’t Want to Be the Angry Guy’</em> — porträttintervju om terapi, standup och komikerns kritik av teknikbranschens AI-iver.</li>',
          '<li><strong>The Boston Globe</strong> (22 september 2026): <em>Bill Burr talks letting go of anger, ‘The Social Reckoning,’ and corporate AI in Rolling Stone</em> — genomgång av intervjun samt Burrs citat om »red ties and blue ties« och en AI-vd.</li>',
          '</ul>'
        ].join('\n')
      },
      en: {
        heroAlt: 'Comedian Bill Burr smiling with a microphone in hand',
        heroCap: 'After more than three decades as American stand-up’s loudest sceptic, 58-year-old Bill Burr has set aside his anger through therapy — without losing his eye for everyday absurdity. Photo: Gage Skidmore / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a> (cropped).',
        bodyHtml: [
          '<p>For more than thirty years, 58-year-old Bill Burr owned perhaps the most lucrative blood pressure in show business. From the basement stage of New York’s Comedy Cellar to sold-out arenas, he turned everyday frustrations into a roaring comedic art form.</p>',
          '<h2>Leaving rage behind</h2>',
          '<p>In a candid interview with <em>Rolling Stone</em> this autumn, however, the comedian says he has retired the role of “the angry guy”. Through therapy and self-reflection, he stepped out of that dark spiral — and discovered to his relief that the laughs remained.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/comedy-cellar-new-york.jpg?v=20261130g" alt="Illuminated marquee sign above the stairs to the Comedy Cellar in Greenwich Village, New York">',
          '<figcaption>The entrance to the legendary Comedy Cellar in Greenwich Village, New York, where Bill Burr and a generation of stand-up comics honed their sharpest material. Photo: Ajay Suresh / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.en">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>“I felt liberated,” Burr told <em>Rolling Stone</em> of the moment he realised he no longer needed anger as stage fuel. That newfound calm only sharpens the contrast when the conversation turns to Silicon Valley’s relentless promises around artificial intelligence.</p>',
          '<h2>Red ties, blue ties</h2>',
          '<p>While corporations announce that algorithms will soon replace office staff, customer service agents and writers, Burr flips the equation with one dry observation: “Nobody wants it. Maybe CEOs want AI because they don’t want to pay anybody. They’ve never wanted to pay anybody.”</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/bill-burr-standup-scene.jpg?v=20261130g" alt="Bill Burr performing stand-up on stage in Massachusetts">',
          '<figcaption>Bill Burr on stage in his home state of Massachusetts. If an algorithm can make flawless decisions without holiday pay, he deadpans, why not start in the corner suite? Photo: Galatz / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>And if software can truly make such brilliant strategic calls without bonuses or lunch breaks, why don’t corporate boards start at the top floor and build an AI CEO? Too many people, Burr argues, are busy shouting over “red ties and blue ties”.</p>',
          '<p>Beneath the punchline sits today’s genuine bright spot: once ordinary people put down their phones and look up from the feed, most quickly realise they were on the same team all along.</p>',
          '<hr>',
          '<h3>Sources and documentation</h3>',
          '<ul>',
          '<li><strong>Rolling Stone</strong> (22 September 2026): <em>Bill Burr: ‘I Didn’t Want to Be the Angry Guy’</em> — feature interview on therapy, stand-up comedy and corporate AI hype.</li>',
          '<li><strong>The Boston Globe</strong> (22 September 2026): <em>Bill Burr talks letting go of anger, ‘The Social Reckoning,’ and corporate AI in Rolling Stone</em> — coverage of Burr’s remarks on “red ties and blue ties” and building an AI CEO.</li>',
          '</ul>'
        ].join('\n')
      },
      no: {
        heroAlt: 'Komikeren Bill Burr smilende med mikrofon i hånden',
        heroCap: 'Etter mer enn tre tiår som amerikansk standups mest høylytte skeptiker har 58-årige Bill Burr lagt sinnet bak seg i terapi — uten å miste blikket for hverdagens absurditeter. Foto: Gage Skidmore / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskåret).',
        bodyHtml: [
          '<p>I mer enn tretti år har 58-årige Bill Burr hatt verdens kanskje mest innbringende blodtrykk. Fra kjellerscenen på Comedy Cellar i New York til utsolgte arenaer har komikeren gjort hverdagens små og store frustrasjoner til en høylytt kunstart.</p>',
          '<h2>Slutt på sinnet</h2>',
          '<p>I et åpenhjertig intervju med magasinet <em>Rolling Stone</em> i høst forteller komikeren likevel at han har lagt rollen som «den sinte mannen» på hylla. Gjennom terapi og selvinnsikt slapp han ut av den mørke spiralen — og oppdaget til sin lettelse at humoren overlevde.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/comedy-cellar-new-york.jpg?v=20261130g" alt="Det opplyste skiltet over trappen ned til standupklubben Comedy Cellar i Greenwich Village i New York">',
          '<figcaption>Nedgangen til den legendariske standupklubben Comedy Cellar i Greenwich Village i New York, der Bill Burr og en hel generasjon amerikanske komikere har slipt sine skarpeste poenger. Foto: Ajay Suresh / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>«Jeg følte meg frigjort», sier Bill Burr til <em>Rolling Stone</em> om øyeblikket da han innså at han ikke lenger trengte raseriet som drivstoff på scenen. Nettopp den nye roen gjør kontrasten enda morsommere når samtalen dreier inn på teknologibransjens løfter om kunstig intelligens.</p>',
          '<h2>Røde og blå slips</h2>',
          '<p>For mens storkonsern varsler at algoritmer snart skal overta tastaturene fra kontorfolk, kundeservice og skribenter, snur Burr regnestykket på hodet med ett tørt spørsmål: «Ingen har bedt om dette. Kanskje vil toppsjefene ha KI fordi de aldri har hatt lyst til å betale noen lønn.»</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/bill-burr-2026/bill-burr-standup-scene.jpg?v=20261130g" alt="Bill Burr på standupscenen med mikrofon og stativ i Massachusetts">',
          '<figcaption>Bill Burr på scenen i hjemstaten Massachusetts. Hvis en algoritme kan ta feilfrie beslutninger uten feriepenger, spør komikeren tørt hvorfor styrene ikke starter i toppetasjen. Foto: Galatz / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Og hvis en datamaskin virkelig kan ta så strålende avgjørelser uten feriepenger eller lunsjpause, hvorfor begynner ikke styrene helt øverst på direktørgangen og bygger en KI-toppsjef? Ifølge Burr har vi altfor travelt med å krangle om «røde slips og blå slips».</p>',
          '<p>Bak punchlinen gjemmer dagens egentlige solskinnspoeng seg: Når vi legger bort telefonen et øyeblikk og ser opp fra skjermen, oppdager de fleste vanlige folk raskt at de faktisk spiller på samme lag.</p>',
          '<hr>',
          '<h3>Kilder og dokumentasjon</h3>',
          '<ul>',
          '<li><strong>Rolling Stone</strong> (22. september 2026): <em>Bill Burr: ‘I Didn’t Want to Be the Angry Guy’</em> — portrettintervju om terapi, standup og komikerens kritikk av teknologibransjens KI-begeistring.</li>',
          '<li><strong>The Boston Globe</strong> (22. september 2026): <em>Bill Burr talks letting go of anger, ‘The Social Reckoning,’ and corporate AI in Rolling Stone</em> — gjennomgang av intervjuet og Burrs uttalelser om «red ties and blue ties» samt en KI-toppsjef.</li>',
          '</ul>'
        ].join('\n')
      }
    },

    '54-timer-under-ruinerne-karachi-2026': {
      sv: {
        heroAlt: 'Trafik och flervåningshus längs huvudleden Shahrah-e-Faisal i Karachi nära Baloch Colony',
        heroCap: 'Huvudleden Shahrah-e-Faisal i Karachi — några hundra meter från Baloch Colony och bostadskvarteret KAECHS Block 4, där ett nybyggt sexvåningshus rasade samman den 25 november 2026. Foto: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskuren).',
        bodyHtml: [
          '<p class="lead"><em>När sirenerna på fredagseftermiddagen den 27 november dämpades i de smala sidogatorna bakom Baloch Colony i Karachi hade sökinsatsen redan pågått i mer än två dygn. Dammet låg kvar över tomten i Block 4 och hoppet höll på att falna bakom avspärrningen när en röst plötsligt hördes nere från mörkret.</em></p>',
          '<h2>Sex våningar gav vika</h2>',
          '<p>Onsdagen den 25 november 2026 klockan 14.56 inkom de första nödsamtalen från bostadsområdet KAECHS Block 4 nära huvudleden Shahrah-e-Faisal. På en tomt på omkring 500 kvadratmeter arbetade mellan 40 och 45 hantverkare invändigt i ett nyuppfört sexvåningshus.</p>',
          '<p>Inne i ett av köken stod den 28-årige marmorarbetaren Muhammad Adil tillsammans med kollegorna Asim och Jibran och monterade stenskivor när bärande pelare plötsligt gav vika. Bjälklagen föll samman i tunga skikt av armerad betong där endast snedkilade balkar skapade en trång luftficka över golvet.</p>',
          '<p>Under det första dygnet lyckades räddningsmanskapet föra ut 14 skadade arbetare till Jinnah Postgraduate Medical Centre (JPMC), medan tre omkomna bärgades samma kväll. Resten av arbetslaget låg kvar under tusentals ton krossat murverk och stål.</p>',
          '<aside class="factbox" aria-label="Överblick över räddningsinsatsen i Karachi">',
          '<h3>54 timmar under betongen — kortfattat</h3>',
          '<ul>',
          '<li><strong>25 november 2026 kl. 14.56:</strong> Sexvåningsbygge i Block 4, KAECHS vid Baloch Colony i Karachi, rasar med 40–45 hantverkare på plats.</li>',
          '<li><strong>26 november:</strong> Rescue 1122 Sindh, Karachis brandkår (KMC) och Chhipa-stiftelsen begränsar tunga grävmaskiner för att skona möjliga luftfickor.</li>',
          '<li><strong>27 november — timme 54:</strong> Specialstyrka hör svaga rop, gräver sig in för hand och drar ut 28-årige Muhammad Adil levande och utan benbrott.</li>',
          '<li><strong>28 november:</strong> Dödssiffran stiger till 11 bekräftade omkomna medan 10–11 arbetare fortfarande saknas under de nedersta skikten.</li>',
          '</ul>',
          '</aside>',
          '<h2>Grävmaskinerna stoppades</h2>',
          '<p>Efter det första dygnet ställs räddningsledare inför sitt svåraste dilemma. Tunga grävmaskiner flyttar betong snabbt, men ett enda felaktigt ryck i en balk kan få instabila våningsplan att sätta sig och krossa hålrum där överlevande ännu andas.</p>',
          '<p>Specialenheten från Rescue 1122 Sindh valde därför tillsammans med stadens brandmän att hålla tunga maskiner borta från de känsligaste partierna. I stället arbetade sig lagen metodiskt ned med skärbrännare, handverktyg, hinkar och fasta lyssningspauser i tystnad.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130g" alt="Specialutbildade stadsräddningsarbetare vid ett rasat flervåningshus">',
          '<figcaption>Specialutbildade stadsräddningslag arbetar vid rasade betongkonstruktioner med lyssningspauser och skonsam handgrävning så att luftfickor inte kollapsar. Arkivfoto: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>Tålamodet gav utdelning mitt på fredagen. Under en lyssningspaus uppfattade räddningsarbetarna dämpade rop på hjälp, kapade armeringsjärnet bit för bit och öppnade efter 54 timmar en smal passage in till det mörka utrymme där Muhammad Adil låg fastklämd utan vatten.</p>',
          '<h2>»Gud har räddat honom«</h2>',
          '<p>När den 28-årige arbetaren lyftes ut i dagsljuset på båren var han vid fullt medvetande och höjde handen mot de väntande familjerna. Samtidigt som han tackade Gud för livet berättade han genast att kollegorna Asim och Jibran också hade gett livstecken i mörkret.</p>',
          '<p>På akutsjukhuset JPMC kunde akutchefen dr Irfan Siddiqui kort därefter lämna ett sällsynt besked efter mer än två dygn under sex våningar betong: Adil hade inte ett enda benbrott. Han sattes genast på intensiv vätskebehandling och erbjöds krispsykologiskt stöd.</p>',
          '<p>Katastrofläkare fruktar annars det så kallade <em>crush</em>-syndromet vid långvariga instängningar, där slaggprodukter från sammanpressade muskler sköljer ut i blodomloppet när betongen lyfts bort. Snabb vätsketerapi var därför avgörande för att skydda njurar och cirkulation.</p>',
          '<h2>Byggärende slutade i gripanden</h2>',
          '<p>Parallellt med räddningen avslöjade handlingar från byggnadsmyndigheten Sindh Building Control Authority (SBCA) en grov avvikelse på adressen. Bygglovet från den 10 mars 2026 gällde enbart källare, bottenvåning och en övervåning — men på under ett år hade sex fulla våningar uppförts.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130g" alt="Täta bostadshus i flera våningar runt en smal gård i Karachi">',
          '<figcaption>Tät flervåningsbebyggelse i Karachi (Gulshan-e-Iqbal). Efter raset förseglade myndigheterna över två dussin närliggande fastigheter med olovliga påbyggnader. Foto: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Enligt pakistanska medier hade myndigheterna tidigare försökt stoppa extravåningarna, men byggherren hade bromsat rivningen med ett tillfälligt domstolsföreläggande medan bygget fortsatte. Polisen delgav tio personer misstanke om vållande till annans död, grep fyra och förseglade över två dussin grannfastigheter.</p>',
          '<p>Lördagen den 28 november steg dödssiffran till 11 bekräftade omkomna medan 10–11 arbetare alltjämt saknades. Mitt i den människoskapade tragedin står räddningen av Muhammad Adil kvar som beviset på vad en enda lyssningspaus och ett svagt rop kan betyda.</p>',
          '<hr>',
          '<h3>Källor och dokumentation</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27–28 november 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — uppgifter från Rescue 1122 Sindh, JPMC (dr Irfan Siddiqui) och Muhammad Adil.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Dawn</strong> (25–28 november 2026): Rapportering från Block 4, KAECHS vid Baloch Colony, polisens förundersökning (FIR) och gripanden.</li>',
          '<li><strong>Abb Takk News</strong> (28 november 2026): Uppdaterade dödssiffror samt SBCA-handlingar om bygglovet från den 10 mars 2026.</li>',
          '</ul>'
        ].join('\n')
      },
      en: {
        heroAlt: 'Traffic and multi-storey buildings along Shahrah-e-Faisal in Karachi near Baloch Colony',
        heroCap: 'Karachi’s main artery Shahrah-e-Faisal — a few hundred metres from Baloch Colony and KAECHS Block 4, where a six-storey building collapsed on 25 November 2026. Photo: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a> (cropped).',
        bodyHtml: [
          '<p class="lead"><em>When sirens fell quiet in the narrow lanes behind Baloch Colony on Friday afternoon, 27 November, the search had already lasted more than two days. Concrete dust still hung over Block 4 and hope behind the police cordon was fading when a voice suddenly sounded from the dark below.</em></p>',
          '<h2>Six storeys gave way</h2>',
          '<p>At 2.56 p.m. on Wednesday 25 November 2026, emergency calls poured in from KAECHS Block 4 near Shahrah-e-Faisal. On a plot of roughly 500 square metres, between 40 and 45 tradesmen were completing interior work inside a newly built six-storey structure.</p>',
          '<p>Inside one of the kitchens, 28-year-old marble worker Muhammad Adil stood alongside colleagues Asim and Jibran fitting stone slabs when load-bearing columns suddenly failed. Floor slabs pancaked in heavy layers of reinforced concrete, leaving only wedged beams to form a narrow air pocket.</p>',
          '<p>Within the first 24 hours, rescue crews brought 14 injured workers to Jinnah Postgraduate Medical Centre (JPMC), while three bodies were recovered the same evening. Dozens more remained buried beneath thousands of tonnes of masonry and twisted steel.</p>',
          '<aside class="factbox" aria-label="Overview of the Karachi rescue">',
          '<h3>54 hours beneath the concrete — key facts</h3>',
          '<ul>',
          '<li><strong>25 November 2026, 14:56:</strong> Six-storey building under completion in Block 4, KAECHS near Baloch Colony, collapses with 40–45 workers on site.</li>',
          '<li><strong>26 November:</strong> Rescue 1122 Sindh, KMC firefighters and the Chhipa Foundation hold back heavy excavators to protect survival voids.</li>',
          '<li><strong>27 November — hour 54:</strong> Hearing faint cries, urban rescue specialists dig in by hand and pull 28-year-old Muhammad Adil out alive without fractures.</li>',
          '<li><strong>28 November:</strong> Confirmed fatalities rise to 11, with 10–11 workers still missing beneath the lowest slabs.</li>',
          '</ul>',
          '</aside>',
          '<h2>Excavators ordered to halt</h2>',
          '<p>After the first day of a building collapse, incident commanders face their hardest choice. Heavy cranes clear concrete quickly, yet one wrong pull on a beam can shift unstable slabs and crush the pockets where survivors are still breathing.</p>',
          '<p>Sindh’s Urban Search and Rescue unit under Rescue 1122 therefore joined municipal firefighters in keeping heavy plant off the most delicate sections. Teams instead worked down methodically with cutting torches, hand tools, bucket chains and silent listening pauses.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130g" alt="Urban Search and Rescue specialists working on a collapsed concrete structure">',
          '<figcaption>Urban Search and Rescue specialists rely on listening pauses and careful hand digging so survival voids beneath collapsed floor slabs do not fail. File photo: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.en">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>That discipline paid off midday Friday. During a quiet check, rescuers picked up muffled cries for help, cut through rebar piece by piece and after 54 hours opened a narrow crawlway into the dark void where Muhammad Adil lay pinned without water.</p>',
          '<h2>“God saved him”</h2>',
          '<p>Carried into daylight on a stretcher, the 28-year-old worker was fully conscious and raised a hand toward waiting relatives. Thanking God for surviving, he immediately told rescuers that his colleagues Asim and Jibran had also called out in the dark.</p>',
          '<p>At JPMC emergency department, head physician Dr Irfan Siddiqui soon delivered rare news after more than two days beneath six storeys of concrete: Adil had suffered not a single bone fracture. Doctors began immediate intravenous fluid therapy and trauma counselling.</p>',
          '<p>Disaster physicians watch closely for crush syndrome after prolonged entrapment, when toxins from compressed muscle flood the bloodstream once weight is lifted. Rapid fluid resuscitation was vital to protect Adil’s kidneys and circulation.</p>',
          '<h2>Permit probe leads to arrests</h2>',
          '<p>Alongside the rescue, records from the Sindh Building Control Authority (SBCA) exposed a stark breach on the plot. The building plan approved on 10 March 2026 authorised only a basement, ground floor and one upper storey — yet six full storeys had risen within months.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130g" alt="Dense multi-storey residential blocks in Karachi">',
          '<figcaption>Dense apartment blocks in Karachi (Gulshan-e-Iqbal). Following the collapse, inspectors sealed more than two dozen nearby buildings carrying unauthorised extra floors. Photo: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>According to Pakistani media, regulators had previously moved to demolish the illegal upper floors, but the developer obtained an interim court stay order while construction continued. Police charged ten suspects with culpable homicide, arrested four and sealed over two dozen neighbouring sites.</p>',
          '<p>By Saturday 28 November, confirmed deaths reached 11 while 10–11 workers remained missing. Amid a preventable tragedy, Muhammad Adil’s survival stands as proof of what one listening pause and a faint cry beneath the rubble can achieve.</p>',
          '<hr>',
          '<h3>Sources and documentation</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27–28 November 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — Rescue 1122 Sindh, JPMC (Dr Irfan Siddiqui) and survivor statements.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Dawn</strong> (25–28 November 2026): Reporting from KAECHS Block 4 near Baloch Colony, police FIR, arrests and building closures.</li>',
          '<li><strong>Abb Takk News</strong> (28 November 2026): Updated casualty figures and SBCA records on the 10 March 2026 permit.</li>',
          '</ul>'
        ].join('\n')
      },
      no: {
        heroAlt: 'Trafikk og boligblokker langs hovedfartsåren Shahrah-e-Faisal i Karachi nær Baloch Colony',
        heroCap: 'Hovedfartsåren Shahrah-e-Faisal i Karachi — få hundre meter fra Baloch Colony og KAECHS Block 4, der et seksetasjes nybygg raste sammen 25. november 2026. Foto: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskåret).',
        bodyHtml: [
          '<p class="lead"><em>Da sirenene fredag ettermiddag 27. november ble dempet i de smale sidegatene bak Baloch Colony i Karachi, hadde leteaksjonen allerede vart i mer enn to døgn. Støvet hang fortsatt over tomten i Block 4, og håpet var i ferd med å svinne bak sperringene da en stemme plutselig lød nede fra mørket.</em></p>',
          '<h2>Seks etasjer ga etter</h2>',
          '<p>Onsdag 25. november 2026 klokken 14.56 kom de første nødanropene fra boligområdet KAECHS Block 4 tett ved hovedveien Shahrah-e-Faisal. På en tomt på rundt 500 kvadratmeter var mellom 40 og 45 håndverkere i gang med innvendig arbeid på et nybygg i seks etasjer.</p>',
          '<p>Inne på et av kjøkkenene sto den 28-årige marmorarbeideren Muhammad Adil sammen med kollegene Asim og Jibran og monterte steinplater da bærende søyler plutselig ga etter. Etasjeskillene falt sammen i tunge lag av armert betong, der bare skjevt fastkilte bjelker skapte en smal luftlomme.</p>',
          '<p>I løpet av det første døgnet klarte redningsmannskapet å hente ut 14 skadde arbeidere til Jinnah Postgraduate Medical Centre (JPMC), mens tre omkomne ble hentet ut samme kveld. Resten av arbeidslaget lå fortsatt begravet under flere tusen tonn murverk og stål.</p>',
          '<aside class="factbox" aria-label="Oversikt over redningsaksjonen i Karachi">',
          '<h3>54 timer under betongen — kort fortalt</h3>',
          '<ul>',
          '<li><strong>25. november 2026 kl. 14.56:</strong> Seksetasjes nybygg i Block 4, KAECHS ved Baloch Colony i Karachi, raser sammen med 40–45 håndverkere på plassen.</li>',
          '<li><strong>26. november:</strong> Rescue 1122 Sindh, Karachis brannvesen (KMC) og Chhipa-stiftelsen holder igjen tunge gravemaskiner for å skåne mulige luftlommer.</li>',
          '<li><strong>27. november — time 54:</strong> Spesialmannskap hører svake rop, graver seg inn for hånd og trekker 28-årige Muhammad Adil levende og uten benbrudd ut i lyset.</li>',
          '<li><strong>28. november:</strong> Dødstallet stiger til 11 bekreftede omkomne, mens 10–11 arbeidere fortsatt savnes under de nederste lagene.</li>',
          '</ul>',
          '</aside>',
          '<h2>Gravemaskinene ble stanset</h2>',
          '<p>Etter det første døgnet står redningsledere i sitt vanskeligste dilemma. Tunge gravemaskiner fjerner betong raskt, men ett feil trekk i en bjelke kan få ustabile dekker til å sette seg og knuse hulrommene der overlevende ennå puster.</p>',
          '<p>Spesialenheten fra Rescue 1122 Sindh valgte derfor i samspill med kommunens brannfolk å holde de store maskinene tilbake på de mest følsomme seksjonene. I stedet arbeidet lagene seg metodisk ned med skjærebrennere, håndverktøy, bøtter og faste lyttepauser i stillhet.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130g" alt="Spesialutdannede byredningsfolk ved et sammenrast etasjebygg">',
          '<figcaption>Spesialutdannede byredningslag arbeider ved sammenraste betongkonstruksjoner med faste lyttepauser og skånsom håndgraving slik at luftlommer ikke bryter sammen. Arkivfoto: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>Tålmodigheten bar frukter midt på fredagen. Under en lyttepause fanget redningsfolkene opp dempede rop om hjelp, skar armeringsjernet fri bit for bit og åpnet etter 54 timer en smal passasje inn til det mørke rommet der Muhammad Adil lå fastklemt uten vann.</p>',
          '<h2>«Gud har reddet ham»</h2>',
          '<p>Da den 28-årige arbeideren ble løftet ut i dagslyset på båren, var han ved full bevissthet og løftet hånden mot de ventende familiene. Mens han takket Gud for livet, fortalte han straks at kollegene Asim og Jibran også hadde gitt livstegn i mørket.</p>',
          '<p>På akuttsykehuset JPMC kunne akuttleder dr. Irfan Siddiqui kort etter overbringe en sjelden beskjed etter mer enn to døgn under seks etasjer betong: Adil hadde ingen benbrudd overhodet. Han ble straks satt på tett væskebehandling og tilbudt krisepsykologisk hjelp.</p>',
          '<p>Katastrofeleger frykter nettopp det såkalte <em>crush</em>-syndromet ved langvarige innesperringer, der avfallsstoffer fra sammenpressede muskler skyller ut i blodet når betongen løftes bort. Rask væsketerapi var derfor avgjørende for å beskytte nyrer og kretsløp.</p>',
          '<h2>Byggesak endte i pågripelser</h2>',
          '<p>Parallelt med redningen avslørte dokumenter fra bygningsmyndigheten Sindh Building Control Authority (SBCA) et grovt misforhold på adressen. Byggetillatelsen fra 10. mars 2026 ga kun lov til kjeller, første etasje og én andreetasje — men på under ett år var seks fulle etasjer reist.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130g" alt="Tette boligblokker i flere etasjer i Karachi">',
          '<figcaption>Tett etasjebebyggelse i Karachi (Gulshan-e-Iqbal). Etter kollapsen forseglet myndighetene over to dusin nærliggende eiendommer med ulovlige ekstraetasjer. Foto: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Ifølge pakistanske medier hadde myndighetene tidligere forsøkt å stanse de ulovlige etasjene, men byggherren bremset rivingen med en midlertidig rettsordre mens byggingen fortsatte. Politiet siktet ti personer for uaktsomt drap, pågrep fire og forseglet over to dusin nabobygg.</p>',
          '<p>Lørdag 28. november steg dødstallet til 11 bekreftede omkomne, mens 10–11 arbeidere fortsatt var savnet. Midt i den menneskeskapte tragedien står redningen av Muhammad Adil igjen som beviset på hva én lyttepause og et svakt rop kan bety.</p>',
          '<hr>',
          '<h3>Kilder og dokumentasjon</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27.–28. november 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — opplysninger fra Rescue 1122 Sindh, JPMC (dr. Irfan Siddiqui) og Muhammad Adil.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Dawn</strong> (25.–28. november 2026): Rapportering fra Block 4, KAECHS ved Baloch Colony, politiets straffesak (FIR) og pågripelser.</li>',
          '<li><strong>Abb Takk News</strong> (28. november 2026): Oppdaterte tapstall og SBCA-dokumenter om byggetillatelsen fra 10. mars 2026.</li>',
          '</ul>'
        ].join('\n')
      }
    },

    'ni-doegn-i-moerket-nepal-tunnel-redning-2026': {
      sv: {
        heroAlt: 'Ingång till ett underjordiskt vattenkraftverk i Rasuwa-distriktet i Nepal',
        heroCap: 'Ingången till en underjordisk vattenkraftsanläggning i Rasuwa-distriktet i norra Nepal — samma branta bergsdal där två arbetare i september 2026 drogs ut levande från Upper Trishuli-3A efter nio dygn bakom rasmassor. Foto: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>I tunnelräddningens historia går en oskriven gräns kring det femte dygnet där kyla, syrebrist och stigande vatten nästan alltid segrar. Vid Upper Trishuli-3A i norra Nepal hade nio hela dygn passerat när soldater fredag morgon den 4 september 2026 ropade in i en smal spricka — och fick svar.</em></p>',
          '<h2>Förseglad bakom sextio meter</h2>',
          '<p>Katastrofen började högt ovan trädgränsen på gränsen mellan Nepal och Tibet onsdag morgon den 26 augusti 2026. Ett våldsamt glaciär- och bergsskred utlöste en störtflod genom Rasuwa-dalen som Nepals utrikesminister Shisir Khanal kallade en »Himalaya-tsunami«.</p>',
          '<p>Flodvågen slet med sig broar, vägar och minst tolv vattenkraftsanläggningar. I Nepal och Tibet räknade myndigheter och nyhetsbyråer kort därefter mellan 1 280 och 1 308 bekräftade omkomna samt mellan 5 083 och över 5 600 saknade i höglandet.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130g" alt="Vattenmagasin och tunnelinlopp i Rasuwa-distriktet i Nepal">',
          '<figcaption>Vattenreservoar och tunnelinlopp i Rasuwa-distriktet. Enligt branschföreningen IPPAN saknades omkring 900 vattenkraftsarbetare vid tolv anläggningar efter flodvågen den 26 augusti 2026. Foto: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>Vid Upper Trishuli-3A hann den 30-årige förmannen Sanjay Sah precis varna 40–45 kollegor, sekunder innan slam, stenblock och trädstammar slog in i tunnelmynningen och släckte allt ljus.</p>',
          '<p>När strömmen slet bort kablar, lampor och ventilationsrör pressades de två mekaniska arbetarna längre in i berget där tunnelprofilen steg svagt uppåt. Den lilla höjdskillnaden hindrade smältvattnet från att fylla kammaren ända upp till taket.</p>',
          '<aside class="factbox" aria-label="Tidslinje för tunnelräddningen vid Upper Trishuli-3A">',
          '<h3>Nio dygn under berget — överblick</h3>',
          '<ul>',
          '<li><strong>26 augusti 2026:</strong> Glaciär- och bergsskred sänder en störtflod genom Rasuwa-distriktet och spärrar Upper Trishuli-3A med en 50–60 meter djup lerpropp.</li>',
          '<li><strong>27 augusti – 3 september:</strong> Nepals armé under brigadgeneral Raja Ram Basnet arbetar med experter från Indien, Kina och Sydkorea samt tunnelexperten Arnold Dix.</li>',
          '<li><strong>4 september 2026:</strong> Vid genombrottet hörs svaret <em>»hunchha«</em> ur mörkret. Sanjay Sah (30) och Kabir Maharjan (45) räddas ut och flygs till Katmandu.</li>',
          '</ul>',
          '</aside>',
          '<h2>Ett ord ur mörkret</h2>',
          '<p>Vattenmassornas tryck hade pressat lera, sten och snott stål till en 50 till 60 meter tjock propp. Den var nästan hård som våt betong men så instabil att grov sprängning kunde utlösa nya skred eller dränka luftfickor längre in.</p>',
          '<p>Tillsammans med den internationelle tunnelexperten Arnold Dix — känd från Silkyara-räddningen i Indien 2023 — grävde nepalesiska militäringenjörer sig meter för meter genom spärren trots regn och förstörda tillfartsvägar.</p>',
          '<p>Genombrottet kom fredag morgon den 4 september. När räddningsmanskapet fick upp en öppning och ropade in i mörkret att hjälpen var framme hördes ett hest <em>»hunchha«</em> — »ja« — tillbaka från bergväggen.</p>',
          '<p>Inne i mörkret hade männen tappat all känsla för dag och natt vid en konstant bergstemperatur på 12 till 15 grader. Utan ficklampor, klockor eller torra kläder höll de sig tätt ihop på en smal klipphylla ovanför smältvattnet.</p>',
          '<h2>Överlevde på droppvatten</h2>',
          '<p>Kort därefter bars 30-årige Sanjay Sah ut på ryggen av en soldat och höjde handen mot de gråtande anhöriga. Strax bakom följde den 45-årige arbetsledaren Kabir Maharjan på bår med händerna samlade i bönshälsningen <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130g" alt="Soldater ur Nepals armé vid en Mi-17-helikopter i Katmandu">',
          '<figcaption>Soldater ur Nepals armé vid en Mi-17-helikopter i Katmandu. Eftersom vägar och broar i ravinen spolats bort flögs båda överlevande direkt till sjukhus i huvudstaden. Arkivfoto: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Båda flögs med helikopter till Katmandu, där Maharjan lades in på intensivvård för uppvärmning medan Sahs tillstånd snabbt var stabilt. Från sjuksängen berättade Sah att de överlevt på kalla droppar från berget, en hög luftficka och oavbrutna <em>maha mantra</em>-böner.</p>',
          '<p>På sjukhuset i Katmandu väntade Kabir Maharjans bror Amir Maharjan och svägerskan Lakshmi Naini, som i nio dygn fruktat att syret i tunneln tagit slut. Återföreningen kablades ut världen över som bilden av räddningsmiraklet i Rasuwa.</p>',
          '<h2>Varning för Himalayas glaciärer</h2>',
          '<p>Nepals energiminister Biraj Bhakta Shrestha hyllade räddningen med orden: »Så länge det finns andetag finns det hopp!« Samtidigt uppgav kraftverksföreningen IPPAN att uppemot 557 personer fortfarande saknades enbart kring Trishuli-3A.</p>',
          '<p>Över tolv översvämmade kraftverk i dalgången bedömde branschföreningen att omkring 900 energiarbetare saknades totalt — varav uppemot 500 i underjordiska tunnlar där tillfartsvägarna låg begravda under lera och stenblock.</p>',
          '<p>För geologer står augustikatastrofen som en skarp varning om hur sårbara Himalayas tunnelkraftverk är när varmare temperaturer försvagar glaciärer och permafrost. Och mitt i sorgen förblev det viskade <em>»hunchha«</em> beviset på varför räddningslag gräver vidare långt efter sista frist.</p>',
          '<hr>',
          '<h3>Källor och dokumentation</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4 september 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — uppgifter från Upper Trishuli-3A, brigadgeneral Raja Ram Basnet, Biraj Bhakta Shrestha och Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> (4 september 2026): Intervjuer och sjukhusuppgifter om Sanjay Sah (30) och Kabir Maharjan (45) samt utrikesminister Shisir Khanals uttalanden.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>IPPAN</strong> (4–5 september 2026): Sammanställningar över drabbade vattenkraftverk samt intervallet i de officiella döds- och saknadsiffrorna.</li>',
          '</ul>'
        ].join('\n')
      },
      en: {
        heroAlt: 'Entrance to an underground hydropower facility carved into rock in Rasuwa District, Nepal',
        heroCap: 'Portal to an underground hydropower station in Rasuwa District in northern Nepal — the steep valley where two workers were pulled alive from Upper Trishuli-3A in September 2026 after nine days trapped behind rock debris. Photo: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>In tunnel rescue history, an unwritten threshold falls around day five, when cold, oxygen loss and rising water almost always prevail. At Upper Trishuli-3A in northern Nepal, nine full days had passed when soldiers shouted into a narrow breach on Friday morning, 4 September 2026 — and heard an answer.</em></p>',
          '<h2>Sealed behind sixty metres</h2>',
          '<p>The disaster began high above the tree line along the Nepal–Tibet border on Wednesday morning, 26 August 2026. A massive glacier and rockslide unleashed a torrent down the Rasuwa valley that Foreign Minister Shisir Khanal called a “Himalayan tsunami”.</p>',
          '<p>The surge swept away bridges, roads and at least twelve hydropower stations. Across Nepal and Tibet, officials and news agencies soon counted between 1,280 and 1,308 confirmed dead and between 5,083 and over 5,600 missing in the highlands.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130g" alt="Hydropower reservoir and tunnel intake surrounded by steep slopes in Rasuwa District, Nepal">',
          '<figcaption>Reservoir and tunnel intake in Rasuwa District. According to Nepal’s power producers’ association IPPAN, around 900 hydropower workers went missing across twelve sites after the 26 August 2026 surge. Photo: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>At Upper Trishuli-3A, 30-year-old mechanical foreman Sanjay Sah barely shouted a warning to 40–45 colleagues seconds before mud, boulders and tree trunks slammed into the portal and snuffed out all light.</p>',
          '<p>As the flood ripped out cables, lamps and ventilation ducts, the two mechanical workers were driven deeper into the mountain where the tunnel rose on a slight gradient. That modest elevation kept icy meltwater from filling the chamber to the roof.</p>',
          '<aside class="factbox" aria-label="Timeline of the Upper Trishuli-3A tunnel rescue">',
          '<h3>Nine days beneath the mountain — overview</h3>',
          '<ul>',
          '<li><strong>26 August 2026:</strong> Glacier and rockslide sends a flash flood down Rasuwa District, sealing Upper Trishuli-3A behind a 50–60-metre mud plug.</li>',
          '<li><strong>27 August – 3 September:</strong> Nepal’s Army under Brig. Gen. Raja Ram Basnet works alongside specialists from India, China and South Korea and tunnel expert Arnold Dix.</li>',
          '<li><strong>4 September 2026:</strong> Rescuers hear <em>“hunchha”</em> from the dark; Sanjay Sah (30) and Kabir Maharjan (45) are brought out alive and flown to Kathmandu.</li>',
          '</ul>',
          '</aside>',
          '<h2>One word from the dark</h2>',
          '<p>The force of the flood had compacted silt, cobbles and twisted steel into a 50-to-60-metre plug. Nearly as hard as wet concrete, it remained unstable enough that heavy blasting risked triggering fresh slides or flooding air pockets deeper inside.</p>',
          '<p>Working alongside international tunnelling specialist Arnold Dix — known globally from India’s 2023 Silkyara rescue — Nepali military engineers cut metre by metre through the blockage despite rain and washed-out mountain roads.</p>',
          '<p>Breakthrough came on Friday morning, 4 September. When vanguard rescuers opened a gap and called into the darkness in Nepali that help had arrived, a hoarse <em>“hunchha”</em> — “okay” — echoed back from the rock wall.</p>',
          '<p>Inside pitch darkness, the pair had lost all sense of day and night in constant mountain temperatures of 12 to 15 degrees Celsius. Without torches, watches or dry clothes, they huddled together on a narrow rock ledge above the meltwater.</p>',
          '<h2>Surviving on seepage water</h2>',
          '<p>Moments later, 30-year-old Sanjay Sah was carried into daylight on a soldier’s back, raising a hand toward weeping relatives. Right behind came 45-year-old supervisor Kabir Maharjan on a stretcher, palms pressed together in a silent <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130g" alt="Nepali Army soldiers beside an Mi-17 helicopter in Kathmandu">',
          '<figcaption>Nepali Army personnel beside an Mi-17 helicopter in Kathmandu. With gorge roads and bridges swept away, both survivors were airlifted straight to hospital in the capital. File photo: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Both men were airlifted to Kathmandu, where Maharjan entered intensive care for rewarming while Sah was quickly declared stable. From his hospital bed, Sah explained they survived on cold rock seepage, a high air pocket and continuous <em>maha mantra</em> prayers.</p>',
          '<p>Waiting at the Kathmandu hospital were Kabir Maharjan’s brother Amir Maharjan and sister-in-law Lakshmi Naini, who had feared for nine days that oxygen inside the tunnel had long run out. Their reunion soon became the defining image of Rasuwa’s miracle.</p>',
          '<h2>Warning for Himalayan glaciers</h2>',
          '<p>Energy Minister Biraj Bhakta Shrestha hailed the rescue with the words: “As long as there is breath, there is hope!” Yet Nepal’s power producers’ association IPPAN reported up to 557 people still missing around Trishuli-3A alone.</p>',
          '<p>Across twelve flooded hydropower sites in the valley, the industry body estimated roughly 900 energy workers missing in total — up to 500 inside underground tunnels whose access roads remained buried beneath mud and fallen rock.</p>',
          '<p>For geologists, the August disaster stands as a stark warning of how exposed Himalayan tunnel plants are as warming weakens glaciers and permafrost. Amid the grief, that whispered <em>“hunchha”</em> proved why rescue crews keep digging long past every textbook limit.</p>',
          '<hr>',
          '<h3>Sources and documentation</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4 September 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — Upper Trishuli-3A dispatch quoting Brig. Gen. Raja Ram Basnet, Biraj Bhakta Shrestha and Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> (4 September 2026): Hospital interviews on Sanjay Sah (30) and Kabir Maharjan (45) and statements by Foreign Minister Shisir Khanal.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>IPPAN</strong> (4–5 September 2026): Assessments of damaged hydropower projects and official casualty ranges across Nepal and Tibet.</li>',
          '</ul>'
        ].join('\n')
      },
      no: {
        heroAlt: 'Inngang til et underjordisk vannkraftverk i Rasuwa-distriktet i Nepal',
        heroCap: 'Inngangen til et underjordisk vannkraftanlegg i Rasuwa-distriktet i Nord-Nepal — samme bratte fjelldal der to arbeidere i september 2026 ble trukket levende ut fra Upper Trishuli-3A etter ni døgn bak steinmasser. Foto: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>I tunnelredningens historie går det en uskreven grense rundt det femte døgnet, der kulde, oksygenmangel og stigende vann nesten alltid vinner. Ved Upper Trishuli-3A i Nord-Nepal var ni hele døgn passert da soldater fredag morgen 4. september 2026 ropte inn i en smal spalte — og fikk svar.</em></p>',
          '<h2>Forseglet bak seksti meter</h2>',
          '<p>Katastrofen startet høyt over tregrensen på grensen mellom Nepal og Tibet onsdag morgen 26. august 2026. Et voldsomt bre- og fjellskred utløste en styrtflom gjennom Rasuwa-dalen som Nepals utenriksminister Shisir Khanal kalte en «Himalaya-tsunami».</p>',
          '<p>Flombølgen rev med seg broer, veier og minst tolv vannkraftanlegg. På tvers av Nepal og Tibet talte myndigheter og nyhetsbyråer kort etter mellom 1 280 og 1 308 bekreftede omkomne samt mellom 5 083 og over 5 600 savnede i høylandet.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130g" alt="Vannmagasin og tunnelinnløp i Rasuwa-distriktet i Nepal">',
          '<figcaption>Vannmagasin og tunnelinnløp i Rasuwa-distriktet. Ifølge bransjeforeningen IPPAN var rundt 900 vannkraftarbeidere savnet ved tolv anlegg etter flombølgen 26. august 2026. Foto: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>Ved Upper Trishuli-3A rakk den 30-årige formannen Sanjay Sah akkurat å varsle 40–45 kolleger, sekunder før slam, kampestein og trestammer slo inn i tunnelåpningen og slukket alt lys.</p>',
          '<p>Mens strømmen rev med seg kabler, lysarmaturer og ventilasjonsrør, ble de to mekaniske arbeiderne presset lenger inn i fjellet der tunnelprofilen steg svakt oppover. Den lille høydeforskjellen hindret smeltevannet i å fylle kammeret helt opp til taket.</p>',
          '<aside class="factbox" aria-label="Tidslinje for tunnelredningen ved Upper Trishuli-3A">',
          '<h3>Ni døgn under fjellet — oversikt</h3>',
          '<ul>',
          '<li><strong>26. august 2026:</strong> Bre- og fjellskred sender en styrtflom gjennom Rasuwa-distriktet og sperrer Upper Trishuli-3A med en 50–60 meter dyp gjørmepropp.</li>',
          '<li><strong>27. august – 3. september:</strong> Nepals hær under brigadegeneral Raja Ram Basnet arbeider sammen med eksperter fra India, Kina og Sør-Korea samt tunnelekspert Arnold Dix.</li>',
          '<li><strong>4. september 2026:</strong> Ved gjennombruddet lyder svaret <em>«hunchha»</em> fra mørket. Sanjay Sah (30) og Kabir Maharjan (45) reddes ut og flys til Katmandu.</li>',
          '</ul>',
          '</aside>',
          '<h2>Ett ord fra mørket</h2>',
          '<p>Vannmassenes trykk hadde presset gjørme, rullestein og vridd stål sammen til en 50 til 60 meter tykk propp. Den var nesten hard som våt betong, men så ustabil at grov sprengning kunne utløse nye skred eller oversvømme luftlommer lenger inne.</p>',
          '<p>Sammen med den internasjonale tunneleksperten Arnold Dix — kjent fra Silkyara-redningen i India i 2023 — gravde nepalske militæringeniører seg meter for meter gjennom sperringen tross regn og ødelagte tilførselsveier.</p>',
          '<p>Gjennombruddet kom fredag morgen 4. september. Da redningsfolkene fikk åpnet et hull og ropte inn i mørket på nepalsk at hjelpen var fremme, lød et hest <em>«hunchha»</em> — «ja» — tilbake fra fjellveggen.</p>',
          '<p>Inne i mørket hadde mennene mistet enhver følelse av dag og natt ved en konstant fjelltemperatur på 12 til 15 grader. Uten lommelykter, klokker eller tørre klær holdt de seg tett sammen på en smal fjellhylle over smeltevannet.</p>',
          '<h2>Overlevde på sivevann</h2>',
          '<p>Kort etter ble 30-årige Sanjay Sah båret ut på ryggen av en soldat og løftet hånden mot de gråtende pårørende. Like bak fulgte den 45-årige arbeidslederen Kabir Maharjan på båre med hendene samlet i bønnehilsenen <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130g" alt="Soldater fra Nepals hær ved et Mi-17-helikopter i Katmandu">',
          '<figcaption>Soldater fra Nepals hær ved et Mi-17-helikopter i Katmandu. Fordi veier og broer i juvet var skylt bort, ble begge overlevende fløyet direkte til sykehus i hovedstaden. Arkivfoto: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Begge ble fløyet med helikopter til Katmandu, der Maharjan kom på intensivavdeling for oppvarming mens Sahs tilstand raskt var stabil. Fra sykesengen fortalte Sah at de overlevde på kalde sivedråper fra fjellet, en høy luftlomme og uavbrutte <em>maha mantra</em>-bønner.</p>',
          '<p>På sykehuset i Katmandu ventet Kabir Maharjans bror Amir Maharjan og svigerinnen Lakshmi Naini, som i ni døgn hadde fryktet at oksygenet i tunnelen for lengst var brukt opp. Gjenforeningen gikk få timer senere verden rundt som bildet på redningsmirakelet i Rasuwa.</p>',
          '<h2>Advarsel om Himalayas breer</h2>',
          '<p>Nepals energiminister Biraj Bhakta Shrestha hyllet redningen med ordene: «Så lenge det er pust, er det håp!» Samtidig opplyste kraftverksforeningen IPPAN at opptil 557 personer fortsatt var savnet bare rundt Trishuli-3A.</p>',
          '<p>På tvers av tolv oversvømte kraftverk i dalføret anslo bransjeforeningen at rundt 900 energiarbeidere totalt var savnet — opptil 500 i underjordiske tunneler der tilførselsveiene fortsatt lå begravet under gjørme og steinras.</p>',
          '<p>For geologer står augustkatastrofen som et alvorlig varsel om hvor sårbare Himalayas hundrevis av tunnelkraftverk er når varmere vintre og somre svekker breer og permafrost. Og midt i sorgen forble det hviskede <em>«hunchha»</em> beviset på hvorfor redningsfolk graver videre lenge etter siste frist.</p>',
          '<hr>',
          '<h3>Kilder og dokumentasjon</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4. september 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — opplysninger fra Upper Trishuli-3A, brigadegeneral Raja Ram Basnet, Biraj Bhakta Shrestha og Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> (4. september 2026): Intervjuer og sykehusopplysninger om Sanjay Sah (30) og Kabir Maharjan (45) samt utenriksminister Shisir Khanals uttalelser.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>IPPAN</strong> (4.–5. september 2026): Oversikter over rammede vannkraftverk samt intervallet i de offisielle tapstallene.</li>',
          '</ul>'
        ].join('\n')
      }
    },

    'us-and-them-danmark-klogere-end-busreklamer-2026': {
      sv: {
        heroAlt: 'Köpenhamnsk Movia-linje 7A på Vesterbrogade mellan hyreshus och cyklister',
        heroCap: 'Stadsbussarna i gatubilden har i åratal använts som rullande reklampelare för politiska enfrågeslogans som nästan ingen kan säga emot. Arkivfoto från Vesterbrogade: Leif Jørgensen / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (beskuren).',
        bodyHtml: [
          '<p><em>Ledare. Texten ger uttryck för redaktionens hållning.</em></p>',
          '<p>När Pink Floyd 1973 gav ut »Us and Them« på albumet <em>The Dark Side of the Moon</em> satte Roger Waters och Richard Wright ton till maktens äldsta hantverk: konsten att dra ett kritstreck mellan helt vanliga människor och få dem att tro att grannen på andra sidan är fienden.</p>',
          '<h2>En sång om klyftor</h2>',
          '<p>Mer än ett halvt sekel senare lever receptet vidare i dansk politik. Varje gång ett komplicerat samhällsproblem pressas in i en rå berättelse om »vi« och »dem« bygger man inte ett starkare land. Man ber bara medborgarna att se ned på hela befolkningsgrupper i stället för att kräva dokumenterade lösningar.</p>',
          '<p>Men i Danmark är vi klokare än så. De allra flesta danskar möter dagligen kollegor, grannar, hantverkare och sjuksköterskor oavsett bakgrund utan att hetsas upp av förenklade fiendebilder. Vi behöver inte nöja oss med billig retorik som gör medmänniskor till statister i en evig värderingsstrid.</p>',
          '<p>När ett parti talar ned till bestämda befolkningsgrupper på förmiddagen och målar glansbilder på eftermiddagen urholkas tilliten till det offentliga samtalet. Väljarna märker snabbt att konflikten sällan löser ett enda problem i sjukvården, skolan eller rättsstaten, utan främst tjänar nästa opinionsmätning.</p>',
          '<h2>Reklamen bak på bussen</h2>',
          '<p>Samma underskattning av väljarna syns när den hårda uppdelningen plötsligt kläs i ofarlig trevnad. Många minns en bussreklam från Dansk Folkeparti där hela budskapet i praktiken löd att partiet står på djurens sida. Tanken infinner sig direkt vid hållplatsen: Det gör jag också — men jag röstar inte på Dansk Folkeparti för det.</p>',
          '<p>Greppet är långt ifrån slumpmässigt. När valforskaren Kasper Møller Hansen vid Köpenhamns universitet i <em>Berlingske</em> granskade partiernas annonsutgifter var Dansk Folkeparti Folketingets klart mest annonserande parti med kampanjer på tåg, affischer och stadsbussar om bland annat djurskydd och äldremat. Partiets egen Søren Søndergaard kallade öppet linjen för en »feelgoodkampanj«.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/us-and-them-2026/folketingssalen-christiansborg.jpg?v=20261130j" alt="Folketingssalen på Christiansborg sedd uppifrån med talarstolen och ledamöternas platser">',
          '<figcaption>I Folketingssalen på Christiansborg har avståndet mellan bussreklamernas löften och den konkreta lagstiftningen flera gånger påtalats — bland annat under debatten om långa djurtransporter riksdagsåret 2018–19. Foto: Antony-22 / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (beskuren).</figcaption>',
          '</figure>',
          '<h2>Känslor på skattebetalarnas nota</h2>',
          '<p>Även i själva Folketingssalen har motsägelsen väckt uppmärksamhet. Under första behandlingen av beslutsförslag B 66 om långa djurtransporter 2018–19 påpekades det direkt från talarstolen att kattungar på Dansk Folkepartis bussreklamer klingar ihåligt när man samtidigt röstar om skarpa tidsgränser för transporter inom EU.</p>',
          '<p>För vem står egentligen i morgonregnet vid en dansk busshållplats och hoppas att hundar, katter eller kalvar ska ha ett eländigt liv? Nästan ingen. Man kunde lika gärna köpa bakstammen på linje 7A och med versaler förkunna att partiet går in för frisk luft och nybakat morgonbröd på söndagar.</p>',
          '<aside class="faktaboks">',
          '<h4>Kort förklarat: Banalitetens politiska kalkyl</h4>',
          '<p>Danska partier får årligen offentligt partistöd per avgiven röst utan krav på utredningsarbete eller lagförberedelse. När pengarna läggs på rullande självklarheter i gatubilden blandas vanlig mänsklig anständighet medvetet ihop med partipolitiskt stöd.</p>',
          '</aside>',
          '<h2>Väljarna genomskådar tricket</h2>',
          '<p>Summa summarum är mekanismen lätt att genomskåda: När ett parti försöker skörda röster på en självklarhet som nästan varje medborgare kan känna igen sig i liknar det ett försök till billigt köpta röster — dessutom betalt med väljarnas egna skattekronor via partistödet.</p>',
          '<p>Just därför är fri och oberoende journalistik med öppna, korsrefererade källor så avgörande i en tid av skarp politisk marknadsföring. När reklambyråerna krymper komplexa lagförslag till tre vänliga ord på en bussruta är det pressens uppgift att öppna utskottsbetänkandena, granska omröstningarna och visa vad som faktiskt står på raderna under.</p>',
          '<p>Att tycka om djur är vanlig anständighet, inte ett partiprogram och absolut ingen fribiljett till att sälja resten av butiken med klyftor mellan befolkningsgrupper. Den danska demokratin är starkast när vi insisterar på källor, nyanser och sakliga argument — och låter de banala bussreklamerna rulla vidare utan vår röst.</p>',
          '<hr>',
          '<h2>Källor och dokumentation</h2>',
          '<p class="kilder"><strong>Pink Floyd</strong> (1973): »Us and Them« (text av Roger Waters, musik av Richard Wright), utgiven på <em>The Dark Side of the Moon</em>, Harvest Records. · <strong>Berlingske</strong> (24 januari 2017): <em>DF er det mest annoncerende parti</em> — intervju med valforskaren Kasper Møller Hansen (Köpenhamns universitet) och folketingsledamoten Søren Søndergaard (DF). · <strong>Folketingets forhandlinger</strong> (31 januari 2019): 1:a behandlingen av beslutsförslag nr B 66 om långa djurtransporter, samlingen 2018–19, ft.dk.</p>'
        ].join('\n')
      },
      en: {
        heroAlt: 'Copenhagen Movia bus route 7A on Vesterbrogade between apartment buildings and cyclists',
        heroCap: 'For years, city buses in Denmark have served as rolling billboards for single-line political slogans almost nobody could possibly disagree with. File photo from Vesterbrogade: Leif Jørgensen / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (cropped).',
        bodyHtml: [
          '<p><em>Editorial. This column expresses the view of the editorial board.</em></p>',
          '<p>When Pink Floyd released “Us and Them” on <em>The Dark Side of the Moon</em> in 1973, Roger Waters and Richard Wright set music to power’s oldest craft: drawing a chalk line between ordinary people and convincing them that the neighbour on the other side is the enemy.</p>',
          '<h2>A song about division</h2>',
          '<p>More than half a century later, that formula remains alive in Danish politics. Every time a complex civic challenge is squeezed into a crude tale of “us” and “them”, nobody builds a stronger country. Voters are merely asked to look down on entire groups of fellow citizens instead of demanding documented solutions.</p>',
          '<p>Yet Denmark is wiser than that. Most Danes work alongside colleagues, neighbours, tradespeople and nurses of every background each day without falling for caricatured enemies. We do not need to settle for cheap rhetoric that turns fellow residents into props in a permanent culture war.</p>',
          '<p>When a party talks down to specific communities in the morning and hands out feel-good postcards in the afternoon, public trust erodes. Citizens quickly notice that manufactured division rarely fixes a single hospital ward, classroom or courtroom — it mostly serves the next opinion poll.</p>',
          '<h2>The slogan on the bus</h2>',
          '<p>The same underestimation of voters appears when hard division is suddenly wrapped in cosy, harmless warmth. Many Danes will recall a bus advertisement from the Danish People’s Party (Dansk Folkeparti) whose entire message boiled down to being in favour of animals. Standing at the bus stop, one thought immediately springs to mind: So am I — yet I am not in favour of the Danish People’s Party.</p>',
          '<p>That tactic is anything but accidental. When election researcher Kasper Møller Hansen of the University of Copenhagen examined party ad spending in <em>Berlingske</em>, the Danish People’s Party stood out as parliament’s heaviest advertiser by far, plastering trains, billboards and city buses with campaigns on animal welfare and elderly meals. Party MP Søren Søndergaard openly described the approach as a “feel-good campaign”.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/us-and-them-2026/folketingssalen-christiansborg.jpg?v=20261130j" alt="The chamber of the Danish Parliament, Folketinget, at Christiansborg Palace in Copenhagen">',
          '<figcaption>Inside the chamber of Folketinget at Christiansborg Palace, lawmakers have repeatedly pointed out the gap between feel-good bus slogans and actual parliamentary votes — including during the 2018–19 debate on long-distance animal transport. Photo: Antony-22 / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (cropped).</figcaption>',
          '</figure>',
          '<h2>Sentiment on the public tab</h2>',
          '<p>Even from the rostrum of Folketinget itself, the contradiction drew sharp remarks. During the first reading of parliamentary motion B 66 on long-distance livestock transport in the 2018–19 session, speakers noted directly that kittens on Danish People’s Party bus ads ring hollow when parliament actually votes on strict transport limits inside the EU.</p>',
          '<p>After all, who stands in the Tuesday morning rain at a Danish bus stop hoping that dogs, cats or calves have a miserable day? Virtually nobody. A party might just as well rent the back of bus 7A to announce in bold capitals that it strongly supports fresh air and warm Sunday rolls.</p>',
          '<aside class="faktaboks">',
          '<h4>In brief: The arithmetic of political banality</h4>',
          '<p>Danish parties receive annual tax-funded state subsidies per vote cast, with no obligation to spend the money on policy research or legislative drafting. Turning those public funds into rolling truisms deliberately blurs the line between basic human decency and partisan endorsement.</p>',
          '</aside>',
          '<h2>Voters see through the trick</h2>',
          '<p>Summa summarum, the mechanism is transparent: trying to harvest ballots with a truism that virtually every citizen already recognises in themselves looks suspiciously like trying to buy cheap votes — paid for, ironically, with taxpayers’ own public party subsidies.</p>',
          '<p>That is precisely why independent journalism built on open, cross-referenced sources matters when political marketing grows louder. When ad agencies shrink complex legislation into three friendly words on a bus window, a free press is there to open committee reports, check roll-call votes and show what is actually written underneath.</p>',
          '<p>Caring about animals is basic decency, not a party platform — and certainly not a free pass to sell the rest of the shop’s divisive politics. Danish democracy is strongest when we insist on sources, nuance and real arguments, and let banal bus ads roll past without our vote.</p>',
          '<hr>',
          '<h2>Sources and documentation</h2>',
          '<p class="kilder"><strong>Pink Floyd</strong> (1973): “Us and Them” (lyrics by Roger Waters, music by Richard Wright), <em>The Dark Side of the Moon</em>, Harvest Records. · <strong>Berlingske</strong> (24 January 2017): <em>DF er det mest annoncerende parti</em> — interview with Prof. Kasper Møller Hansen (University of Copenhagen) and MP Søren Søndergaard (DF) on bus, rail and outdoor ad spending. · <strong>Proceedings of Folketinget</strong> (31 January 2019): First reading of parliamentary motion B 66 on long-distance animal transport, 2018–19 session, ft.dk.</p>'
        ].join('\n')
      },
      no: {
        heroAlt: 'Københavnsk Movia-linje 7A på Vesterbrogade mellom bygårder og syklister',
        heroCap: 'Bybussene i gatebildet er i årevis blitt brukt som rullende reklamesøyler for politiske enkeltslagord som nesten ingen kan være uenig i. Arkivfoto fra Vesterbrogade: Leif Jørgensen / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (beskåret).',
        bodyHtml: [
          '<p><em>Leder. Teksten gir uttrykk for redaksjonens holdning.</em></p>',
          '<p>Da Pink Floyd i 1973 ga ut «Us and Them» på albumet <em>The Dark Side of the Moon</em>, satte Roger Waters og Richard Wright lyd på maktens eldste håndverk: kunsten å trekke en krittstrek mellom helt vanlige mennesker og innbille dem at naboen på den andre siden er fienden.</p>',
          '<h2>En sang om skiller</h2>',
          '<p>Mer enn et halvt århundre senere lever oppskriften videre i dansk politikk. Hver gang en komplisert samfunnsoppgave presses ned i en rå fortelling om «oss» og «dem», bygger man ikke et sterkere land. Man ber bare innbyggerne om å se ned på hele befolkningsgrupper i stedet for å kreve dokumenterte løsninger.</p>',
          '<p>Men i Danmark er vi klokere enn det. De aller fleste dansker møter hver dag kolleger, naboer, håndverkere og sykepleiere på tvers av bakgrunn uten å la seg hisse opp av karikerte fiendebilder. Vi trenger ikke la oss avspise med billig retorikk som gjør medborgere til statister i en evig verdikamp.</p>',
          '<p>Når et parti snakker ned til bestemte befolkningsgrupper om formiddagen og maler glansbilder om ettermiddagen, undergraves tilliten til den offentlige samtalen. Velgerne oppdager raskt at konflikten sjelden løser et eneste problem på sykehusene, i skolen eller i rettsstaten, men først og fremst tjener neste meningsmåling.</p>',
          '<h2>Reklamen bak på bussen</h2>',
          '<p>Den samme undervurderingen av velgerne viser seg når den harde oppdelingen plutselig pakkes inn i ufarlig kos. Mange vil huske en bussreklame fra Dansk Folkeparti der hele budskapet i praksis lød at partiet går inn for dyrene. Tanken melder seg umiddelbart på holdeplassen: Det gjør da jeg også — men jeg går ikke inn for Dansk Folkeparti av den grunn.</p>',
          '<p>Grepet er langt fra tilfeldig. Da valgforsker Kasper Møller Hansen ved Københavns Universitet i <em>Berlingske</em> gjennomgikk partienes annonsebruk, var Dansk Folkeparti Folketingets suverent mest annonserende parti med kampanjer på tog, plakater og bybusser om blant annet dyrevelferd og eldremat. Partiets egen Søren Søndergaard kalte åpent linjen en «feelgoodkampanje».</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/us-and-them-2026/folketingssalen-christiansborg.jpg?v=20261130j" alt="Folketingssalen på Christiansborg sett ovenfra med talerstolen og representantenes plasser">',
          '<figcaption>I Folketingssalen på Christiansborg er avstanden mellom bussreklamenes løfter og den konkrete lovgivningen flere ganger blitt påtalt — blant annet under forhandlingene om lange dyretransporter i sesjonen 2018–19. Foto: Antony-22 / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a> (beskåret).</figcaption>',
          '</figure>',
          '<h2>Følelser på offentlig regning</h2>',
          '<p>Også i selve Folketingssalen har selvmotsigelsen vakt oppsikt. Under førstegangsbehandlingen av beslutningsforslag B 66 om lange dyretransporter i folketingsåret 2018–19 ble det direkte bemerket fra talerstolen at kattunger på Dansk Folkepartis bussreklamer klinger hult når det samtidig skal stemmes over konkrete tidsgrenser i EU.</p>',
          '<p>For hvem står egentlig i morgenregnet på en dansk bussholdeplass og ønsker at hunder, katter eller kalver skal ha et elendig liv? Nesten ingen. Man kunne like gjerne kjøpt bakenden på linje 7A og skrevet med store bokstaver at partiet går inn for frisk luft og varme rundstykker om søndagen.</p>',
          '<aside class="faktaboks">',
          '<h4>Kort fortalt: Banalitetens politiske regnestykke</h4>',
          '<p>Danske partier mottar hvert år offentlig partistøtte per avgitt stemme uten krav om utredningsarbeid eller lovforberedelse. Når midlene brukes på rullende selvfølgeligheter i bybildet, forveksles vanlig menneskelig anstendighet bevisst med partipolitisk støtte.</p>',
          '</aside>',
          '<h2>Velgerne gjennomskuer trikset</h2>',
          '<p>Summa summarum er mekanismen lett å gjennomskue: Når et parti forsøker å høste stemmer på en selvfølgelighet som nesten alle borgere kjenner seg igjen i, minner det mistenkelig om et forsøk på billig kjøpte stemmer — attpåtil betalt med velgernes egne skattekroner gjennom partistøtten.</p>',
          '<p>Nettopp derfor er fri og uavhengig journalistikk med åpne, kryssrefererte kilder så avgjørende i en tid med skarp politisk markedsføring. Når reklamebyråene reduserer komplekse lovforslag til tre vennlige ord på en bussrute, er det pressens oppgave å åpne komitéinnstillingene, sjekke voteringene og vise hva som faktisk står på linjene under.</p>',
          '<p>Å være glad i dyr er vanlig anstendighet, ikke et partiprogram, og slett ikke et frikort til å selge resten av butikken med splittelse mellom befolkningsgrupper. Det danske folkestyret står sterkest når vi insisterer på kilder, nyanser og saklige argumenter — og lar de banale bussreklamene kjøre videre uten vår stemme.</p>',
          '<hr>',
          '<h2>Kilder og dokumentasjon</h2>',
          '<p class="kilder"><strong>Pink Floyd</strong> (1973): «Us and Them» (tekst av Roger Waters, musikk av Richard Wright), utgitt på <em>The Dark Side of the Moon</em>, Harvest Records. · <strong>Berlingske</strong> (24. januar 2017): <em>DF er det mest annoncerende parti</em> — intervju med valgforsker Kasper Møller Hansen (Københavns Universitet) og folketingsmedlem Søren Søndergaard (DF). · <strong>Folketingets forhandlinger</strong> (31. januar 2019): 1. behandling av beslutningsforslag nr. B 66 om lange dyretransporter, sesjonen 2018–19, ft.dk.</p>'
        ].join('\n')
      }
    }
  };

  /* 1) Registrér titler, manchetter og kickere i window.NORDLYS_INDHOLD */
  try {
    window.NORDLYS_INDHOLD = window.NORDLYS_INDHOLD || {};
    for (var s = 0; s < SPROG.length; s++) {
      var sp = SPROG[s];
      window.NORDLYS_INDHOLD[sp] = window.NORDLYS_INDHOLD[sp] || {};
      var pakke = window.NORDLYS_INDHOLD[sp];
      for (var slug in ARTIKLER) {
        if (!Object.prototype.hasOwnProperty.call(ARTIKLER, slug)) continue;
        if (ARTIKLER[slug][sp]) {
          pakke[slug] = ARTIKLER[slug][sp];
        }
      }
    }
  } catch (_) {}

  /* 2) Registrér kicker-ord og faste fraser i NORDLYS_KAT & NORDLYS_FRASER */
  try {
    window.NORDLYS_KAT = window.NORDLYS_KAT || {};
    var kat = {
      'Kultur & Samfund': ['Kultur & Samhälle', 'Culture & Society', 'Kultur & Samfunn'],
      'Solstrålehistorien': ['Solskenshistorien', 'Daily Bright Spot', 'Solskinnshistorien'],
      'Udland & Mirakler': ['Utrikes & Mirakel', 'World & Miracles', 'Utland & Mirakler'],
      'Samfund & Demokrati': ['Samhälle & Demokrati', 'Society & Democracy', 'Samfunn & Demokrati'],
      'Leder': ['Ledare', 'Editorial', 'Leder'],
      'Mirakler': ['Mirakel', 'Miracles', 'Mirakler'],
      'Reportage': ['Reportage', 'Feature', 'Reportasje'],
      'Baggrund': ['Bakgrund', 'Background', 'Bakgrunn']
    };
    for (var k in kat) {
      if (Object.prototype.hasOwnProperty.call(kat, k)) {
        window.NORDLYS_KAT[k] = kat[k];
      }
    }
  } catch (_) {}

  try {
    window.NORDLYS_FRASER = window.NORDLYS_FRASER || {};
    var fr = {
      'Skrevet med hjælp fra Arena AI': ['Skriven med hjälp av Arena AI', 'Written with the help of Arena AI', 'Skrevet med hjelp fra Arena AI'],
      'Redigeret i samarbejde med Arena AI': ['Redigerad i samarbete med Arena AI', 'Edited in collaboration with Arena AI', 'Redigert i samarbeid med Arena AI'],
      'Redaktionel oversættelse': ['Redaktionell översättning', 'Editorial translation', 'Redaksjonell oversettelse'],
      'Læs på originalsproget (dansk)': ['Läs på originalspråket (danska)', 'Read in the original language (Danish)', 'Les på originalspråket (dansk)'],
      'Denne artikel er redaktionelt oversat til': ['Den här artikeln är redaktionellt översatt till', 'This article is editorially translated into', 'Denne artikkelen er redaksjonelt oversatt til'],
      'læsning': ['läsning', 'read', 'lesning']
    };
    for (var fk in fr) {
      if (Object.prototype.hasOwnProperty.call(fr, fk) && !window.NORDLYS_FRASER[fk]) {
        window.NORDLYS_FRASER[fk] = fr[fk];
      }
    }
  } catch (_) {}

  /* 3) Registrér fulde kuraterede artikelkroppe i window.NORDLYS_KURATERET */
  try {
    window.NORDLYS_KURATERET = window.NORDLYS_KURATERET || {};
    for (var kSlug in KURATERET) {
      if (Object.prototype.hasOwnProperty.call(KURATERET, kSlug)) {
        window.NORDLYS_KURATERET[kSlug] = KURATERET[kSlug];
      }
    }
  } catch (_) {}

  /* 4) Anvend kurateret brødtekst + hero-tekst ved sprogskift */
  var daOriginal = null;
  function aktuelSlug() {
    try {
      var m = (window.location.pathname || '').match(/\/articles\/([^\/?#]+)\.html/i);
      return m ? m[1] : null;
    } catch (_) { return null; }
  }

  function anvendKurateret(lang) {
    var slug = aktuelSlug();
    if (!slug || !KURATERET[slug]) return;
    var body = document.querySelector('article .article-body');
    var h1 = document.querySelector('.article-head h1');
    var dek = document.querySelector('.article-head .article-dek');
    var kicker = document.querySelector('.article-head .kicker');
    var heroImg = document.querySelector('figure.article-hero img');
    var heroCap = document.querySelector('figure.article-hero figcaption');
    if (!body) return;

    if (!daOriginal) {
      daOriginal = {
        bodyHtml: body.innerHTML,
        h1: h1 ? h1.textContent : '',
        dek: dek ? dek.textContent : '',
        kicker: kicker ? kicker.textContent : '',
        heroAlt: heroImg ? heroImg.getAttribute('alt') : '',
        heroCap: heroCap ? heroCap.innerHTML : ''
      };
    }

    var meta = ARTIKLER[slug] && ARTIKLER[slug][lang];
    if (meta) {
      if (h1) h1.textContent = meta.t;
      if (dek) dek.textContent = meta.d;
      if (kicker) kicker.textContent = meta.k;
    }

    if (lang === 'da') {
      body.innerHTML = daOriginal.bodyHtml;
      if (heroImg) heroImg.setAttribute('alt', daOriginal.heroAlt);
      if (heroCap) heroCap.innerHTML = daOriginal.heroCap;
      return;
    }

    var kur = KURATERET[slug][lang];
    if (!kur) return;
    body.innerHTML = kur.bodyHtml;
    if (heroImg && kur.heroAlt) heroImg.setAttribute('alt', kur.heroAlt);
    if (heroCap && kur.heroCap) heroCap.innerHTML = kur.heroCap;
  }

  function aktivtSprog() {
    try {
      return window.nordlysLang || localStorage.getItem('nordlys_lang') || localStorage.getItem('lang') || 'da';
    } catch (_) { return 'da'; }
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('.lang-btn[data-lang]') : null;
    if (!btn) return;
    var l = btn.getAttribute('data-lang') || 'da';
    setTimeout(function () { anvendKurateret(l); }, 30);
  });

  document.addEventListener('nordlys:lang', function (e) {
    var l = (e && e.detail && e.detail.lang) || aktivtSprog();
    anvendKurateret(l);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      var l = aktivtSprog();
      if (l && l !== 'da') anvendKurateret(l);
    });
  } else {
    var l0 = aktivtSprog();
    if (l0 && l0 !== 'da') anvendKurateret(l0);
  }
})();
