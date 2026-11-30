/* Nordlys & Co. — 4-sproget redaktionelt modul (DA / SV / EN / NO) for
   overlevelses- og mirakelartiklerne den 30. november 2026:
     · 54-timer-under-ruinerne-karachi-2026
     · ni-doegn-i-moerket-nepal-tunnel-redning-2026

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
    '54-timer-under-ruinerne-karachi-2026': {
      da: {
        t: '54 timer under ruinerne: Hvordan et spinkelt råb reddede en 28-årig arbejder i Karachi',
        d: 'I over to døgn lå marmorarbejderen Muhammad Adil fastklemt i mørket under et sammenstyrtet seks-etagers nybyggeri nær Shahrah-e-Faisal i Karachi. Da redningsmandskabet hørte en dæmpet stemme under betonen, standsede de gravemaskinerne og arbejdede sig ind med håndkraft — til et af årets mest usandsynlige overlevelsesøjeblikke og en øjeblikkelig korruptionsskandale.',
        k: 'Udland & Mirakler · Reportage'
      },
      sv: {
        t: '54 timmar under rasmassorna: Hur ett svagt rop räddade en 28-årig arbetare i Karachi',
        d: 'I mer än två dygn låg marmorarbetaren Muhammad Adil fastklämd i mörkret under ett rasat sexvåningsbygge nära Shahrah-e-Faisal i Karachi. När räddningsmanskapet hörde en dämpad röst under betongen stoppade de grävmaskinerna och grävde sig in för hand — till ett av årets mest osannolika överlevnadsögonblick och en omedelbar byggskandal.',
        k: 'Utrikes & Mirakel · Reportage'
      },
      en: {
        t: '54 hours beneath the rubble: How a faint cry saved a 28-year-old worker in Karachi',
        d: 'For more than two days, marble worker Muhammad Adil lay pinned in pitch darkness beneath a collapsed six-storey building near Shahrah-e-Faisal in Karachi. When rescue crews heard a muffled voice under the concrete, they halted heavy machinery and dug in by hand — uncovering both an extraordinary survival story and an immediate building-permit scandal.',
        k: 'World & Miracles · Feature'
      },
      no: {
        t: '54 timer under ruinene: Hvordan et svakt rop reddet en 28-årig arbeider i Karachi',
        d: 'I over to døgn lå marmorarbeideren Muhammad Adil fastklemt i mørket under et sammenrast seksetasjes nybygg nær Shahrah-e-Faisal i Karachi. Da redningsmannskapet hørte en dempet stemme under betongen, stanset de gravemaskinene og gravde seg inn for hånd — til et av årets mest usannsynlige overlevelsesøyeblikk og en umiddelbar byggeskandale.',
        k: 'Utland & Mirakler · Reportasje'
      }
    },

    'ni-doegn-i-moerket-nepal-tunnel-redning-2026': {
      da: {
        t: 'Ni døgn i totalt mørke: Miraklet dybt inde i Nepals sammenstyrtede kraftværkstunnel',
        d: 'Da en »Himalaya-tsunami« af is, smeltevand og klippemasser skyllede ned gennem Rasuwa-dalen den 26. august 2026, blev indgangen til vandkrafttunnelen ved Upper Trishuli-3A forseglet af en 50–60 meter tyk prop af mudder og kampesten. På redningsaktionens tiende dag svarede en hviskende stemme pludselig inde fra fjeldet med ét enkelt ord: »hunchha«.',
        k: 'Udland & Mirakler · Baggrund'
      },
      sv: {
        t: 'Nio dygn i totalt mörker: Miraklet djupt inne i Nepals rasade kraftverkstunnel',
        d: 'När en »Himalaya-tsunami« av is, smältvatten och klippblock svepte ned genom Rasuwa-dalen den 26 augusti 2026 förseglades tunnelmynningen vid vattenkraftverket Upper Trishuli-3A av en 50–60 meter tjock propp av lera och stenblock. På räddningsinsatsens tionde dag svarade plötsligt en viskande röst inifrån berget med ett enda ord: »hunchha«.',
        k: 'Utrikes & Mirakel · Bakgrund'
      },
      en: {
        t: 'Nine days in pitch darkness: The miracle deep inside Nepal’s collapsed hydropower tunnel',
        d: 'When a “Himalayan tsunami” of glacier ice, meltwater and rock tore down the Rasuwa valley on 26 August 2026, a 50-to-60-metre plug of compacted mud and boulders sealed the Upper Trishuli-3A hydropower tunnel. On the tenth day of rescue operations, a faint voice suddenly answered from inside the mountain with a single Nepali word: “hunchha”.',
        k: 'World & Miracles · Background'
      },
      no: {
        t: 'Ni døgn i stummende mørke: Mirakelet dypt inne i Nepals sammenraste kraftverkstunnel',
        d: 'Da en «Himalaya-tsunami» av is, smeltevann og steinmasser skylte ned gjennom Rasuwa-dalen 26. august 2026, ble inngangen til vannkrafttunnelen ved Upper Trishuli-3A forseglet av en 50–60 meter tykk propp av gjørme og kampestein. På redningsaksjonens tiende dag svarte en hviskende stemme plutselig inne fra fjellet med ett eneste ord: «hunchha».',
        k: 'Utland & Mirakler · Bakgrunn'
      }
    }
  };

  var KURATERET = {
    '54-timer-under-ruinerne-karachi-2026': {
      sv: {
        heroAlt: 'Trafik och flervåningshus längs huvudleden Shahrah-e-Faisal i Karachi nära Baloch Colony',
        heroCap: 'Huvudleden Shahrah-e-Faisal i Karachi — några hundra meter från Baloch Colony och bostadskvarteret KAECHS Block 4, där ett nybyggt sexvåningshus rasade samman den 25 november 2026. Foto: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskuren).',
        bodyHtml: [
          '<p class="lead"><em>När sirenerna från ambulanser och brandbilar på fredagseftermiddagen den 27 november ombads tystna i de smala sidogatorna bakom Baloch Colony i Karachi hade sökinsatsen redan pågått i mer än två dygn. Dammet från krossad betong hängde fortfarande tätt över tomten i Block 4, och bland de anhöriga bakom polisavspärrningen hade hoppet börjat vika för den tysta väntan som nästan alltid följer ett husras. Då hördes en röst nere från mörkret.</em></p>',
          '<h2>Sekunderna då sex våningar gav vika</h2>',
          '<p>Onsdagen den 25 november 2026 omkring klockan 14.56 inkom de första nödsamtalen från Block 4 i Karachi Administration Employees Cooperative Housing Society (KAECHS) — lokalt kallat Admin Society — ett tättbebyggt bostadsområde strax intill storstadens viktigaste trafikpulsåder Shahrah-e-Faisal. På en bostadstomt på omkring 500 kvadratmeter (600 <em>square yards</em>) pågick invändigt färdigställandearbete för fullt i en nyuppförd sexvåningsbyggnad.</p>',
          '<p>Enligt vittnesuppgifter och räddningstjänsternas sammanställningar befann sig mellan 40 och 45 byggnadsarbetare i fastigheten vid raset — däribland omkring 20 grovarbetare samt ett ungefär lika stort lag målare och stenhuggare. Inne i ett av köksutrymmena arbetade den 28-årige marmorarbetaren Muhammad Adil tillsammans med sina två kollegor Asim och Jibran med att skära till och montera marmorskivor.</p>',
          '<p>Utan nämnvärd förvarning gav bärande delar i konstruktionen vika. Bjälklagen föll samman i skikt av armerad betong, murverk och stålstänger — det som räddningsingenjörer kallar ett pannkaksras, där överlevnad nästan helt beror på om snedställda balkar, dörrkarmar eller tunga kökselement av en slump kilar fast sig och bildar en triangelformad luftficka över de instängda.</p>',
          '<aside class="factbox" aria-label="Överblick över räddningsinsatsen i Karachi">',
          '<h3>54 timmar under betongen — förloppet steg för steg</h3>',
          '<ul>',
          '<li><strong>Onsdag 25 november 2026 kl. 14.56:</strong> Ett sexvåningsbygge under färdigställande i Block 4, KAECHS vid Baloch Colony i Karachi, rasar samman med 40–45 hantverkare på plats.</li>',
          '<li><strong>Det första dygnet:</strong> 14 skadade arbetare förs ut vid liv och läggs in på Jinnah Postgraduate Medical Centre (JPMC), varav 13 skrivs ut efter vård. Tre omkomna bärgas den första kvällen.</li>',
          '<li><strong>Torsdag 26 november:</strong> Räddningsmanskap från Rescue 1122 Sindh, Karachis kommunala brandkår (KMC) och hjälporganisationen Chhipa begränsar användningen av tunga grävmaskiner för att inte krossa möjliga hålrum.</li>',
          '<li><strong>Fredag 27 november — timme 54:</strong> Efter att ha uppfattat svaga rop ur rasmassorna gräver sig en specialstyrka in för hand och drar ut 28-årige Muhammad Adil levande, vid medvetande och utan benbrott.</li>',
          '<li><strong>Lördag 28 november:</strong> Den bekräftade dödssiffran stiger till 11 omkomna, medan 10–11 byggnadsarbetare fortfarande saknas under de nedersta våningsplanen.</li>',
          '</ul>',
          '</aside>',
          '<h2>Beslutet att stänga av maskinerna</h2>',
          '<p>Just under timmarna efter ett byggnadsras ställs räddningsledare inför ett av katastrofberedskapens svåraste dilemman. Tunga kranar och grävmaskiner kan flytta tiotals ton betong på kort tid, men ett enda felaktigt ryck i en bärande balk kan få instabila rasmassor att sätta sig ytterligare och kväva dem som fortfarande andas några meter längre ned.</p>',
          '<p>I Block 4 fattade manskapet från Sindhs specialenhet för stadsräddning inom Rescue 1122 tillsammans med Karachis brandkår (KMC) och frivilliga från Chhipa-stiftelsen det avgörande beslutet att hålla tunga maskiner tillbaka på de känsligaste avsnitten. I trånga gränder där stora kranbilar ändå hade svårt att ta sig fram arbetade sig räddningslagen metodiskt nedåt med handverktyg, skärbrännare, lyssningspauser och hinkkedjor.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130a" alt="Specialutbildade stadsräddningsarbetare med hjälmar och skyddsutrustning vid ett rasat flervåningshus">',
          '<figcaption>Specialutbildade <em>Urban Search and Rescue</em>-styrkor arbetar vid rasade betongkonstruktioner enligt strikt protokoll med lyssningspauser och skonsam handgrävning så att luftfickor under bjälklagen inte kollapsar. Arkivfoto: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>Beslutet gav utdelning under det tredje dygnet. Under en lyssningspaus mitt på fredagen uppfattade räddningsarbetarna svaga men tydliga rop på hjälp under sammanpressade betongplattor. Lagen lokaliserade genast ljudkällan, kapade armeringsjärn bit för bit och öppnade en smal passage in till hålrummet där Muhammad Adil hade tillbringat 54 timmar utan dagsljus, vatten eller möjlighet att resa sig.</p>',
          '<p>När den 28-årige marmorarbetaren lyftes ut på båren mitt i damm och kamerablixtar höjde han handen och var fullt vid medvetande. Inför pakistanska journalister och räddningspersonal tackade han Gud för att ha kommit ut levande och oskadd ur rasmassorna efter tre dagar — och berättade i samma andetag att hans två kollegor från köksarbetet, Asim och Jibran, också hade gett livstecken nere i mörkret.</p>',
          '<h2>Utan benbrott — men märkt av tre dygn i mörker</h2>',
          '<p>Ambulansen förde Muhammad Adil direkt till akutmottagningen vid Jinnah Postgraduate Medical Centre (JPMC), Karachis största offentliga akutsjukhus. Där kunde akutmottagningens chef dr Irfan Siddiqui efter röntgen och kliniska kontroller lämna ett besked som även erfarna katastrofläkare sällan får ge efter mer än två dygn under sex rasade våningar: Adils fysiska tillstånd var tillfredsställande och läkarna fann inte en enda fraktur.</p>',
          '<p>Läkare med inriktning på byggnadsras framhåller två faror som normalt gör timmarna mellan det andra och tredje dygnet kritiska även utan direkta benbrott: dels uttorkning i Karachis varma novemberluft, dels så kallat <em>crush</em>-syndrom, där långvarigt tryck mot muskulaturen frigör nedbrytningsämnen i blodet i samma ögonblick som betongen lyfts bort, vilket kan utlösa akut njursvikt. På JPMC sattes Adil därför under tät vätske- och observationsbehandling samtidigt som krispsykologiskt stöd kopplades in för den akuta chocken efter 54 timmar i kolmörker.</p>',
          '<h2>Bygglov för två våningar — och ett hus på sex</h2>',
          '<p>Medan glädjescenerna kring båren kablades ut i pakistanska tv-kanaler förvandlade utredningen av själva byggplatsen snabbt räddningsdramat till en politisk och rättslig affär om Karachis olagliga byggboom.</p>',
          '<p>Handlingar och uppgifter från tjänstemän vid Sindh Building Control Authority (SBCA), som pakistanska medier som <em>Dawn</em>, <em>Daily Times</em> och <em>HUM News English</em> tog del av, visade en slående klyfta mellan papper och verklighet. Den godkända ritningen för tomten — utfärdad den 10 mars 2026 i Abdullah Shakeels namn — gällde uteslutande ett vanligt bostadshus med källare, bottenvåning och en övervåning. Trots det hade en sexvåningsbyggnad av kommersiell karaktär rests på åtta till tolv månader under ledning av en lokal byggherre vid namn Zeeshan.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130a" alt="Täta flervåningshus kring en smal innergård med luftledningar i Karachi">',
          '<figcaption>Tät flervåningsbebyggelse i ett bostadskvarter i Karachi (Gulshan-e-Iqbal). Efter raset i KAECHS förseglade myndigheterna över två dussin närliggande fastigheter där bostadstomter utan tillstånd hade bebyggts i kommersiell höjd. Foto: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Än mer uppmärksammat blev uppgiften från källor inom byggnadsmyndigheten att SBCA tidigare hade inlett åtgärder för att riva de olagliga extravåningarna, men att byggherren hade utverkat ett tillfälligt domstolsföreläggande (<em>stay order</em>) som stoppade ingripandet medan arbetet fortsatte på de översta däcken.</p>',
          '<p>Polisen i Karachi upprättade en brottsanmälan (<em>First Information Report</em>) om vållande till annans död, grov vårdslöshet och brott mot byggnadslagstiftningen. Tio personer namngavs i anmälan, fyra greps under de första dygnen och inspektörer förseglade samtidigt mer än två dussin andra otillåtna flervåningsbyggen på bostadstomter i KAECHS.</p>',
          '<h2>Mellan miraklet och priset i människoliv</h2>',
          '<p>Lördagen den 28 november — dygnet efter att Muhammad Adil bars ut vid liv — steg den bekräftade dödssiffran vid Baloch Colony till 11 omkomna sedan räddningslag bärgat ytterligare två kroppar ur de nedersta betongskikten, medan tio till elva arbetare fortfarande saknades. I en tjugomiljonersstad där myndigheterna tidigare har klassat hundratals flervåningshus som rivningsmogna eller olagligt påbyggda står räddningen av den 28-årige marmorarbetaren kvar som en sällsynt strimma ljus mitt i tragedin — ett vittnesbörd om vad en enda lyssningspaus och ett svagt rop under 54 timmars betong kan betyda när allt annat tycks förlorat.</p>',
          '<hr>',
          '<h3>Källor och dokumentation</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27–28 november 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — uppgifter från Rescue 1122 Sindh, Jinnah Postgraduate Medical Centre (dr Irfan Siddiqui) samt Muhammad Adils ord vid räddningen.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Daily Pakistan</strong> (25–28 november 2026): Löpande rapportering från Block 4, KAECHS vid Baloch Colony, skadeuppgifter, polisens brottsanmälan (FIR) och gripanden.</li>',
          '<li><strong>Abb Takk News</strong> &amp; <strong>GSM Global News</strong> (28 november 2026): Uppdaterade döds- och saknadsiffror (11 omkomna och 10–11 saknade per 28 november 2026) samt uppgifter från Sindh Building Control Authority (SBCA) om bygglovet av den 10 mars 2026.</li>',
          '</ul>',
          '<p class="kilder">Redaktionell anmärkning: Döds- och saknadsiffror vid större byggnadsras justeras löpande i takt med röjningen av de nedersta våningsplanen; siffrorna ovan speglar samstämmiga pakistanska myndighets- och sjukhusuppgifter offentliggjorda fram till 28–30 november 2026.</p>'
        ].join('\n')
      },

      en: {
        heroAlt: 'Traffic and multi-storey buildings along the main Shahrah-e-Faisal artery in Karachi near Baloch Colony',
        heroCap: 'Shahrah-e-Faisal in Karachi — a few hundred metres from Baloch Colony and Block 4 of KAECHS, where a six-storey building under construction collapsed on 25 November 2026. Photo: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.en">CC BY-SA 2.0</a> (cropped).',
        bodyHtml: [
          '<p class="lead"><em>When ambulance and fire-engine sirens were ordered silenced in the narrow lanes behind Baloch Colony in Karachi on Friday afternoon, 27 November, the search had already lasted more than two days. Concrete dust still hung thick above the plot in Block 4, and among relatives gathered behind the police cordon hope had begun yielding to the quiet vigil that almost always follows a multi-storey collapse. Then a voice sounded from the dark below.</em></p>',
          '<h2>The seconds when six storeys gave way</h2>',
          '<p>At around 2:56 p.m. on Wednesday, 25 November 2026, the first emergency calls arrived from Block 4 of the Karachi Administration Employees Cooperative Housing Society (KAECHS) — known locally as Admin Society — a densely built residential neighbourhood just off the city’s main transport corridor, Shahrah-e-Faisal. On a residential plot measuring roughly 600 square yards (about 500 square metres), craftsmen were busy completing interior work inside a newly erected six-storey structure.</p>',
          '<p>According to witness accounts and subsequent rescue tallies, between 40 and 45 construction workers were inside the building when it failed — including roughly 20 labourers and masons alongside a similar number of painters and stonecutters. Inside one of the kitchens, 28-year-old marble worker Muhammad Adil was cutting and fitting marble slabs alongside two colleagues, Asim and Jibran.</p>',
          '<p>With virtually no warning, load-bearing elements gave way. Floor slabs pancaked downward in layers of reinforced concrete, masonry and twisted rebar — a failure pattern in which survival depends almost entirely on whether canted beams, doorframes or heavy kitchen fixtures happen to wedge together and preserve a narrow pocket of breathable air.</p>',
          '<aside class="factbox" aria-label="Timeline of the Karachi rescue operation">',
          '<h3>54 hours beneath the concrete — how the rescue unfolded</h3>',
          '<ul>',
          '<li><strong>Wednesday 25 November 2026, 2:56 p.m.:</strong> An under-construction six-storey building in Block 4, KAECHS near Baloch Colony in Karachi collapses with 40–45 workers on site.</li>',
          '<li><strong>First 24 hours:</strong> Fourteen injured workers are pulled out alive and admitted to Jinnah Postgraduate Medical Centre (JPMC); thirteen are discharged after treatment. Three fatalities are recovered the first evening.</li>',
          '<li><strong>Thursday 26 November:</strong> Crews from Rescue 1122 Sindh, Karachi Metropolitan Corporation (KMC) Fire Brigade and the Chhipa welfare service restrict heavy excavators to avoid crushing potential survival voids.</li>',
          '<li><strong>Friday 27 November — hour 54:</strong> After hearing faint cries beneath the slabs, urban search-and-rescue teams dig in by hand and pull 28-year-old Muhammad Adil out alive, conscious and without bone fractures.</li>',
          '<li><strong>Saturday 28 November:</strong> The confirmed death toll rises to 11 as two more bodies are recovered, with 10–11 workers still unaccounted for beneath the lowest slabs.</li>',
          '</ul>',
          '</aside>',
          '<h2>The decision to hold back heavy machinery</h2>',
          '<p>In the hours following an urban building collapse, incident commanders face one of emergency medicine’s hardest trade-offs. Heavy cranes and excavators can clear tonnes of concrete rapidly, yet a single shift in an unstable beam can collapse hidden voids below and suffocate anyone still breathing underneath.</p>',
          '<p>In Block 4, Sindh’s Rescue 1122 Urban Search and Rescue specialists, working alongside KMC firefighters and Chhipa volunteers, made the decisive call to hold heavy machinery back across the most sensitive sections. In tight residential lanes where large cranes already struggled to manoeuvre, crews worked downward methodically with hand tools, cutting torches, scheduled silence-and-listening pauses and bucket chains.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130a" alt="Specialised urban search and rescue personnel in helmets and protective gear at a collapsed multi-storey building">',
          '<figcaption>Specialised <em>Urban Search and Rescue</em> teams operate on collapsed concrete structures using scheduled listening pauses and careful manual extraction so fragile air pockets beneath floor slabs do not fail. File photo: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.en">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>On the third day that patience paid off. During a midday listening pause on Friday, rescuers picked up faint but unmistakable cries for help beneath compacted concrete slabs. Teams pinpointed the sound, cut away reinforcing steel bar by bar and opened a narrow crawlspace into the pocket where Muhammad Adil had spent 54 hours without daylight, water or room to stand.</p>',
          '<p>Lifted onto a stretcher amid dust and camera flashes, the 28-year-old marble worker raised a hand and remained fully conscious. Speaking briefly to Pakistani reporters and rescue workers at the scene, he thanked God for emerging alive and safe from the rubble after three days — and immediately told rescuers that his two colleagues from the kitchen crew, Asim and Jibran, had also shown signs of life in the darkness below.</p>',
          '<h2>No fractures — but the toll of three days in darkness</h2>',
          '<p>An ambulance rushed Muhammad Adil to the emergency department at Jinnah Postgraduate Medical Centre (JPMC), Karachi’s largest public tertiary hospital. After initial X-rays and clinical examinations, emergency department head Dr Irfan Siddiqui delivered news that trauma physicians rarely see after more than two days under six collapsed storeys: Adil’s physical condition was satisfactory and doctors found not a single bone fracture.</p>',
          '<p>Specialists in collapse medicine note two hazards that make the window between forty-eight and seventy-two hours critical even without fractures: severe dehydration in Karachi’s warm November air, and crush syndrome, in which prolonged pressure on muscle tissue releases toxic breakdown products into the bloodstream once weight is lifted, risking acute kidney failure. At JPMC, Adil was placed under close intravenous fluid monitoring while receiving psychological care for the acute trauma of fifty-four hours entombed in total darkness.</p>',
          '<h2>Approved for two floors — built to six</h2>',
          '<p>Even as television footage of the stretcher rescue spread across Pakistan, investigators examining the site’s paperwork turned the operation into a sharp indictment of Karachi’s unlawful construction boom.</p>',
          '<p>Records and statements from Sindh Building Control Authority (SBCA) officials cited by Pakistani outlets including <em>Dawn</em>, <em>Daily Times</em> and <em>HUM News English</em> revealed a stark gap between permit and reality. The approved building plan — issued on 10 March 2026 in the name of Abdullah Shakeel — authorised only a residential basement, ground floor and single first floor. Yet within eight to twelve months, a six-storey commercial-style structure had risen on the residential plot under a builder identified as Zeeshan.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130a" alt="Closely packed multi-storey apartment blocks around a narrow courtyard strung with utility wires in Karachi">',
          '<figcaption>Dense multi-storey apartment blocks in a Karachi residential neighbourhood (Gulshan-e-Iqbal). Following the KAECHS collapse, authorities sealed more than two dozen nearby buildings where residential plots had been built up to commercial heights without authorisation. Photo: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.en">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>More striking still, SBCA sources disclosed that regulators had previously initiated demolition steps against the unauthorised upper floors, only for the builder to obtain a court stay order that froze enforcement while interior construction continued unabated.</p>',
          '<p>Karachi police registered a First Information Report (FIR) alleging culpable homicide, criminal negligence and building-code violations, naming ten individuals and arresting four in the initial sweep, while municipal inspectors sealed more than two dozen unauthorised multi-storey structures across KAECHS.</p>',
          '<h2>Between a miracle and its human cost</h2>',
          '<p>On Saturday, 28 November — a day after Muhammad Adil was carried into the afternoon sun — the confirmed death toll near Baloch Colony rose to eleven after rescue crews recovered two more bodies from the lowest concrete layers, with ten to eleven workers still listed as missing. In a megacity of more than twenty million residents where hundreds of buildings have previously been flagged as structurally unsafe or illegally heightened, the survival of the 28-year-old marble worker stands as a rare moment of grace amid preventable loss — proof of what one disciplined listening pause and a faint cry beneath fifty-four hours of concrete can achieve.</p>',
          '<hr>',
          '<h3>Sources and documentation</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27–28 November 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — statements from Rescue 1122 Sindh, Jinnah Postgraduate Medical Centre (Dr Irfan Siddiqui) and Muhammad Adil upon extraction.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Daily Pakistan</strong> (25–28 November 2026): On-site reporting from Block 4, KAECHS near Baloch Colony, hospital admission counts, police FIR filings and arrests.</li>',
          '<li><strong>Abb Takk News</strong> &amp; <strong>GSM Global News</strong> (28 November 2026): Updated casualty figures (11 confirmed dead and 10–11 missing as of 28 November 2026) and Sindh Building Control Authority (SBCA) disclosures regarding the 10 March 2026 building plan and court stay order.</li>',
          '</ul>',
          '<p class="kilder">Editorial note: Casualty and missing tallies in multi-storey collapses evolve as lower floor slabs are cleared; the figures above reflect converging Pakistani municipal, police and hospital records published through 28–30 November 2026.</p>'
        ].join('\n')
      },

      no: {
        heroAlt: 'Trafikk og etasjebygg langs hovedfartsåren Shahrah-e-Faisal i Karachi nær Baloch Colony',
        heroCap: 'Hovedfartsåren Shahrah-e-Faisal i Karachi — få hundre meter fra Baloch Colony og boligområdet KAECHS Block 4, der et seksetasjes nybygg raste sammen 25. november 2026. Foto: کراچی (srsly) / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.da">CC BY-SA 2.0</a> (beskåret).',
        bodyHtml: [
          '<p class="lead"><em>Da sirenene fra ambulanser og brannbiler fredag ettermiddag 27. november ble bedt om å stilne i de smale sidegatene bak Baloch Colony i Karachi, hadde leteaksjonen allerede vart i mer enn to døgn. Støvet fra knust betong hang fremdeles tett over tomten i Block 4, og blant de pårørende bak politisperringen var håpet i ferd med å vike for den stille ventingen som nesten alltid følger et bygningskollaps. Så lød det en stemme nede fra mørket.</em></p>',
          '<h2>Sekundene da seks etasjer ga etter</h2>',
          '<p>Onsdag 25. november 2026 rundt klokken 14.56 kom de første nødanropene fra Block 4 i Karachi Administration Employees Cooperative Housing Society (KAECHS) — lokalt kjent som Admin Society — et tettbygd boligstrøk rett ved storbyens viktigste ferdselsåre Shahrah-e-Faisal. På en boligtomt på rundt 500 kvadratmeter (600 <em>square yards</em>) var håndverkere i full gang med innvendig ferdigstillelse av et nyoppført bygg på seks etasjer.</p>',
          '<p>Ifølge vitneforklaringer og redningsetatens oversikter befant mellom 40 og 45 bygningsarbeidere seg i bygget da det raste — blant dem rundt 20 murere og dagarbeidere samt et tilsvarende lag malere og steinhuggere. Inne på et av kjøkkenrommene arbeidet den 28 år gamle marmorarbeideren Muhammad Adil sammen med kollegene Asim og Jibran med å skjære til og montere marmorplater.</p>',
          '<p>Uten nevneverdig forvarsel sviktet bærende konstruksjoner. Etasjeskillene falt sammen i lag av armert betong, murverk og stålstenger — et såkalt pannekakekollaps, der overlevelse nesten utelukkende avhenger av om skjeve bjelker, dørkarmer eller tunge kjøkkenelementer tilfeldig kiler seg fast og skaper en trekantet luftlomme over de innesperrede.</p>',
          '<aside class="factbox" aria-label="Oversikt over redningsaksjonen i Karachi">',
          '<h3>54 timer under betongen — forløpet kortlagt</h3>',
          '<ul>',
          '<li><strong>Onsdag 25. november 2026 kl. 14.56:</strong> Et seksetasjes nybygg under ferdigstillelse i Block 4, KAECHS ved Baloch Colony i Karachi, raser sammen med 40–45 arbeidere på plassen.</li>',
          '<li><strong>Det første døgnet:</strong> 14 skadede arbeidere hentes ut i live og legges inn ved Jinnah Postgraduate Medical Centre (JPMC), hvorav 13 skrives ut etter behandling. Tre omkomne hentes ut den første kvelden.</li>',
          '<li><strong>Torsdag 26. november:</strong> Redningsmannskap fra Rescue 1122 Sindh, Karachis kommunale brannvesen (KMC) og hjelpeorganisasjonen Chhipa begrenser bruken av tunge gravemaskiner for ikke å knuse mulige hulrom.</li>',
          '<li><strong>Fredag 27. november — time 54:</strong> Etter å ha oppfanget svake rop under betongen graver et spesialteam seg inn for hånd og trekker 28-årige Muhammad Adil levende, ved bevissthet og uten benbrudd ut i dagslyset.</li>',
          '<li><strong>Lørdag 28. november:</strong> Det bekreftede dødstallet stiger til 11 omkomne, mens 10–11 bygningsarbeidere fortsatt savnes under de nederste etasjelagene.</li>',
          '</ul>',
          '</aside>',
          '<h2>Valget om å stanse maskinene</h2>',
          '<p>Nettopp i timene etter et bygningskollaps står innsatsledere i et av katastrofeberedskapens vanskeligste dilemmaer. Tunge kraner og gravemaskiner kan fjerne tonnevis av betong på kort tid, men ett feil rykk i en bærebjelke kan få ustabile ruiner til å sette seg ytterligere og kvele dem som fremdeles puster noen meter lenger nede.</p>',
          '<p>I Block 4 tok spesialmannskapet fra Rescue 1122 Sindh sammen med Karachis brannvesen (KMC) og frivillige fra Chhipa-stiftelsen den avgjørende beslutningen om å holde tungt maskineri tilbake på de mest sårbare seksjonene. I trange gater der store kranbiler uansett slet med å komme frem, arbeidet lagene seg metodisk nedover med håndverktøy, skjærebrennere, lyttepauser og bøtter fra hånd til hånd.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/usar-redningshold-ruiner.jpg?v=20261130a" alt="Spesialutdannede byredningsarbeidere med hjelmer og verneutstyr ved et sammenrast etasjebygg">',
          '<figcaption>Spesialutdannede <em>Urban Search and Rescue</em>-lag arbeider ved sammenraste betongkonstruksjoner etter streng protokoll med lyttepauser og skånsom håndgraving, slik at luftlommer under etasjeskillene ikke bryter sammen. Arkivfoto: Gabriel / Flickr via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/deed.da">CC BY 2.0</a>.</figcaption>',
          '</figure>',
          '<p>Beslutningen bar frukter på den tredje dagen. Under en lyttepause midt på fredagen fanget redningsfolkene opp svake, men tydelige rop om hjelp under sammenpressede betongplater. Lagene peilet straks inn lydkilden, kuttet armeringsjern bit for bit og åpnet en smal passasje inn til hulrommet der Muhammad Adil hadde tilbrakt 54 timer uten dagslys, vann eller mulighet til å reise seg.</p>',
          '<p>Da den 28 år gamle marmorarbeideren ble løftet ut på båren midt i støv og kamerablitz, løftet han hånden og var ved full bevissthet. Overfor pakistanske journalister og redningsfolk på stedet takket han Gud for å ha kommet levende og uskadd ut av ruinene etter tre dager — og fortalte i samme åndedrag at de to kollegene fra kjøkkenarbeidet, Asim og Jibran, også hadde gitt livstegn nede i mørket.</p>',
          '<h2>Uten benbrudd — men preget av tre døgn i mørke</h2>',
          '<p>Ambulansen kjørte Muhammad Adil rett til akuttmottaket ved Jinnah Postgraduate Medical Centre (JPMC), Karachis største offentlige akuttsykehus. Der kunne lederen for akuttmottaket, dr. Irfan Siddiqui, etter røntgen og kliniske undersøkelser gi en beskjed som selv erfarne katastrofeleger sjelden ser etter mer enn to døgn under seks sammenraste etasjer: Adils fysiske tilstand var tilfredsstillende, og legene fant ikke et eneste brudd.</p>',
          '<p>Medisinere med spesialfelt innen bygningskollaps peker på to trusler som normalt gjør timene mellom andre og tredje døgn kritiske selv uten bruddskader: væskemangel i Karachis varme novemberluft, og såkalt <em>crush</em>-syndrom, der langvarig trykk mot muskulaturen frigjør nedbrytningsstoffer i blodet idet vekten løftes bort, noe som kan utløse akutt nyresvikt. På JPMC ble Adil derfor lagt under tett væske- og observasjonsbehandling samtidig som kriseteam fulgte opp det akutte sjokket etter 54 timer i stummende mørke.</p>',
          '<h2>Byggetillatelse for to etasjer — og et bygg på seks</h2>',
          '<p>Mens jubelscenene rundt båren gikk over pakistanske tv-skjermer, gjorde granskningen av byggeplassen raskt redningsdramaet til en politisk og rettslig sak om Karachis ulovlige byggeboom.</p>',
          '<p>Dokumenter og uttalelser fra tjenestemenn i Sindh Building Control Authority (SBCA), gjengitt av pakistanske medier som <em>Dawn</em>, <em>Daily Times</em> og <em>HUM News English</em>, viste et slående misforhold mellom papir og virkelighet. Den godkjente byggeplanen for tomten — utstedt 10. mars 2026 i navnet Abdullah Shakeel — ga kun tillatelse til en vanlig bolig med kjeller, første etasje og én etasje over. Likevel var det i løpet av åtte til tolv måneder reist en seksetasjes bygning av forretningsmessig karakter under en lokal utbygger ved navn Zeeshan.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/karachi-redning-2026/boligblokke-karachi.jpg?v=20261130a" alt="Tette boligblokker i flere etasjer rundt en smal gårdsplass med luftledninger i Karachi">',
          '<figcaption>Tett etasjebebyggelse i et boligstrøk i Karachi (Gulshan-e-Iqbal). Etter kollapsen i KAECHS forseglet myndighetene over to dusin nærliggende bygg der boligtomter uten tillatelse var bygd ut i kommersiell høyde. Foto: RealKnockout / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.da">CC BY-SA 4.0</a>.</figcaption>',
          '</figure>',
          '<p>Enda mer oppsiktsvekkende opplyste kilder i bygningsmyndigheten at SBCA tidligere hadde tatt skritt for å rive de ulovlige toppetasjene, men at utbyggeren hadde skaffet en midlertidig rettslig forføyning (<em>stay order</em>) som stanset inngrepet mens innredningsarbeidet fortsatte ufortrødent.</p>',
          '<p>Politiet i Karachi opprettet straffesak (<em>First Information Report</em>) for uaktsomt drap, grov uaktsomhet og brudd på bygningslovgivningen. Ti personer ble oppført i saken, fire ble pågrepet i løpet av de første døgnene, og inspektører forseglet samtidig mer enn to dusin andre ulovlige etasjebygg i KAECHS.</p>',
          '<h2>Mellom mirakelet og prisen i menneskeliv</h2>',
          '<p>Lørdag 28. november — døgnet etter at Muhammad Adil ble båret ut i live — steg det bekreftede dødstallet ved Baloch Colony til 11 omkomne etter at redningslag hentet ut ytterligere to omkomne fra de nederste betonglagene, mens ti til elleve arbeidere fremdeles sto oppført som savnet. I en storby med over 20 millioner innbyggere står redningen av den 28-årige marmorarbeideren igjen som et sjeldent lyspunkt midt i tragedien — et vitnesbyrd om hva én disiplinert lyttepause og et svakt rop under 54 timers betong kan utrette.</p>',
          '<hr>',
          '<h3>Kilder og dokumentasjon</h3>',
          '<ul>',
          '<li><strong>HUM News English</strong> (27.–28. november 2026): <em>54 hours under rubble: Karachi building collapse survivor rescued alive</em> — opplysninger fra Rescue 1122 Sindh, Jinnah Postgraduate Medical Centre (dr. Irfan Siddiqui) samt Muhammad Adils uttalelser ved redningen.</li>',
          '<li><strong>Daily Times Pakistan</strong> &amp; <strong>Daily Pakistan</strong> (25.–28. november 2026): Løpende rapportering fra Block 4, KAECHS ved Baloch Colony, sykehustall, politiets straffesak (FIR) og pågripelser.</li>',
          '<li><strong>Abb Takk News</strong> &amp; <strong>GSM Global News</strong> (28. november 2026): Oppdaterte tapstall (11 bekreftede omkomne og 10–11 savnede pr. 28. november 2026) samt opplysninger fra Sindh Building Control Authority (SBCA) om byggetillatelsen fra 10. mars 2026.</li>',
          '</ul>',
          '<p class="kilder">Redaksjonell merknad: Tapstall og savnede ved større bygningskollaps justeres løpende etter hvert som de nederste etasjeskillene ryddes; tallene ovenfor gjenspeiler samstemte pakistanske myndighets- og sykehusoppgaver offentliggjort frem til 28.–30. november 2026.</p>'
        ].join('\n')
      }
    },

    'ni-doegn-i-moerket-nepal-tunnel-redning-2026': {
      sv: {
        heroAlt: 'Ingång till ett underjordiskt vattenkraftverk inhugget i klippväggen i Rasuwa-distriktet i Nepal',
        heroCap: 'Ingången till en underjordisk vattenkraftsanläggning i Rasuwa-distriktet längs Trishuli- och Bhote Kosi-flodsystemet i norra Nepal — samma branta bergsdal där två arbetare i september 2026 drogs ut levande från Upper Trishuli-3A efter nio dygn bakom sammanpressade rasmassor. Foto: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>I tunnelräddningens historia går en oskriven gräns kring det femte och sjätte dygnet, då kyla, syrebrist, stigande vatten och utmattning nästan alltid övermannar även erfarna bergarbetare. Vid Upper Trishuli-3A i norra Nepal hade nio hela dygn passerat när soldater och utländska tunnelexperter fredagsmorgonen den 4 september 2026 ropade in i en nyöppnad springa i mörkret — och fick svar.</em></p>',
          '<h2>Morgonen då berget släppte sitt grepp</h2>',
          '<p>Katastrofen började högt ovanför trädgränsen vid gränsen mellan Nepal och Tibet onsdagsmorgonen den 26 augusti 2026. Ett massivt ras av glaciäris och bergvägg utlöste en störtflod av lera, krossad granit och smältvatten ned genom de trånga floddalarna norr om Kathmandu — en våg av sådan kraft att Nepals utrikesminister Shisir Khanal kort därefter kallade den en »Himalaya-tsunami«.</p>',
          '<p>På sin väg genom Rasuwa-distriktet slet flodvågen med sig broar, vägavsnitt, arbetsläger och ställverk och träffade minst tolv vattenkraftsanläggningar längs flodsystemet. Tvärs över Nepal och Tibet uppgav myndigheter och internationella nyhetsbyråer i början av september mellan 1 280 och 1 308 bekräftat omkomna, medan mellan 5 083 och drygt 5 600 människor fortfarande rapporterades saknade — ett spann som speglade att hela byar och tillfälliga ingenjörsläger i höglandet hade svepts bort utan fullständiga personallistor.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130a" alt="Uppdämd vattenkraftsreservoar och tunnelinlopp omgivet av branta bergssidor i Rasuwa-distriktet i Nepal">',
          '<figcaption>Uppdämd vattenreservoar och inloppsport till en vattenkraftstunnel i Rasuwa-distriktet i norra Nepal. Branschorganisationen för oberoende kraftproducenter i Nepal beräknade efter flodvågen den 26 augusti 2026 omkring 900 saknade arbetare fördelade på tolv vattenkraftsprojekt. Foto: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>Vid vattenkraftsprojektet Upper Trishuli-3A längs Trishuli-floden befann sig den 30-årige mekaniske förmannen Sanjay Sah (i flera nepalesiska och internationella medier även stavat Shah) från Saptari-distriktet vid tunnelkomplexet när dånet från flodvågen rullade ned genom ravinen. Från sjukhussängen berättade han senare hur han hann ropa en varning till 40–45 kollegor att springa för sina liv sekunder innan lera, trädstammar och stenblock slog in i tunnelmynningen och släckte allt ljus.</p>',
          '<aside class="factbox" aria-label="Tidslinje för tunnelräddningen vid Upper Trishuli-3A">',
          '<h3>Nio dygn bakom 60 meter bergskred — överblick</h3>',
          '<ul>',
          '<li><strong>26 augusti 2026 (morgon):</strong> Ett glaciär- och fjällskred på gränsen mellan Nepal och Tibet sänder en våldsam störtflod genom Rasuwa-distriktet och träffar minst 12 vattenkraftverk, däribland Upper Trishuli-3A.</li>',
          '<li><strong>27 augusti – 3 september:</strong> Nepals armé under ledning av bland andra brigadgeneral Raja Ram Basnet arbetar dygnet runt tillsammans med tunnelexperter från Indien, Kina och Sydkorea samt den internationelle tunnelspecialisten Arnold Dix för att bryta igenom en 50–60 meter lång propp av sammanpressad lera och klippblock.</li>',
          '<li><strong>4 september 2026 (morgon, insatsens tionde dag):</strong> Vid genombrottet ropar räddningslagen in i mörkret och hör svaret <em>»hunchha«</em> (»ja / okej«). Två arbetare — 30-årige Sanjay Sah och 45-årige Kabir Maharjan — förs ut vid liv och flygs med helikopter till Kathmandu.</li>',
          '<li><strong>De mänskliga kostnaderna:</strong> Enligt Nepals branschförening för oberoende kraftproducenter saknades omkring 557 personer enbart vid Trishuli-3A — varav uppskattningsvis 115 inne i huvudtunneln.</li>',
          '</ul>',
          '</aside>',
          '<h2>50 till 60 meter hårdpackad lera — och ett viskat ord</h2>',
          '<p>Uppgiften som mötte Nepals armé och de inkallade ingenjörslagen från Indien, Kina och Sydkorea liknade inget vanligt stenras. Vattenmassornas enorma tryck hade pressat samman slam, rullsten, vriden armering och krossade maskindelar till en 50 till 60 meter djup propp som var nästan lika hård som våt betong, men samtidigt så instabil att okontrollerad sprängning kunde utlösa nya ras eller leda flodvatten rakt in i eventuella luftfickor längre in i berget.</p>',
          '<p>Bland de internationella rådgivarna på plats fanns Arnold Dix, ordförande för <em>International Tunnelling and Underground Space Association</em>, som tre år tidigare blev världskänd vid räddningen av 41 instängda tunnelarbetare i Silkyara i norra Indien. Tillsammans med nepalesiska militäringenjörer under brigadgeneral Raja Ram Basnet tvingade sig lagen meter för meter genom tunnelmynningen under nio dygn av regn, efterskred och raserade tillfartsvägar.</p>',
          '<p>Genombrottet kom fredagsmorgonen den 4 september — nio hela dygn efter att tunneln slöts. När de främsta räddningsarbetarna fick upp en öppning bakom lerproppen och ropade på nepalesiska in i mörkret — <em>»Var inte rädda, vi är här för att rädda er«</em> — blev allt alldeles tyst. Därefter hördes ett svagt, hest <em>»hunchha«</em> (»ja«) tillbaka från tunnelväggen.</p>',
          '<h2>Utburen på ryggen — med händerna knäppta i bön</h2>',
          '<p>Kort därefter kom synen som fick soldater och anhöriga vid tunnelöppningen att brista i gråt. Först bars 30-årige Sanjay Sah ut i dagsljuset på ryggen av en lerig räddningsarbetare; trots nio dygn utan solljus eller mat orkade han höja ena handen till hälsning. Strax efter följde den 45-årige mekaniske arbetsledaren Kabir Maharjan på bår — oförmögen att röra armar och ben av utmattning och nedkylning, men med händerna tryckta mot varandra i den traditionella hälsningen <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130a" alt="Soldater ur Nepals armé vid en Mi-17-helikopter i Kathmandu under en katastrofinsats">',
          '<figcaption>Soldater ur Nepals armé vid en Mi-17-helikopter i Kathmandu under en katastrofinsats i Himalaya. Eftersom flodvågen hade slitit bort vägar och broar i Rasuwa-ravinen evakuerades både Sanjay Sah och Kabir Maharjan direkt med helikopter till sjukhus i Kathmandu minuter efter bärgningen. Arkivfoto: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Båda männen flögs omedelbart med helikopter till Kathmandu, där Kabir Maharjans bror Amir Maharjan och svägerskan Lakshmi Naini väntade. Medan Kabir Maharjan lades in på intensivvårdsavdelning för uppvärmning och medicinsk stabilisering bedömdes Sanjay Sahs tillstånd redan samma dag som stabilt. Från sjuksängen beskrev Sah hur de två männen hade överlevt i det kolsvarta bergrummet på droppande kallt bergsvatten, den luftficka som tunnelns högre liggande profil höll kvar ovanför lermassan och oavbrutna hinduiska <em>maha mantra</em>-böner för att inte förlora tidsuppfattningen i mörkret.</p>',
          '<p>Nepals energiminister Biraj Bhakta Shrestha bekräftade räddningen med orden: »Så länge det finns andetag finns det hopp!« — ett budskap som upprepades av inrikesminister Sudan Gurung medan räddningslagen fortsatte arbetet längre in i anläggningen.</p>',
          '<h2>En ljusglimt mitt i Himalayas klimatallvar</h2>',
          '<p>Att två människor kunde bäras ut levande efter nio dygn under berget ändrade inte katastrofens skakande omfattning. För geologer och ingenjörer i Himalaya blev augustikatastrofen 2026 den hittills skarpaste påminnelsen om hur sårbara regionens hundratals flod- och tunnelkraftverk är när stigande temperaturer destabiliserar glaciärer och permafrost ovanför trånga floddalar — och för tusentals familjer i Nepal förblev det viskade <em>»hunchha«</em> bakom sextio meter lera beviset på varför räddningslag fortsätter gräva långt efter att alla tabeller säger att tiden är ute.</p>',
          '<hr>',
          '<h3>Källor och dokumentation</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4 september 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — uppgifter från Upper Trishuli-3A i Rasuwa-distriktet, brigadgeneral Raja Ram Basnet, energiminister Biraj Bhakta Shrestha och tunnelexpert Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> &amp; <strong>The Independent</strong> (4 september 2026): Sjukhus- och anhöriguppgifter om Sanjay Sah (30) och Kabir Maharjan (45) samt utrikesminister Shisir Khanals redogörelse för skredet den 26 augusti 2026.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>Independent Power Producers\' Association, Nepal (IPPAN)</strong> (4–5 september 2026): Sammanställningar över drabbade vattenkraftsprojekt samt spannet i officiella döds- och saknadsiffror i Nepal och Tibet (1 280–1 308 omkomna och 5 083–5 600+ saknade).</li>',
          '</ul>',
          '<p class="kilder">Redaktionell anmärkning: Vid gränsöverskridande naturkatastrofer i svårtillgänglig bergsterräng varierar de officiella döds- och saknaduppgifterna mellan nepalesiska departement, branschorgan och internationella nyhetsbyråer; artikeln anger därför hela källintervallet.</p>'
        ].join('\n')
      },

      en: {
        heroAlt: 'Entrance to an underground hydropower powerhouse carved into a rock cliff in Rasuwa district, Nepal',
        heroCap: 'Entrance to an underground hydropower facility in Rasuwa district along the Trishuli and Bhote Kosi river system in northern Nepal — the same steep Himalayan gorge where two workers were pulled alive from Upper Trishuli-3A in September 2026 after nine days trapped behind compacted debris. Photo: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>In the history of underground rescue, an unwritten threshold sits around the fifth and sixth day, when hypothermia, dwindling oxygen, rising water and exhaustion almost always overcome even seasoned mountain crews. At Upper Trishuli-3A in northern Nepal, nine full days had elapsed when soldiers and international tunnelling specialists shouted into a newly opened gap in the darkness on Friday morning, 4 September 2026 — and heard a voice answer back.</em></p>',
          '<h2>The morning the mountain gave way</h2>',
          '<p>The disaster began high above the treeline along the China–Nepal border on Wednesday morning, 26 August 2026. A massive collapse of glacier ice and mountain rock unleashed a torrent of mud, pulverized granite and meltwater down the narrow river gorges north of Kathmandu — a surge of such force that Nepal’s Foreign Minister Shisir Khanal soon described it as a “Himalayan tsunami”.</p>',
          '<p>Tearing through Rasuwa district, the wall of mud and rock swept away bridges, highway sections, workers’ camps and switchyards, striking at least twelve hydropower projects along the river corridor. Across Nepal and Tibet, official and international wire tallies in early September placed confirmed fatalities between 1,280 and 1,308, while between 5,083 and more than 5,600 people remained listed as missing — a spread reflecting entire highland hamlets and temporary engineering camps swept away without complete rosters.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130a" alt="Dammed hydropower reservoir and tunnel intake surrounded by steep mountain slopes in Rasuwa district, Nepal">',
          '<figcaption>Hydropower reservoir and tunnel intake gate in Rasuwa district, northern Nepal. Following the 26 August 2026 flash flood, the Independent Power Producers’ Association of Nepal estimated roughly 900 workers missing across twelve hydropower plants. Photo: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.en">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>At the Upper Trishuli-3A Hydropower Project along the Trishuli River, 30-year-old mechanical foreman Sanjay Sah (also rendered Shah in several Nepali and international dispatches) from Saptari district was working near the tunnel complex when the roar echoed down the gorge. Speaking later from his hospital bed, he recalled shouting a warning to 40 to 45 coworkers to run for their lives seconds before mud, timber and boulders slammed into the portal and blotted out the light.</p>',
          '<aside class="factbox" aria-label="Timeline of the Upper Trishuli-3A tunnel rescue">',
          '<h3>Nine days behind 60 metres of debris — key facts</h3>',
          '<ul>',
          '<li><strong>26 August 2026 (morning):</strong> A glacier and rock collapse on the China–Nepal border sends catastrophic flash floods down Rasuwa district, battering at least 12 hydropower facilities including Upper Trishuli-3A.</li>',
          '<li><strong>27 August – 3 September:</strong> Nepali Army units under Brig. Gen. Raja Ram Basnet work round the clock alongside tunnelling specialists from India, China and South Korea and international expert Arnold Dix to breach a 50-to-60-metre plug of compacted mud and rock.</li>',
          '<li><strong>4 September 2026 (morning, day 10 of operations):</strong> Breaking through the plug, rescuers call into the darkness and hear the reply <em>“hunchha”</em> (“yes / OK”). Mechanical foreman Sanjay Sah (30) and supervisor Kabir Maharjan (45) are brought out alive and airlifted to Kathmandu.</li>',
          '<li><strong>Human toll:</strong> Nepal’s Independent Power Producers’ Association estimated roughly 557 people missing at Trishuli-3A alone — including around 115 feared inside the main tunnel.</li>',
          '</ul>',
          '</aside>',
          '<h2>50 to 60 metres of compacted mud — and one whispered word</h2>',
          '<p>The obstacle confronting the Nepali Army and specialist engineering teams from India, China and South Korea bore little resemblance to an ordinary rockfall. Hydraulic pressure had rammed silt, river boulders, twisted steel and crushed machinery into a 50-to-60-metre plug nearly as dense as wet concrete, yet unstable enough that reckless blasting or heavy boring risked triggering secondary collapses or funnelling river water into surviving air pockets deeper inside the mountain.</p>',
          '<p>Advising on site was Arnold Dix, president of the International Tunnelling and Underground Space Association, who gained global prominence three years earlier helping guide the rescue of 41 workers trapped in India’s Silkyara tunnel. Alongside Nepali military engineers led by Brig. Gen. Raja Ram Basnet, crews forced their way metre by metre through the choked portal across nine days of rain, afterslides and severed mountain roads.</p>',
          '<p>The breakthrough came on Friday morning, 4 September — the tenth calendar day of operations, nine full days after the portal sealed shut. Opening a narrow breach behind the debris plug, vanguard rescuers called out in Nepali — <em>“Don’t worry, we are rescuing you”</em> — and listened in silence. Out of the pitch-black rock chamber came a faint, rasping reply: <em>“hunchha”</em> — “yes”.</p>',
          '<h2>Carried out piggyback — and with hands pressed in prayer</h2>',
          '<p>Moments later came the sight that left hardened soldiers and waiting relatives weeping at the tunnel mouth. First, 30-year-old Sanjay Sah emerged carried piggyback on the shoulders of a mud-caked rescuer; despite nine days without sunlight or food, he managed to raise a hand to the crowd. Immediately behind him, 45-year-old mechanical supervisor Kabir Maharjan was borne out on a stretcher — initially unable to move his arms or legs from exhaustion and cold exposure, yet holding his palms pressed together in a silent <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130a" alt="Nepalese Army soldiers beside an Mi-17 rescue helicopter in Kathmandu during a Himalayan disaster operation">',
          '<figcaption>Nepalese Army personnel beside an Mi-17 helicopter in Kathmandu during a Himalayan disaster relief operation. With roads and bridges washed away across the Rasuwa gorge, both Sanjay Sah and Kabir Maharjan were airlifted directly by helicopter to hospital in Kathmandu minutes after emerging from the tunnel. File photo: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Both men were airlifted immediately by helicopter to Kathmandu, where Kabir Maharjan’s brother Amir Maharjan and sister-in-law Lakshmi Naini were waiting at the hospital. While Kabir Maharjan was admitted to intensive care for rewarming and medical stabilisation, doctors pronounced Sanjay Sah stable the same day. From his ward, Sah described surviving in absolute darkness on trickles of cold mountain seepage, trapped air held in the higher crown of the tunnel and continuous recitation of Hindu <em>maha mantra</em> prayers to keep despair at bay.</p>',
          '<p>Nepal’s Energy Minister Biraj Bhakta Shrestha hailed the extraction with the words: “As long as there is breath, there is hope!” — a message echoed by Home Minister Sudan Gurung as teams pressed deeper into the damaged complex.</p>',
          '<h2>A spark of grace amid High Asia’s climate reckoning</h2>',
          '<p>Pulling two men alive from nine days beneath the mountain did not soften the broader catastrophe. For Himalayan geologists and engineers, the August 2026 disaster delivered the starkest warning yet of how exposed hundreds of run-of-river and tunnelled hydropower plants are as warming high-altitude slopes destabilise glaciers, moraine lakes and permafrost above narrow gorges. Yet for thousands of Nepali families following the dig hour by hour, that single whispered <em>“hunchha”</em> behind sixty metres of mud remained living proof of why rescue crews keep digging long after every textbook says time has run out.</p>',
          '<hr>',
          '<h3>Sources and documentation</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4 September 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — on-site accounts from Upper Trishuli-3A in Rasuwa district, Brig. Gen. Raja Ram Basnet, Energy Minister Biraj Bhakta Shrestha and Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> &amp; <strong>The Independent</strong> (4 September 2026): Hospital and family interviews concerning Sanjay Sah (30) and Kabir Maharjan (45), alongside Foreign Minister Shisir Khanal’s briefing on the 26 August 2026 glacier and rock collapse.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>Independent Power Producers’ Association, Nepal (IPPAN)</strong> (4–5 September 2026): Hydropower damage assessments and official casualty/missing ranges across Nepal and Tibet (1,280–1,308 confirmed dead and 5,083–5,600+ missing at the time of the rescue).</li>',
          '</ul>',
          '<p class="kilder">Editorial note: In cross-border mountain disasters where roads and communications are severed, official death and missing counts vary across Nepali ministries, industry associations and international wire services; the full documented range is therefore stated explicitly.</p>'
        ].join('\n')
      },

      no: {
        heroAlt: 'Inngang til et underjordisk vannkraftverk hugget inn i fjellveggen i Rasuwa-distriktet i Nepal',
        heroCap: 'Inngangen til et underjordisk vannkraftanlegg i Rasuwa-distriktet langs Trishuli- og Bhote Kosi-elvesystemet i det nordlige Nepal — samme bratte fjelldal der to arbeidere i september 2026 ble trukket levende ut fra Upper Trishuli-3A etter ni døgn bak sammenpressede steinmasser. Foto: Nirmal Dulal / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.',
        bodyHtml: [
          '<p class="lead"><em>I tunnelredningens historie går det en uskreven grense rundt det femte og sjette døgnet, der kulde, oksygenmangel, stigende vann og utmattelse nesten alltid overmanner selv erfarne fjellarbeidere. Ved Upper Trishuli-3A i det nordlige Nepal var ni hele døgn passert da soldater og utenlandske tunneleksperter fredag morgen 4. september 2026 ropte inn i en nyåpnet spalte i mørket — og fikk svar.</em></p>',
          '<h2>Morgenen da fjellet slapp taket</h2>',
          '<p>Katastrofen startet høyt over tregrensen på grensen mellom Nepal og Tibet onsdag morgen 26. august 2026. Et massivt ras av breis og fjellvegg utløste en flodbølge av gjørme, knust granitt og smeltevann ned gjennom de trange elvedalene nord for Kathmandu — en bølge av en slik kraft at Nepals utenriksminister Shisir Khanal kort etter omtalte den som en «Himalaya-tsunami».</p>',
          '<p>På sin vei ned gjennom Rasuwa-distriktet rev flodbølgen med seg broer, veistrekninger, arbeidsleirer og transformatorstasjoner og rammet minst tolv vannkraftanlegg langs vassdraget. På tvers av Nepal og Tibet oppga myndigheter og internasjonale nyhetsbyråer i begynnelsen av september mellom 1 280 og 1 308 bekreftede omkomne, mens mellom 5 083 og over 5 600 mennesker fortsatt sto oppført som savnet — et spenn i tallene som gjenspeilte at hele landsbyer og midlertidige ingeniørleirer i høylandet var feid bort uten fullstendige mannskapslister.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/vandkraft-reservoir-rasuwa.jpg?v=20261130a" alt="Oppdemmet vannkraftmagasin og tunnelinntak omgitt av bratte fjellsider i Rasuwa-distriktet i Nepal">',
          '<figcaption>Oppdemmet vannmagasin og inntaksport til en vannkrafttunnel i Rasuwa-distriktet i Nord-Nepal. Sammenslutningen av uavhengige kraftprodusenter i Nepal anslo etter flodbølgen 26. august 2026 rundt 900 savnede arbeidere fordelt på tolv vannkraftprosjekter. Foto: Shree Krishna Dhital / Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.da">CC BY-SA 3.0</a>.</figcaption>',
          '</figure>',
          '<p>Ved vannkraftprosjektet Upper Trishuli-3A langs Trishuli-elven befant den 30 år gamle mekaniske formannen Sanjay Sah (i flere nepalske og internasjonale medier også stavet Shah) fra Saptari-distriktet seg ved tunnelanlegget da drønnet fra flodbølgen rullet ned gjennom juvet. Fra sykesengen fortalte han senere hvordan han rakk å rope en advarsel til 40–45 kolleger om å løpe for livet sekunder før gjørme, trestammer og kampestein slo inn i tunnelåpningen og slukket alt lys.</p>',
          '<aside class="factbox" aria-label="Tidslinje for tunnelredningen ved Upper Trishuli-3A">',
          '<h3>Ni døgn bak 60 meter fjellskred — oversikt</h3>',
          '<ul>',
          '<li><strong>26. august 2026 (morgen):</strong> Et bre- og fjellskred på grensen mellom Nepal og Tibet sender en voldsom styrtflom gjennom Rasuwa-distriktet og rammer minst 12 vannkraftverk, blant dem Upper Trishuli-3A.</li>',
          '<li><strong>27. august – 3. september:</strong> Nepals hær under ledelse av bl.a. brigadegeneral Raja Ram Basnet arbeider døgnet rundt sammen med tunneleksperter fra India, Kina og Sør-Korea samt den internasjonale tunnelrådgiveren Arnold Dix for å bryte gjennom en 50–60 meter lang propp av sammenpresset gjørme og steinblokker.</li>',
          '<li><strong>4. september 2026 (morgen, dag 10 av innsatsen):</strong> Ved gjennombruddet roper redningslagene inn i mørket og hører svaret <em>«hunchha»</em> («ja / greit»). To arbeidere — 30-årige Sanjay Sah og 45-årige Kabir Maharjan — hentes levende ut og flys med helikopter til Kathmandu.</li>',
          '<li><strong>De menneskelige omkostningene:</strong> Ifølge Nepals bransjeforening for uavhengige kraftprodusenter var rundt 557 personer savnet bare ved Trishuli-3A — herav anslagsvis 115 inne i hovedtunnelen.</li>',
          '</ul>',
          '</aside>',
          '<h2>50 til 60 meter hardpakket gjørme — og ett hvisket ord</h2>',
          '<p>Oppgaven som møtte Nepals hær og de tilkalte ingeniørlagene fra India, Kina og Sør-Korea, lignet ikke noe vanlig steinskred. Vannmassenes enorme trykk hadde presset slam, elvestein, vridd armeringsstål og knuste maskindeler sammen til en 50 til 60 meter dyp propp som var nesten like hard som våt betong, men samtidig så ustabil at ukontrollert sprengning kunne utløse nye ras eller lede elvevann rett inn i eventuelle luftlommer lenger inne i fjellet.</p>',
          '<p>Blant de internasjonale rådgiverne på stedet var Arnold Dix, president i <em>International Tunnelling and Underground Space Association</em>, som tre år tidligere ble verdenskjent under redningen av 41 innesperrede tunnelarbeidere i Silkyara i Nord-India. Sammen med nepalske militæringeniører under brigadegeneral Raja Ram Basnet tvang lagene seg meter for meter gjennom tunnelmunningen gjennom ni døgn med regn, etterskred og ødelagte tilførselsveier.</p>',
          '<p>Gjennombruddet kom fredag morgen 4. september — ni fulle døgn etter at tunnelen lukket seg. Da de fremste redningsfolkene fikk åpnet en spalte bak gjørmeproppen og ropte på nepalsk inn i mørket — <em>«Ikke vær redde, vi er her for å redde dere»</em> — ble det helt stille. Så lød et svakt, hest <em>«hunchha»</em> («ja») tilbake fra fjellveggen.</p>',
          '<h2>Båret ut på ryggen — med hendene foldet i bønn</h2>',
          '<p>Kort etter kom synet som fikk soldater og pårørende ved tunnelmunningen til å bryte ut i gråt. Først ble 30 år gamle Sanjay Sah båret ut i dagslyset på ryggen av en gjørmete redningsmann; tross ni døgn uten sollys eller mat klarte han å løfte den ene hånden til hilsen. Rett bak fulgte den 45 år gamle mekaniske arbeidslederen Kabir Maharjan på båre — ute av stand til å bevege armer og ben av utmattelse og nedkjøling, men med håndflatene presset sammen i <em>namaste</em>.</p>',
          '<figure class="inline-fig">',
          '<img src="../assets/img/nepal-tunnel-2026/nepals-haer-helikopter-redning.jpg?v=20261130a" alt="Soldater fra Nepals hær ved et Mi-17-helikopter i Kathmandu under en katastrofeinnsats">',
          '<figcaption>Soldater fra Nepals hær ved et Mi-17-helikopter i Kathmandu under en katastrofeinnsats i Himalaya. Fordi flodbølgen hadde revet bort veier og broer i Rasuwa-juvet, ble både Sanjay Sah og Kabir Maharjan evakuert direkte med helikopter til sykehus i Kathmandu minutter etter redningen. Arkivfoto: Ministry of Defence, Government of India / Wikimedia Commons, <a href="https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf">GODL-India</a>.</figcaption>',
          '</figure>',
          '<p>Begge mennene ble straks fløyet med helikopter til Kathmandu, der Kabir Maharjans bror Amir Maharjan og svigerinnen Lakshmi Naini ventet på sykehuset. Mens Kabir Maharjan ble lagt inn på intensivavdeling for oppvarming og medisinsk stabilisering, ble Sanjay Sahs tilstand allerede samme dag vurdert som stabil. Fra sykesengen beskrev Sah hvordan de to mennene hadde overlevd i det beksvarte fjellrommet på dryppende kaldt fjellvann, luftlommen i tunnelens øvre profil og uavbrutt fremsigelse av hinduistiske <em>maha mantra</em>-bønner.</p>',
          '<p>Nepals energiminister Biraj Bhakta Shrestha bekreftet redningen med ordene: «Så lenge det er pust, er det håp!» — et budskap gjentatt av innenriksminister Sudan Gurung mens redningslagene fortsatte arbeidet lenger inne i anlegget.</p>',
          '<h2>Et lysglimt midt i Himalayas klimaalvor</h2>',
          '<p>At to mennesker kunne bæres levende ut etter ni døgn under fjellet, endret ikke katastrofens rystende omfang. For geologer og ingeniører i Himalaya ble augustkatastrofen 2026 det hittil skarpeste varselet om hvor sårbare regionens hundrevis av elve- og tunnelkraftverk er når stigende temperaturer i høyden destabiliserer isbreer og permafrost over trange elvedaler — og for tusenvis av familier i Nepal ble det hviskede <em>«hunchha»</em> bak seksti meter gjørme stående som beviset på hvorfor redningslag fortsetter å grave lenge etter at alle tabeller sier at tiden er ute.</p>',
          '<hr>',
          '<h3>Kilder og dokumentasjon</h3>',
          '<ul>',
          '<li><strong>Agence France-Presse (AFP) / France 24</strong> (4. september 2026): <em>Two trapped tunnel workers rescued in Nepal \'miracle\'</em> — opplysninger fra Upper Trishuli-3A i Rasuwa-distriktet, brigadegeneral Raja Ram Basnet, energiminister Biraj Bhakta Shrestha og tunnelekspert Arnold Dix.</li>',
          '<li><strong>Associated Press (AP) / The Boston Globe</strong> &amp; <strong>The Independent</strong> (4. september 2026): Sykehus- og pårørendeopplysninger om Sanjay Sah (30) og Kabir Maharjan (45) samt utenriksminister Shisir Khanals redegjørelse for skredet 26. august 2026.</li>',
          '<li><strong>Gulf News</strong> &amp; <strong>Independent Power Producers\' Association, Nepal (IPPAN)</strong> (4.–5. september 2026): Oversikter over rammede vannkraftprosjekter samt spennet i offisielle døds- og savnettall i Nepal og Tibet (1 280–1 308 bekreftet omkomne og 5 083–5 600+ savnede).</li>',
          '</ul>',
          '<p class="kilder">Redaksjonell merknad: Ved grenseoverskridende naturkatastrofer i ulendt fjellterreng varierer de offisielle døds- og savnetoppgavene mellom nepalske departementer, bransjeorganisasjoner og internasjonale nyhetsbyråer; artikkelen oppgir derfor hele kildeintervallet.</p>'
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
        if (!pakke[slug] && ARTIKLER[slug][sp]) {
          pakke[slug] = ARTIKLER[slug][sp];
        }
      }
    }
  } catch (_) {}

  /* 2) Registrér kicker-ord og faste fraser i NORDLYS_KAT & NORDLYS_FRASER */
  try {
    window.NORDLYS_KAT = window.NORDLYS_KAT || {};
    var kat = {
      'Udland & Mirakler': ['Utrikes & Mirakel', 'World & Miracles', 'Utland & Mirakler'],
      'Mirakler': ['Mirakel', 'Miracles', 'Mirakler'],
      'Reportage': ['Reportage', 'Feature', 'Reportasje'],
      'Baggrund': ['Bakgrund', 'Background', 'Bakgrunn']
    };
    for (var k in kat) {
      if (Object.prototype.hasOwnProperty.call(kat, k) && !window.NORDLYS_KAT[k]) {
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

  /* 4) Anvend kurateret brødtekst + hero-tekst ved sprogskift (fungerer både med
        og uden live-serverens oversaet-krop.js i lokalt preview) */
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
