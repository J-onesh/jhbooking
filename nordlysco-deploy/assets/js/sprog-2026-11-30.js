/* Nordlys & Co. — sprogmodul for artiklerne 26.–30. nov. 2026 (oprettet 30.11.2026)
 ---------------------------------------------------------------------
 INDLÆSES EFTER indhold-i18n.js, fraser-i18n.js og sprog-tillaeg.js og FØR i18n.js.

 Formål: de fire sprogknapper (DA / SV / EN / NO) skal ALTID virke på alle
 sider og i alle artikler. Det betyder tre ting, som dette modul sørger for:

 1. ARTIKLERNE har titel (t), manchet (d) og kicker (k) på alle fire sprog.
    Mangler en artikel i NORDLYS_INDHOLD, står overskriften på dansk, selv om
    læseren har valgt svensk, engelsk eller norsk — knappen "virker" altså ikke.
    Her tilføjes:
      · logbog-30-november-2026-to-doere
      · bag-pigtraaden-gaza-whistleblowere-2026
      · hertil-og-ikke-laengere
 2. KICKER-ORD i NORDLYS_KAT ("Logbog", "Dokumentation", "Interviewserie" …),
    så metatlinjen »Udland · Logbog · 30. nov. 2026 · 11 min læsning« oversættes
    led for led.
 3. BYLINE OG FOOTER som faste fraser ("Skrevet med hjælp fra Arena AI",
    "Ansvarshavende redaktør", "Freelancejournalist",
    "Redigeret i samarbejde med Arena AI").

 Brødteksten oversættes ikke her — den maskinoversættes af oversaet-krop.js med
 synlig note, præcis som på resten af sitet.

 NY ARTIKEL? Tilføj den i ARTIKLER nedenfor med alle fire sprog, og (hvis den
 har nye ord i kickeren) i KAT. Filen overskriver intet, den udfylder kun huller.
 --------------------------------------------------------------------- */
