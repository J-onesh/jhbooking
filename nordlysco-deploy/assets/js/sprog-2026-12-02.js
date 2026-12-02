/* Nordlys & Co. — sprogmodul for portrættet af Jacob Haugaard (oprettet 02.12.2026)
 ---------------------------------------------------------------------
 INDLÆSES EFTER indhold-i18n.js, sprog-tillaeg.js og fraser-i18n.js og
 FØR kurateret-2026-12-02.js og i18n.js (samme mønster som sprog-2026-11-30.js).

 Formål: de fire sprogknapper (DA / SV / EN / NO) skal ALTID virke på alle
 sider og i alle artikler. Dette modul tilføjer for
 · jacob-haugaard-portraet-2026
 titel (t), manchet (d) og kicker (k) på alle fire sprog, nye kicker-ord
 i NORDLYS_KAT og de faste fraser (byline/footer/notetekster), som siden
 ellers mangler, når fraserne kun ligger i de andre artiklers moduler.

 Brødteksten oversættes ikke her — den er kurateret i kurateret-2026-12-02.js
 (bygget fra tools/kurateret/jacob-haugaard-portraet-2026/) og vises af
 oversaet-krop.js. Der er dermed ingen huller i nogen sprogversion.
 --------------------------------------------------------------------- */
(function () {
  'use strict';

  var SPROG = ['da', 'sv', 'en', 'no'];

  /* ---------- 1. Artikel: titel (t), manchet (d), kicker (k) ---------- */
  var ARTIKLER = {

    'jacob-haugaard-portraet-2026': {
      da: {
        t: 'Englen bag tossen: Portræt af Jacob Haugaard',
        d: 'Som 12-årig svarede han, at han ville blive berømt — og det holdt stik. Portræt af Jacob Haugaard: barndommen mellem Risskov og Færøerne, tossen, alkoholen, de 23.253 stemmer, livet ved Wedellsborg og hovedrollen i en film af en dobbelt Oscar-vinder.',
        k: 'Kultur · Portræt'
      },
      sv: {
        t: 'Ängeln bakom galningen: Porträtt av Jacob Haugaard',
        d: 'Som tolvåring svarade han att han skulle bli berömd — och svaret kom att hålla. Porträtt av Jacob Haugaard: barndomen mellan Risskov och Färöarna, galenskapen, alkoholen, de 23 253 rösterna, livet vid Wedellsborg och huvudrollen i en film av en dubbelt Oscar-vinnare.',
        k: 'Kultur · Porträtt'
      },
      en: {
        t: 'The angel behind the fool: A portrait of Jacob Haugaard',
        d: 'When he was twelve, he answered that he would become famous — and the answer held. A portrait of Jacob Haugaard: a childhood split between Risskov and the Faroe Islands, the clowning, the drinking, the 23,253 votes, life at Wedellsborg and the lead role in a film by a two-time Oscar winner.',
        k: 'Culture · Portrait'
      },
    no: {
      t: 'Engelen bak tosen: Portrett av Jacob Haugaard',
      d: 'Som 12-åring svarte han at han ville bli berømt — og svaret kom til å holde. Portrett av Jacob Haugaard: barndommen mellom Risskov og Færøyene, tosken, alkoholen, de 23 253 stemmene, livet ved Wedellsborg og hovedrollen i en film av en dobbel Oscar-vinner.',
      k: 'Kultur · Portrett'
    }
    },

    'mormonsagen-tro-haab-og-voldtaegt-2026': {
      da: {
        t: 'Da kirken blev dommer: Mormonsagen og retsstatens gr\u00e6nse',
        d: 'TV 2-dokumentaren \u201eTro, h\u00e5b og voldt\u00e6gt\u201c fulgte Kiran Vesterholm, der gennem \u00e5r blev bed\u00f8vet og voldtaget af sin mand \u2014 mens mormonkirkens ledelse kendte overgrebene og valgte kirkens egen straf til. Manden blev til sidst d\u00f8mt. Kirkens tavshed blev det aldrig. Om et parallelt retssystem midt i en dansk retsstat \u2014 og om den gr\u00e6nse, serien \u201eHertil og ikke l\u00e6ngere\u201c konstant bev\u00e6ger sig langs.',
        k: 'Samfund & Retsstat \u00b7 Analyse'
      },
      sv: {
        t: 'N\u00e4r kyrkan blev domare: Mormonsaken och r\u00e4ttsstatens gr\u00e4ns',
        d: 'TV 2:s dokument\u00e4r \u201eTro, hopp och v\u00e5ldt\u00e4kt\u201c f\u00f6ljde Kiran Vesterholm, som genom \u00e5r blev bed\u00f6vat och v\u00e5ldtagen av sin man \u2014 medan mormonkyrkans ledning k\u00e4nde till \u00f6vergreppen och valde kyrkans egna straff i st\u00e4llet f\u00f6r polisen. Mannen d\u00f6mdes till slut. Kyrkans tystnad blev det aldrig. Om ett parallellt r\u00e4ttssystem mitt i en dansk r\u00e4ttsstat \u2014 och om gr\u00e4nsen mellan r\u00e4ttsstat och godtycke.',
        k: 'Samh\u00e4lle & R\u00e4ttsstat \u00b7 Analys'
      },
      en: {
        t: 'When the church became the judge: The Mormon case and the limits of the rule of law',
        d: 'TV 2\u2019s documentary \u201cTro, h\u00e5b og voldt\u00e6gt\u201d (Faith, Hope and Rape) followed Kiran Vesterholm, who for years was sedated and raped by her husband \u2014 while the leadership of their faith community, the Mormon church, knew of the abuse and chose the church\u2019s own punishment instead of the police. The man was eventually convicted. The church\u2019s silence never was. A story about a parallel legal system in the middle of a Danish rule-of-law state.',
        k: 'Society & Rule of Law \u00b7 Analysis'
      },
      no: {
        t: 'Da kirken ble dommer: Mormonsaken og rettsstatens grense',
        d: 'TV 2-dokumentaren \u201cTro, h\u00e5b og voldt\u00e6gt\u201d (Tro, h\u00e5p og voldtekt) fulgte Kiran Vesterholm, som gjennom \u00e5r ble bed\u00f8vet og voldtatt av sin mann \u2014 mens mormonkirkens ledelse kjente til overgrepene og valgte kirkens egen straff i stedet for politiet. Mannen ble til slutt d\u00f8mt. Kirkens taushet ble det aldri. Om et parallelt rettssystem midt i en dansk rettsstat.',
        k: 'Samfunn & Rettstat \u00b7 Analyse'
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
    ['Kultur', { da: 'Kultur', sv: 'Kultur', en: 'Culture', no: 'Kultur' }],
    ['Portræt', { da: 'Portræt', sv: 'Porträtt', en: 'Portrait', no: 'Portrett' }],
    ['Underholdning', { da: 'Underholdning', sv: 'Underhållning', en: 'Entertainment', no: 'Underholdning' }],
    /* Ord fra tidligere moduler, gentaget så siden ikke er afhængig af dem: */
    ['Logbog', { da: 'Logbog', sv: 'Loggbok', en: 'Logbook', no: 'Loggbok' }],
    ['Dokumentation', { da: 'Dokumentation', sv: 'Dokumentation', en: 'Documentation', no: 'Dokumentasjon' }],
    ['Interviewserie', { da: 'Interviewserie', sv: 'Intervjuserie', en: 'Interview series', no: 'Intervjuserie' }],
    ['Analyse', { da: 'Analyse', sv: 'Analys', en: 'Analysis', no: 'Analyse' }]
  ];
  KAT.forEach(function (par) {
    if (!window.NORDLYS_KAT[par[0]]) window.NORDLYS_KAT[par[0]] = par[1];
  });

  /* ---------- 3. Faste fraser: byline, footer, notetekster ---------- */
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
      'læsning': ['läsning', 'read', 'lesning']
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
