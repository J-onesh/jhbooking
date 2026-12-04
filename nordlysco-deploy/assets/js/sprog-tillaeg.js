/* Nordlys & Co. — sprogtillæg (15.11.2026)
   ---------------------------------------------------------------------
   Lægges EFTER indhold-i18n.js og fraser-i18n.js og FØR i18n.js.

   Tre ting, som de eksisterende sprogfiler ikke dækkede:
     1. Den nye artikel om frimurerne fandtes ikke i indholdsoversættelsen,
        så dens kort stod på dansk i alle sprog.
     2. Emne-navne, emne-beskrivelser og de nye "Se alle i …"-linjer.
     3. Datoer, læsetid og tællere ("4 artikler · nyeste først").

   Filen tilføjer til de eksisterende tabeller — den overskriver intet.
   --------------------------------------------------------------------- */
(function () {
  'use strict';

  var SPROG = ['da', 'sv', 'en', 'no'];

  /* ---------- 1. Den nye artikel i indholdsoversættelsen ---------- */
  var FRIMURERNE = {
    da: {
      t: '1. Washington, hjørnesten lagt med korn, vin og olie',
      d: 'Fra Salomos tempel til Rosslyn, fra oplysningens biblioteker til Capitoliums hjørnesten — en fortælling om håndværkere, der byggede mere end sten. Og et kritisk opgør: eden, tavsheden og myterne, der blev opfundet i Paris i 1897.',
      k: 'Historie & Mysterier · Fortælling'
    },
    sv: {
      t: '1. Hörnstenen, lagd med korn, vin och olja — George Washington, 1793',
      d: 'Från Salomos tempel till Rosslyn, från upplysningens bibliotek till Kapitoliums hörnsten — en berättelse om hantverkare som byggde mer än sten. Och ett kritiskt uppgörelse: eden, tystnaden och myterna som uppfanns i Paris 1897.',
      k: 'Historia & Mysterier · Berättelse'
    },
    en: {
      t: '1. The cornerstone, laid with grain, wine and oil — George Washington, 1793',
      d: 'From Solomon\u2019s Temple to Rosslyn, from Enlightenment libraries to the cornerstone of the Capitol — a story about craftsmen who built more than stone. And a critical reckoning: the oath, the silence and the myths invented in Paris in 1897.',
      k: 'History & Mysteries · Story'
    },
    no: {
      t: '1. Hjørnesteinen, lagt med korn, vin og olje — George Washington, 1793',
      d: 'Fra Salomos tempel til Rosslyn, fra opplysningstidens biblioteker til Capitoliums hjørnestein — en fortelling om håndverkere som bygde mer enn stein. Og et kritisk oppgjør: eden, tausheten og mytene som ble oppfunnet i Paris i 1897.',
      k: 'Historie & Mysterier · Fortelling'
    }
  };
  window.NORDLYS_INDHOLD = window.NORDLYS_INDHOLD || {};
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['frimurerne-lysbyggerne-2026']) {
      window.NORDLYS_INDHOLD[s]['frimurerne-lysbyggerne-2026'] = FRIMURERNE[s];
    }
  });

  /* Artiklen om Mike Marcum (15.11.2026) */
  var MARCUM = {
    da: {
      t: 'Skruen forsvandt — og bagefter forsvandt han selv',
      d: 'En 21-årig fra Missouri stjal seks transformere fra en elkraftstation for at bygge en tidsmaskine i baghaven. I 1995 fortalte han Art Bell om den. Tyve år senere fortalte han, at han selv var rejst — og vågnede i en mark 1.300 kilometer væk.',
      k: 'Historie & Mysterier · Fortælling'
    },
    sv: {
      t: 'Skruven försvann — och efteråt försvann han själv',
      d: 'En 21-åring från Missouri stal sex transformatorer från ett kraftverk för att bygga en tidsmaskin i trädgården. 1995 berättade han om den för Art Bell. Tjugo år senare berättade han att han själv hade rest — och vaknade på en åker 130 mil bort.',
      k: 'Historia & Mysterier · Berättelse'
    },
    en: {
      t: 'The screw vanished — and then he vanished too',
      d: 'A 21-year-old from Missouri stole six power transformers from a substation to build a time machine in his backyard. In 1995 he told Art Bell about it. Twenty years later he said he had travelled himself — and woke up in a field 800 miles away.',
      k: 'History & Mysteries · Story'
    },
    no: {
      t: 'Skruen forsvant — og etterpå forsvant han selv',
      d: 'En 21-åring fra Missouri stjal seks transformatorer fra et kraftanlegg for å bygge en tidsmaskin i bakgården. I 1995 fortalte han Art Bell om den. Tjue år senere fortalte han at han selv hadde reist — og våknet på et jorde 130 mil unna.',
      k: 'Historie & Mysterier · Fortelling'
    }
  };
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['mike-marcum-tidsmaskinen-2026']) {
      window.NORDLYS_INDHOLD[s]['mike-marcum-tidsmaskinen-2026'] = MARCUM[s];
    }
  });

  /* ---------- 2. Faste fraser: emner, beskrivelser, kategoriled ---------- */
  if (window.nordlysFraser) {
    window.nordlysFraser({
      /* Emne-navne */
      'Samfund & Retsstat': ['Samhälle & Rättsstat', 'Society & Rule of Law', 'Samfunn & Rettsstat'],
      'Udland': ['Utrikes', 'World', 'Utland'],
      'Erhverv': ['Näringsliv', 'Business', 'Næringsliv'],
      'Klima & Energi': ['Klimat & Energi', 'Climate & Energy', 'Klima & Energi'],
      'Historie & Mysterier': ['Historia & Mysterier', 'History & Mysteries', 'Historie & Mysterier'],
      'Tech & AI': ['Teknik & AI', 'Tech & AI', 'Teknologi & AI'],
      'Kronik & Debat': ['Kronik & Debatt', 'Opinion & Debate', 'Kronikk & Debatt'],

      /* Emne-beskrivelser */
      'Retssikkerhed, magt og myndighedernes praksis.': [
        'Rättssäkerhet, makt och myndigheternas praxis.',
        'Rule of law, power and how authorities act.',
        'Rettsikkerhet, makt og myndighetenes praksis.'],
      'Konflikter, diplomati og krigens virkelighed.': [
        'Konflikter, diplomati och krigets verklighet.',
        'Conflicts, diplomacy and the reality of war.',
        'Konflikter, diplomati og krigens virkelighet.'],
      '\u00d8konomi, virksomheder og markedets logik.': [
        'Ekonomi, företag och marknadens logik.',
        'Economy, companies and the logic of the market.',
        'Økonomi, selskaper og markedets logikk.'],
      'Energiomstilling, havvind og vejret forude.': [
        'Energiomställning, havsbaserad vind och vädret framöver.',
        'Energy transition, offshore wind and the weather ahead.',
        'Energiomstilling, havvind og været fremover.'],
      'Myter, mysterier og historiens skjulte lag.': [
        'Myter, mysterier och historiens dolda lager.',
        'Myths, mysteries and the hidden layers of history.',
        'Myter, mysterier og historiens skjulte lag.'],
      'Kunstig intelligens, regulering og teknologisk magt.': [
        'Artificiell intelligens, reglering och teknologisk makt.',
        'Artificial intelligence, regulation and technological power.',
        'Kunstig intelligens, regulering og teknologisk makt.'],
      'Kronikker, debatindlæg og ledere.': [
        'Krönikor, debattinlägg och ledare.',
        'Essays, opinion pieces and editorials.',
        'Kronikker, debattinnlegg og ledere.'],

      /* Kategoriled, der går igen */
      'Sikkerhed': ['Säkerhet', 'Security', 'Sikkerhet'],
      'Fortælling': ['Berättelse', 'Story', 'Fortelling'],
      'Nyhedsoverblik': ['Nyhetsöversikt', 'News overview', 'Nyhetsoverblikk'],
      'Undersøgende': ['Granskande', 'Investigative', 'Granskende'],
      'Nyhedsanalyse': ['Nyhetsanalys', 'News analysis', 'Nyhetsanalyse'],
      'nyeste først': ['senaste först', 'newest first', 'nyeste først'],
      'min': ['min', 'min', 'min'],

      /* Knapper og labels på emne-siderne */
      'Brødsmuler': ['Brödsmulor', 'Breadcrumbs', 'Brødsmuler'],
      'Alle historier i emnet': ['Alla artiklar i ämnet', 'All stories in this topic', 'Alle saker i emnet'],
      'Nyeste først': ['Senaste först', 'Newest first', 'Nyeste først'],
      'Til toppen': ['Till toppen', 'Back to top', 'Til toppen'],
      '(nu)': ['(nu)', '(now)', '(nå)']
    });
  }

  /* ---------- 3. Datoer, tællere og kategoriled i DOM'en ---------- */
  var MDR = {
    da: ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
    sv: ['jan.', 'feb.', 'mars', 'apr.', 'maj', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'],
    no: ['jan.', 'feb.', 'mars', 'apr.', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  /* Omvendt opslag: dansk forkortelse → indeks */
  var DANSK = {};
  MDR.da.forEach(function (m, i) { DANSK[m.replace('.', '')] = i; });

  function lang() { return window.nordlysLang || 'da'; }

  function datoTekst(tekst, l) {
    if (l === 'da') return tekst;
    /* "15. nov. 2026"  ·  "11. nov."  ·  "15. nov 2026" */
    return tekst.replace(/(\d{1,2})\.?\s*(jan|feb|mar|apr|maj|jun|jul|aug|sep|okt|nov|dec)\.?([,\s]+\d{4})?/gi,
      function (hel, dag, mdr, aar) {
        var i = DANSK[mdr.toLowerCase()];
        if (i === undefined || !MDR[l] || !MDR[l][i]) return hel;
        var a = (aar || '').replace(/^[,\s]+/, '');
        if (l === 'en') return MDR.en[i] + ' ' + dag + (a ? ', ' + a : '');
        return dag + '. ' + MDR[l][i] + (a ? ' ' + a : '');
      });
  }

  function taellerTekst(tekst, l) {
    var m = tekst.match(/^(\d+)\s+artikler?\s*·\s*(.+)$/);
    if (!m) return tekst;
    var n = m[1], rest = m[2].trim();
    var ord = { sv: 'artiklar', en: 'articles', no: 'artikler', da: 'artikler' }[l];
    var enk = { sv: 'artikel', en: 'article', no: 'artikkel', da: 'artikel' }[l];
    var hale = window.nordlysFrase ? (window.nordlysFrase(rest) || rest) : rest;
    return n + ' ' + (n === '1' ? enk : ord) + ' · ' + hale;
  }

  /* Kategoriled som "Historie & Mysterier · Fortælling" oversættes del for del */
  function segmentTekst(tekst, l) {
    if (l === 'da' || tekst.indexOf('·') < 0) return tekst;
    var dele = tekst.split('·');
    var ude = dele.map(function (d) {
      var rent = d.trim();
      if (!rent) return d;
      var dato = datoTekst(rent, l);
      if (dato !== rent) return d.replace(rent, dato);
      if (!window.nordlysFrase) return d;
      var o = window.nordlysFrase(rent);
      if (!o || o === rent) return d;
      return d.replace(rent, o);
    });
    return ude.join('·');
  }

  var SELEKTORER = '.emne-kat, .dd-kat, .dd-dato, .emne-kicker';
  var origEl = typeof WeakMap === 'function' ? new WeakMap() : null;

  function ret(el, l) {
    if (!el || !el.textContent) return;
    var nu = el.textContent;
    if (l === 'da') {
      if (origEl && origEl.has(el)) {
        var gemt = origEl.get(el);
        if (nu !== gemt) el.textContent = gemt;
      } else if (origEl) {
        origEl.set(el, nu);
      }
      return;
    }
    var før = (origEl && origEl.has(el)) ? origEl.get(el) : nu;
    var efter = før;
    if (/^\s*\d+\s+artikler?\s*\u00b7/.test(før)) {
      efter = taellerTekst(før.trim(), l);
    } else {
      efter = datoTekst(efter, l);
      efter = segmentTekst(efter, l);
    }
    if (efter !== før) {
      if (origEl && !origEl.has(el)) origEl.set(el, før);
      if (el.textContent !== efter) el.textContent = efter;
    }
  }

  function gennemsoeg(l) {
    var els = document.querySelectorAll(SELEKTORER);
    for (var i = 0; i < els.length; i++) ret(els[i], l);
  }

  /* ---------- 3b. Kort i emne-listerne (article.card) ---------- */
  function foersteSaetning(t) {
    if (!t) return '';
    var m = String(t).match(/^(.{0,240}?[.!?])(\s|$)/);
    return m ? m[1] : String(t).slice(0, 220);
  }

  function oversaetKort(l) {
    var I = window.NORDLYS_INDHOLD && window.NORDLYS_INDHOLD[l];
    if (!I) return;
    var kort = document.querySelectorAll('article.card, .card');
    for (var i = 0; i < kort.length; i++) {
      var k = kort[i];
      var a = k.querySelector('a[href*="articles/"]');
      if (!a) continue;
      var slug = (a.getAttribute('href') || '').split('/').pop().replace(/\.html.*$/, '');
      var o = I[slug];
      if (!o) continue;
      if (o.t) {
        var h3 = k.querySelector('h3');
        if (h3) {
          var maal = h3.querySelector('a') || h3;
          if (maal.textContent.trim() !== o.t) maal.textContent = o.t;
        }
      }
      if (o.d) {
        var p = k.querySelector('.card-body > p');
        if (p) {
          var saet = foersteSaetning(o.d);
          if (p.textContent.trim() !== saet) p.textContent = saet;
        }
      }
    }
  }

  function koer() {
    var l = lang();
    oversaetKort(l);
    gennemsoeg(l);
  }

  /* i18n.js har allerede kørt sin oversættelse, når denne fil når hertil
     på nogle sider — derfor kører vi både nu og ved hvert sprogskift. */
  document.addEventListener('nordlys:lang', function () { setTimeout(koer, 60); });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(koer, 120); });
  } else {
    setTimeout(koer, 120);
  }
  setTimeout(koer, 600);

  /* Offentliggjort til menu-emner.js og evt. andre moduler */
  window.nordlysSprog = {
    dato: function (tekst) { return datoTekst(tekst, lang()); },
    fraserNavn: function (tekst) { return window.nordlysFrase ? (window.nordlysFrase(tekst) || tekst) : tekst; },
    artikeltitel: function (slug, fallback) {
      var I = window.NORDLYS_INDHOLD && window.NORDLYS_INDHOLD[lang()];
      var o = I && I[slug];
      return (o && o.t) || fallback;
    }
  };

  /* Artiklen om AI, dommedagsuret og beviserne (15.11.2026) */
  var AI_KONTROL = {
    da: {
      t: 'AI ude af kontrol: professorerne, uret og beviserne',
      d: 'The Why Files satte i 2023 tre scener op: en chatbot, en drone og et ur i Chicago. Her er fortællingen, professorerne bag advarslerne og de tal, forskerne selv arbejder med.',
      k: 'Tech & AI · Analyse'
    },
    sv: {
      t: 'AI utom kontroll: professorerna, klockan och bevisen',
      d: 'The Why Files satte 2023 upp tre scener: en chattbot, en drönare och en klocka i Chicago. Här är berättelsen, professorerna bakom varningarna och de siffror forskarna själva arbetar med.',
      k: 'Tech & AI · Analys'
    },
    en: {
      t: 'AI out of control: the professors, the clock and the evidence',
      d: 'The Why Files set up three scenes in 2023: a chatbot, a drone and a clock in Chicago. Here are the story, the professors behind the warnings and the numbers researchers work with themselves.',
      k: 'Tech & AI · Analysis'
    },
    no: {
      t: 'AI ute av kontroll: professorene, klokken og bevisene',
      d: 'The Why Files satte i 2023 opp tre scener: en chatbot, en drone og en klokke i Chicago. Her er fortellingen, professorene bak advarslene og tallene forskerne selv arbeider med.',
      k: 'Tech & AI · Analyse'
    }
  };
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['ai-ude-af-kontrol-2026']) {
      window.NORDLYS_INDHOLD[s]['ai-ude-af-kontrol-2026'] = AI_KONTROL[s];
    }
  });


  /* Artiklen om dobbeltspalten og Nobelprisen (15.11.2026) */
  var DOBBELTSPALTE = {
    da: {
      t: "'Kan du løse det, venter der en Nobelpris'",
      d: 'Send én elektron gennem to spalter, og den lander som ét punkt. Gør det titusind gange, og der tegner sig et bølgemønster. Her er det underlige ved forsøget, punkt for punkt.',
      k: 'Tech & AI · Videnskab'
    },
    sv: {
      t: "'Kan du lösa det, väntar ett Nobelpris'",
      d: 'Jim Al-Khalili förklarade dubbelspalten på The Royal Institution och utlovade ett pris till den som kan lösa den. Tretton år senare har priset fortfarande inte getts för förklaringen.',
      k: 'Tech & AI · Vetenskap'
    },
    en: {
      t: "'Solve it and a Nobel Prize is waiting'",
      d: 'Jim Al-Khalili explained the double slit at the Royal Institution and offered a prize to anyone who can solve it. Thirteen years on, the prize has still not been given for the explanation.',
      k: 'Tech & AI · Science'
    },
    no: {
      t: "'Kan du løse det, venter det en Nobelpris'",
      d: 'Jim Al-Khalili forklarte dobbeltspalten ved The Royal Institution og lovet en pris til den som kan løse den. Tretten år senere er prisen fortsatt ikke gitt for forklaringen.',
      k: 'Tech & AI · Vitenskap'
    }
  };
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['dobbeltspalten-nobelpris-2026']) {
      window.NORDLYS_INDHOLD[s]['dobbeltspalten-nobelpris-2026'] = DOBBELTSPALTE[s];
    }
  });

  /* Portrættet af Jim Al-Khalili (15.11.2026) */
  var ALKHALILI = {
    da: {
      t: 'Manden i klippet: fra Bagdad til Albemarle Street',
      d: 'Jim Al-Khalili er professor i teoretisk kernefysik i Surrey, vært på Radio 4 og manden, der i 2013 lovede en Nobelpris til den, der kan løse dobbeltspalten. Historien om vejen dertil.',
      k: 'Tech & AI · Portræt'
    },
    sv: {
      t: 'Mannen i klippet: från Bagdad till Albemarle Street',
      d: 'Jim Al-Khalili är professor i teoretisk kärnfysik i Surrey, programledare på Radio 4 och mannen som 2013 lovade ett Nobelpris till den som kan lösa dubbelspalten. Historien om vägen dit.',
      k: 'Tech & AI · Porträtt'
    },
    en: {
      t: 'The man in the clip: from Baghdad to Albemarle Street',
      d: 'Jim Al-Khalili is professor of theoretical nuclear physics in Surrey, a BBC Radio 4 host and the man who in 2013 promised a Nobel Prize to whoever can solve the double slit.',
      k: 'Tech & AI · Profile'
    },
    no: {
      t: 'Mannen i klippet: fra Bagdad til Albemarle Street',
      d: 'Jim Al-Khalili er professor i teoretisk kjernefysikk i Surrey, programleder på Radio 4 og mannen som i 2013 lovet en Nobelpris til den som kan løse dobbeltspalten.',
      k: 'Tech & AI · Portrett'
    }
  };
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['jim-al-khalili-portraet-2026']) {
      window.NORDLYS_INDHOLD[s]['jim-al-khalili-portraet-2026'] = ALKHALILI[s];
    }
  });

  /* Special report om Grand Theft Auto VI (16.11.2026 — dansk grundudgave + oversættelser) */
  var GTA_VI = {
    da: {
      t: 'Grand Theft Auto VI: Derfor vil århundredets største underholdningsbegivenhed ændre alt',
      d: 'Efter mere end et årti undervejs er Rockstar Games\u2019 tilbagevenden til Vice City ikke blot endnu en storlancering \u2014 det er et kulturelt nybrud p\u00e5 vej til at overg\u00e5 film, musik og enhver interaktiv verden f\u00f8r den.',
      k: 'Gaming & Kultur · Særrapport'
    },
    sv: {
      t: 'Grand Theft Auto VI: Därför kommer århundradets största nöjeshändelse att skriva om allt',
      d: 'Efter mer än ett decennium i produktion är Rockstar Games återkomst till Vice City inte bara ännu en storsäljare — det är ett kulturellt skifte på väg att överskugga film, musik och varje interaktiv värld som någonsin byggts.',
      k: 'Spel & Kultur · Specialrapport'
    },
    en: {
      t: 'Grand Theft Auto VI: Why the Biggest Entertainment Event of the Century Is About to Rewrite Everything',
      d: 'More than a decade in the making, Rockstar Games\u2019 return to Vice City isn\u2019t just another blockbuster release\u2014it is a seismic cultural moment poised to eclipse film, music, and every interactive world ever built.',
      k: 'Gaming & Culture · Special Report'
    },
    no: {
      t: 'Grand Theft Auto VI: Derfor vil århundrets største underholdningsbegivenhet endre alt',
      d: 'Etter mer enn et tiår under utvikling er Rockstar Games\u2019 retur til Vice City ikke bare nok en storlansering — det er et kulturelt vendepunkt som kan overgå film, musikk og enhver interaktiv verden før den.',
      k: 'Spill & Kultur · Spesialrapport'
    }
  };
  SPROG.forEach(function (s) {
    window.NORDLYS_INDHOLD[s] = window.NORDLYS_INDHOLD[s] || {};
    if (!window.NORDLYS_INDHOLD[s]['grand-theft-auto-vi-2026']) {
      window.NORDLYS_INDHOLD[s]['grand-theft-auto-vi-2026'] = GTA_VI[s];
    }
  });

  /* Kicker-ordbog til de nye sektioner (bruges af fraser-i18n.js) */
  window.NORDLYS_KAT = window.NORDLYS_KAT || {};
  [
    ["Gaming & Kultur · Særrapport", { da: "Gaming & Kultur · Særrapport", sv: "Spel & Kultur · Specialrapport", en: "Gaming & Culture · Special Report", no: "Spill & Kultur · Spesialrapport" }],
    ["Gaming & Kultur",       { da: "Gaming & Kultur",       sv: "Spel & Kultur",         en: "Gaming & Culture",      no: "Spill & Kultur" }],
    ["Særrapport",            { da: "Særrapport",            sv: "Specialrapport",        en: "Special Report",        no: "Spesialrapport" }],
    ["Gaming & Culture · Special Report", { da: "Gaming & Culture · Special Report", sv: "Spel & Kultur · Specialrapport", en: "Gaming & Culture · Special Report", no: "Spill & Kultur · Spesialrapport" }],
    ["Gaming & Culture",      { da: "Gaming & Culture",      sv: "Spel & Kultur",         en: "Gaming & Culture",      no: "Spill & Kultur" }],
    ["Special Report",        { da: "Special Report",        sv: "Specialrapport",        en: "Special Report",        no: "Spesialrapport" }],
    ["Tech & AI · Portræt",   { da: "Tech & AI · Portræt",   sv: "Tech & AI · Porträtt",  en: "Tech & AI · Profile",   no: "Tech & AI · Portrett" }],
    ["Tech & AI · Videnskab", { da: "Tech & AI · Videnskab", sv: "Tech & AI · Vetenskap", en: "Tech & AI · Science",   no: "Tech & AI · Vitenskap" }],
    ["Tech & AI · Analyse",   { da: "Tech & AI · Analyse",   sv: "Tech & AI · Analys",    en: "Tech & AI · Analysis",  no: "Tech & AI · Analyse" }]
  ].forEach(function (par) {
    if (!window.NORDLYS_KAT[par[0]]) window.NORDLYS_KAT[par[0]] = par[1];
  });

  /* Kicker-ordbog, enkeltord: metatlinjen «Tech & AI · Portræt · 15. nov. 2026 · 5 min læsning»
     deles op ved hvert »·« og slås op ét led ad gangen (se prikListe i fraser-i18n.js). */
  [
    ["Tech & AI",         { da: "Tech & AI",         sv: "Tech & AI",         en: "Tech & AI",        no: "Tech & AI" }],
    ["Portræt",           { da: "Portræt",           sv: "Porträtt",          en: "Profile",          no: "Portrett" }],
    ["Videnskab",         { da: "Videnskab",         sv: "Vetenskap",         en: "Science",          no: "Vitenskap" }],
    ["Analyse",           { da: "Analyse",           sv: "Analys",            en: "Analysis",         no: "Analyse" }],
    ["Debat",             { da: "Debat",             sv: "Debatt",            en: "Debate",           no: "Debatt" }],
    ["Nyhedsanalyse",     { da: "Nyhedsanalyse",     sv: "Nyhetsanalys",      en: "News analysis",    no: "Nyhetsanalyse" }],
    ["Erhverv",           { da: "Erhverv",           sv: "Näringsliv",        en: "Business",         no: "Næringsliv" }],
    ["Klima & Energi",    { da: "Klima & Energi",    sv: "Klimat & Energi",   en: "Climate & Energy", no: "Klima & Energi" }],
    ["Kronik & Debat",    { da: "Kronik & Debat",    sv: "Krönika & Debatt",  en: "Opinion",          no: "Kronikk & Debatt" }],
    ["Forklaring",        { da: "Forklaring",        sv: "Förklaring",        en: "Explainer",        no: "Forklaring" }],
    ["Reportage",         { da: "Reportage",         sv: "Reportage",         en: "Report",           no: "Reportasje" }],
    ["Baggrund",          { da: "Baggrund",          sv: "Bakgrund",          en: "Background",       no: "Bakgrunn" }],
    ["Interview",         { da: "Interview",         sv: "Intervju",          en: "Interview",        no: "Intervju" }]
  ].forEach(function (par) {
    if (!window.NORDLYS_KAT[par[0]]) window.NORDLYS_KAT[par[0]] = par[1];
  });

  /* Fælles fraser, som fraselisten i fraser-i18n.js ikke dækkede (16.11.2026):
     «← Tilbage til forsiden» stod på dansk i EN/SV/NO på alle emne-sider. */
  try {
    if (window.nordlysFraser) window.nordlysFraser({
      "← Tilbage til forsiden": ["← Tillbaka till startsidan", "← Back to the front page", "← Tilbake til forsiden"],
      "Politisk fokus": ["Politiskt fokus", "Political Spotlight", "Politisk fokus"],
      "Udvalgt historie": ["Utvald historia", "Featured Story", "Utvalgt historie"]
    });
  } catch (_) {}

  /* Fraselaget (fraser-i18n.js) scanner siden, når det selv er klar. Denne fil tilføjer
     titler og kicker-ord til NORDLYS_INDHOLD/NORDLYS_KAT og beder derfor om en ny
     gennemkørsel, så også metatlinjen «Tech & AI · Portræt · 15. nov. 2026 · 5 min læsning»
     bliver oversat. Kører to gange: straks og efter alt andet er indlæst. */
  (function () {
    function igen() {
      var lang = window.nordlysLang || 'da';
      try { document.dispatchEvent(new CustomEvent('nordlys:lang', { detail: { lang: lang } })); } catch (_) {}
      /* fraser-i18n.js' officielle indgang: gennemgår siden med de nye ord i hånden */
      try { if (window.nordlysApplyIndhold) window.nordlysApplyIndhold(lang); } catch (_) {}
    }
    setTimeout(igen, 60); setTimeout(igen, 350); setTimeout(igen, 900);
    setTimeout(igen, 1800);
    window.addEventListener('load', function () { setTimeout(igen, 120); });
  })();

})();