(function () {
  'use strict';

  var SPROG = ['da', 'sv', 'en', 'no'];

  /* ---------- 1. Artikler: titel (t), manchet (d), kicker (k) ---------- */
  var ARTIKLER = {

    'logbog-30-november-2026-to-doere': {
      da: {
        t: 'Logbog 30. november: To døre, to ultimatummer',
        d: 'Samme dag åbnede Israel for en multinational styrkes indmarch i Gaza, mens Iran holdt sit to-dages tilbud om at åbne Hormuzstrædet på bordet. En logbog over to betingede løfter — og det, der skete på vandet imens.',
        k: 'Udland · Logbog'
      },
      sv: {
        t: 'Loggbok 30 november: Två dörrar, två ultimatum',
        d: 'Samma dag öppnade Israel för att en multinationell styrka ska rycka in i Gaza, medan Iran höll fast vid sitt tvådagarserbjudande om att öppna Hormuzsundet. En loggbok om två villkorade löften — och om det som hände på vattnet under tiden.',
        k: 'Utrikes · Loggbok'
      },
      en: {
        t: 'Logbook, 30 November: Two doors, two ultimatums',
        d: 'On the same day Israel opened the door to a multinational force entering Gaza, Iran kept its two-day offer to reopen the Strait of Hormuz on the table. A logbook of two conditional promises — and of what happened on the water in the meantime.',
        k: 'World · Logbook'
      },
      no: {
        t: 'Loggbok 30. november: To dører, to ultimatummer',
        d: 'Samme dag åpnet Israel for at en multinasjonal styrke rykker inn i Gaza, mens Iran holdt fast i tilbudet om å åpne Hormuzstredet på to dager. En loggbok om to betingede løfter — og om det som skjedde på vannet imens.',
        k: 'Utland · Loggbok'
      }
    },

    'bag-pigtraaden-gaza-whistleblowere-2026': {
      da: {
        t: 'Bag pigtråden: Hvad whistleblowere afslørede om Gazas uskrevne regler',
        d: 'ITV-dokumentaren »Breaking Ranks: Inside Israel\u2019s War« bragte i slutningen af 2025 sjældent forekommende vidnesbyrd fra aktive og tidligere israelske soldater frem i offentligheden - og afdækkede gabet mellem den officielle doktrin for magtanvendelse i Gaza og hverdagens praksis på jorden.',
        k: 'Udland · Dokumentation'
      },
      sv: {
        t: 'Bakom taggtråden: Vad visselblåsare avslöjade om Gazas oskrivna regler',
        d: 'ITV-dokumentären »Breaking Ranks: Inside Israel\u2019s War« förde i slutet av 2025 fram sällan förekommande vittnesmål från aktiva och tidigare israeliska soldater — och blottade gapet mellan den officiella doktrinen för våldsanvändning i Gaza och vardagens praktik på marken.',
        k: 'Utrikes · Dokumentation'
      },
      en: {
        t: 'Behind the wire: what whistleblowers revealed about Gaza\u2019s unwritten rules',
        d: 'In late 2025, ITV\u2019s documentary »Breaking Ranks: Inside Israel\u2019s War« brought rare testimony from serving and former Israeli soldiers into the public domain — exposing the gap between the official doctrine on the use of force in Gaza and everyday practice on the ground.',
        k: 'World · Documentation'
      },
      no: {
        t: 'Bak piggtråden: Hva varslerne avslørte om Gazas uskrevne regler',
        d: 'ITV-dokumentaren »Breaking Ranks: Inside Israel\u2019s War« brakte i slutten av 2025 sjeldne vitnesbyrd fra aktive og tidligere israelske soldater ut i offentligheten — og avdekket gapet mellom den offisielle doktrinen for maktbruk i Gaza og praksisen i hverdagen.',
        k: 'Utland · Dokumentasjon'
      }
    },

    'hertil-og-ikke-laengere': {
      da: {
        t: 'Hertil og ikke længere',
        d: 'Hvad er det, vi stræber efter, når vi bryder menneskerettighederne for at opretholde en lov? Nordlys & Co. åbner en løbende interviewserie om grænsen mellem retsstat og vilkårlighed.',
        k: 'Samfund & Retsstat · Interviewserie'
      },
      sv: {
        t: 'Härtill och inte längre',
        d: 'Vad är det vi strävar efter när vi bryter mot de mänskliga rättigheterna för att upprätthålla en lag? Nordlys & Co. öppnar en löpande intervjuserie om gränsen mellan rättsstat och godtycke.',
        k: 'Samhälle & Rättsstat · Intervjuserie'
      },
      en: {
        t: 'Thus far, and no further',
        d: 'What is it we are striving for when we break human rights in order to uphold a law? Nordlys & Co. opens a running interview series on the boundary between the rule of law and arbitrariness.',
        k: 'Society & Rule of Law · Interview series'
      },
      no: {
        t: 'Hertil og ikke lenger',
        d: 'Hva er det vi strekker oss etter når vi bryter menneskerettighetene for å opprettholde en lov? Nordlys & Co. åpner en løpende intervjuserie om grensen mellom rettsstat og vilkårlighet.',
        k: 'Samfunn & Rettsstat · Intervjuserie'
      }
    },

    'gaeldssanering-i-danmark-2026': {
      da: {
        t: 'Hullet i bunden: Gældssanering i Danmark — og spørgsmålet om, hvem der fortjener en ny start',
        d: 'Gældssanering er den danske retsstats mest lavmælte velfærdsordning: en domstolskendelse, der kan slette gæld, som et menneske aldrig bliver i stand til at betale. Men ordningen gives med vidt forskellige resultater alt efter, hvor i landet man bor — og i praksis kun til dem, der allerede har en fod at stå på. Er den en rettighed, en nåde eller en nødreparation i bunden af samfundet?',
        k: 'Samfund & Retsstat · Analyse'
      },
      sv: {
        t: 'Hålet i botten: Skuldsanering i Danmark — och frågan om vem som förtjänar en ny start',
        d: 'Skuldsanering är den danska rättsstatens tystaste välfärdsordning: ett domstolsbeslut som kan stryka skulder som en människa aldrig kommer att kunna betala. Men ordningen tillämpas med vitt skilda resultat beroende på var i landet man bor — och i praktiken bara för dem som redan har en fot att stå på. Är den en rättighet, en nåd eller en nödreparation i samhällets botten?',
        k: 'Samhälle & Rättsstat · Analys'
      },
      en: {
        t: 'The hole at the bottom: Debt relief in Denmark — and the question of who deserves a fresh start',
        d: 'Debt relief is the quietest welfare scheme in the Danish rule of law: a court ruling that can wipe out debt a person will never be able to pay. But the scheme produces wildly different results depending on where in the country you live — and in practice it reaches only those who already have a foot to stand on. Is it a right, a favour or an emergency repair at the bottom of society?',
        k: 'Society & Rule of Law · Analysis'
      },
      no: {
        t: 'Hullet i bunnen: Gjeldsordning i Danmark — og spørsmålet om hvem som fortjener en ny start',
        d: 'Gjeldsordning er den danske rettsstatens stilleste velferdsordning: en domstolskjennelse som kan slette gjeld et menneske aldri blir i stand til å betale. Men ordningen gir svært ulike resultater alt etter hvor i landet man bor — og i praksis bare til dem som allerede har en fot å stå på. Er den en rettighet, en nåde eller en nødreparasjon i bunnen av samfunnet?',
        k: 'Samfunn & Rettsstat · Analyse'
      }
    }

  };

  window.NORDLYS_INDHOLD = window.NORDLYS_INDHOLD || {};
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    Object.keys(ARTIKLER).forEach(function (slug) {
      /* Udfyld kun huller — en kurateret oversættelse andre steder vinder. */
      if (!window.NORDLYS_INDHOLD[s][slug]) window.NORDLYS_INDHOLD[s][slug] = ARTIKLER[slug][s];
    });
  });

  /* ---------- 2. Kicker-ordbog (NORDLYS_KAT) ---------- */
  window.NORDLYS_KAT = window.NORDLYS_KAT || {};
  var KAT = [
    ['Logbog',        { da: 'Logbog',        sv: 'Loggbok',        en: 'Logbook',        no: 'Loggbok' }],
    ['Dokumentation', { da: 'Dokumentation', sv: 'Dokumentation', en: 'Documentation',  no: 'Dokumentasjon' }],
    ['Interviewserie',{ da: 'Interviewserie',sv: 'Intervjuserie',  en: 'Interview series', no: 'Intervjuserie' }],
    ['Billedserie',   { da: 'Billedserie',   sv: 'Bildserie',      en: 'Photo Essay',    no: 'Bildeserie' }],
    ['Sikkerhed',     { da: 'Sikkerhed',     sv: 'Säkerhet',       en: 'Security',       no: 'Sikkerhet' }],
    ['Fortælling',    { da: 'Fortælling',    sv: 'Berättelse',     en: 'Story',          no: 'Fortelling' }],
    ['Analyse',       { da: 'Analyse',       sv: 'Analys',         en: 'Analysis',       no: 'Analyse' }]
  ];
  KAT.forEach(function (par) {
    if (!window.NORDLYS_KAT[par[0]]) window.NORDLYS_KAT[par[0]] = par[1];
  });

  /* ---------- 3. Faste fraser: byline, footer, småetiketter ---------- */
  try {
    if (window.nordlysFraser) window.nordlysFraser({
      'Skrevet med hjælp fra Arena AI': [
        'Skriven med hjälp av Arena AI',
        'Written with the help of Arena AI',
        'Skrevet med hjelp fra Arena AI'
      ],
      'Ansvarshavende redaktør': [
        'Ansvarig utgivare',
        'Editor-in-chief',
        'Ansvarlig redaktør'
      ],
      'Freelancejournalist': [
        'Frilansjournalist',
        'Freelance journalist',
        'Frilansjournalist'
      ],
      'Redigeret i samarbejde med Arena AI': [
        'Redigerad i samarbete med Arena AI',
        'Edited in collaboration with Arena AI',
        'Redigert i samarbeid med Arena AI'
      ],
      'Logbog': ['Loggbok', 'Logbook', 'Loggbok'],
      /* Bruges af oversaet-krop.js omkring den kuraterede tekst */
      'Redaktionel oversættelse': [
        'Redaktionell översättning',
        'Editorial translation',
        'Redaksjonell oversettelse'
      ],
      'Læs på originalsproget (dansk)': [
        'Läs på originalspråket (danska)',
        'Read in the original language (Danish)',
        'Les på originalspråket (dansk)'
      ],
      'Denne artikel er redaktionelt oversat til': [
        'Den här artikeln är redaktionellt översatt till',
        'This article is editorially translated into',
        'Denne artikkelen er redaksjonelt oversatt til'
      ],
      'læsning': ['läsning', 'read', 'lesning'],
      'Logbogens næste linjer': [
        'Loggbokens nästa rader',
        'The next lines in the logbook',
        'Loggbokens neste linjer'
      ]
    });
  } catch (_) {}

  /* ---------- 4. Bed sproglaget køre igen med de nye opslag ---------- */
  function igen() {
    var lang = window.nordlysLang || 'da';
    try {
      if (typeof document !== 'undefined' && document.dispatchEvent) {
        document.dispatchEvent(new CustomEvent('nordlys:lang', { detail: { lang: lang } }));
      }
    } catch (_) {}
    try { if (window.nordlysApplyIndhold) window.nordlysApplyIndhold(lang); } catch (_) {}
  }
  setTimeout(igen, 40);
  setTimeout(igen, 300);
  setTimeout(igen, 900);
  try {
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('load', function () { setTimeout(igen, 60); });
    }
  } catch (_) {}

})();
