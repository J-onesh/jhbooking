/* Nordlys & Co. — sproglag: fraser, mønstre og artikelopslag (11. nov. 2026)
   ---------------------------------------------------------------------
   TRE REGLER — indført efter fejlene på live-siden 11. nov. 2026:

   1. DANSK ER GRUNDSPROGET. I dansk visning røres siden ikke. Skifter læseren
      tilbage til dansk, sættes den oprindelige tekst ind igen, tegn for tegn.
      (Det forrige lag skrev danske overskrifter og bylines om — også på dansk.)

   2. ALT ANDET END BRØDTEKST oversættes her:
        · fraselisten        dansk tekst → [svensk, engelsk, norsk]
        · mønstre            dato, kategori, læsetid, «A · B · C»-linjer
        · artikelopslag      titel/manchet fra indhold-i18n.js (kort, hovedhistorie,
                             lister, artikelhoved)
      Brødteksten (NORDLYS_MT_SEL) oversættes ikke her, men på læserens klik
      i oversaet-krop.js.

   3. NYT INDHOLD FANGES AF SIG SELV. En MutationObserver oversætter alt, hvad
      andre scripts sætter ind senere: forsidekortene, tickeren, cookiebjælken,
      formularbeskeder. Derfor holder sproget også efter en genindlæsning.

   Ny tekst på en side?  Kør  python3 tools/sprogtjek.py local  — den lister
   præcis de tekster, der mangler. Fælles fraser står nederst i denne fil,
   sidens egne i assets/js/fraser/<side>.js.
   --------------------------------------------------------------------- */
(function () {
  "use strict";

  var BASE = "da";
  var IDX = { sv: 0, en: 1, no: 2 };
  var FRASER = window.NORDLYS_FRASER = window.NORDLYS_FRASER || {};

  /* Det, der maskinoversættes på klik — og derfor IKKE røres af fraselaget. */
  var MT_SEL = "article .article-body, article .article-hero figcaption, article figure figcaption, article svg text, article .credit-box, " +
               "article .medvirkende, article .kilde-note, article .ai-note, article .tags";
  window.NORDLYS_MT_SEL = MT_SEL;
  /* Links til andre artikler («Læs også», lister): titlen kommer fra indhold-i18n.js, også
     når linket står inde i brødteksten. Maskinoversættelsen springer dem derfor over. */
  var ARTIKELLINK_SEL = ".list-item h4 a[href], .callout a[href]";
  var FRITAG_FRA_MT = ".reaction-bar, article[lang=\"en\"] .ai-note";
  window.NORDLYS_ARTIKELLINK_SEL = ARTIKELLINK_SEL + ", a.card, " + FRITAG_FRA_MT;

  var SPRING = "script,style,noscript,template,textarea,code,pre,[data-i18n],[data-no-i18n]," +
               ".lang-switch,.nordlys-mt,.nordlys-listen-prompt,[lang]:not(html):not(article)," + MT_SEL;
  var ATTR = ["placeholder", "aria-label", "title", "alt"];

  function norm(s) { return String(s == null ? "" : s).replace(/\u00ad/g, "").replace(/\s+/g, " ").trim(); }
  function foer(s) { return s.match(/^\s*/)[0]; }
  function efter(s) { return s.match(/\s*$/)[0]; }

  /* Sidefiler kalder nordlysFraser({ "dansk": ["svensk", "engelsk", "norsk"] }).
     Værdien 0 betyder: ens på alle sprog (navne, mærker, tal). */
  window.nordlysFraser = function (o) { for (var k in o) FRASER[norm(k)] = o[k]; };

  function frase(tekst, lang) {
    var k = norm(tekst), e = FRASER[k];
    if (e === 0) return k;
    if (!e) return "";
    return e[IDX[lang]] || "";
  }
  /* Til tekster, der ikke står i DOM'en (window.prompt o.l.). */
  window.nordlysFrase = function (da) {
    var lang = window.nordlysLang || BASE;
    return lang === BASE ? da : (frase(da, lang) || da);
  };

  /* ---------- Mønstre ---------- */
  function kat(del, lang) {
    var K = window.NORDLYS_KAT && window.NORDLYS_KAT[del];
    if (K && K[lang]) return K[lang];
    var R = window.NORDLYS_ROLE && window.NORDLYS_ROLE[del];
    if (R && R[lang]) return R[lang];
    return "";
  }
  var MND = { jan: 1, feb: 2, mar: 3, apr: 4, maj: 5, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, dec: 12 };
  var MND_KORT = {
    sv: ["jan.", "feb.", "mars", "apr.", "maj", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "dec."],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    no: ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."]
  };
  var MND_LANG = {
    sv: ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    no: ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"]
  };
  var DATO_RE = /^(\d{1,2})\.? ([A-Za-zæøå]{3,9})\.?,? (\d{4})$/;
  function dato(del, lang) {
    var m = del.match(DATO_RE);
    if (!m) return "";
    var mo = MND[m[2].slice(0, 3).toLowerCase()];
    if (!mo) return "";
    var navn = (m[2].length > 3 ? MND_LANG : MND_KORT)[lang][mo - 1];
    return parseInt(m[1], 10) + (lang === "no" ? ". " : " ") + navn + " " + m[3];
  }
  var LAES = { sv: "min läsning", en: "min read", no: "min lesning" };
  var ART_ORD = { sv: ["artikel", "artiklar"], en: ["article", "articles"], no: ["artikkel", "artikler"] };
  function minutter(del, lang) {
    var m = del.match(/^(\d+) min\.? (?:læsning|read)$/);
    if (m) return m[1] + " " + LAES[lang];
    var ma = del.match(/^(\d+)\s+artikler?$/i);
    if (ma && ART_ORD[lang]) return ma[1] + " " + ART_ORD[lang][ma[1] === "1" ? 0 : 1];
    return /^\d+ min$/.test(del) ? del : "";
  }
  function etDel(del, lang) { return frase(del, lang) || kat(del, lang) || dato(del, lang) || minutter(del, lang); }

  /* «Kronik · 27. sep 2026 · 14 min læsning» — hvert led for sig. */
  function prikListe(tekst, lang) {
    if (tekst.indexOf("·") < 0) return "";
    var ramt = false;
    var ud = tekst.split("·").map(function (raa) {
      var del = norm(raa);
      if (!del) return raa;
      var t = etDel(del, lang);
      if (!t) return raa;
      ramt = true;
      return foer(raa) + t + efter(raa);
    });
    return ramt ? ud.join("·") : "";
  }
  /* Fotokreditter under forsiden (kilder.js) er sat sammen af navne og etiketter. */
  var ETIKETTER = [
    [/Forsidefotos:/g, ["Förstasidesbilder:", "Front-page photos:", "Forsidebilder:"]],
    [/Stillbillede:/g, ["Stillbild:", "Still:", "Stillbilde:"]],
    [/Øvrige:/g, ["Övriga:", "Other:", "Øvrige:"]],
    [/Illustration \(AI\):/g, ["Illustration (AI):", "Illustration (AI):", "Illustrasjon (AI):"]],
    [/Foto:/g, ["Foto:", "Photo:", "Foto:"]]
  ];
  var PRAEFIKS = /^(\s*[›»•]\s*)([\s\S]+)$/;

  function oversaet(tekst, lang, el) {
    var kerne = norm(tekst);
    if (!kerne) return "";
    var t = frase(kerne, lang) || kat(kerne, lang) || dato(kerne, lang) || minutter(kerne, lang);
    if (t) return foer(tekst) + t + efter(tekst);
    var m = tekst.match(PRAEFIKS);
    if (m) { t = oversaet(m[2], lang, el); return t ? m[1] + t : ""; }
    if (el && el.closest(".kilde")) {
      t = tekst;
      ETIKETTER.forEach(function (p) { t = t.replace(p[0], p[1][IDX[lang]]); });
      return t;
    }
    return prikListe(tekst, lang);
  }

  /* ---------- Tekstnoder og attributter ---------- */
  var tilstand = new WeakMap();      /* tekstnode → { orig, sidst } */
  var attrTilstand = new WeakMap();  /* element   → { attr: { orig, sidst } } */

  function skalSpringes(el) { if (!el) return true; if (el.closest(FRITAG_FRA_MT) && !el.closest("[data-i18n],[data-no-i18n],script,style")) return false; return !!el.closest(SPRING); }

  function behandlNode(n, lang) {
    var p = n.parentElement;
    if (skalSpringes(p)) return;
    var st = tilstand.get(n), nu = n.textContent;
    if (st && nu !== st.sidst && nu !== st.orig) { tilstand.delete(n); st = null; }   /* andre har skrevet nyt */
    if (lang === BASE) { if (st && nu !== st.orig) n.textContent = st.orig; return; }
    var orig = st ? st.orig : nu;
    var t = oversaet(orig, lang, p);
    if (t) {
      if (nu !== t) n.textContent = t;
      tilstand.set(n, { orig: orig, sidst: t });
    } else if (st && nu !== orig) {
      n.textContent = orig;
    }
  }
  var SPRING_ATTR = "script,style,noscript,template,[data-no-i18n],.lang-switch,.nordlys-mt,.nordlys-listen-prompt," +
                    "[lang]:not(html):not(article)," + MT_SEL;
  function behandlAttr(el, lang) {
    if (!el || (!el.closest(FRITAG_FRA_MT) && el.closest(SPRING_ATTR))) return;
    var st = attrTilstand.get(el);
    for (var i = 0; i < ATTR.length; i++) {
      var a = ATTR[i];
      if (!el.hasAttribute(a)) continue;
      if (a === "placeholder" && el.hasAttribute("data-i18n-placeholder")) continue;
      var nu = el.getAttribute(a), s = st && st[a];
      if (s && nu !== s.sidst && nu !== s.orig) { delete st[a]; s = null; }
      if (lang === BASE) { if (s && nu !== s.orig) el.setAttribute(a, s.orig); continue; }
      var orig = s ? s.orig : nu;
      var t = frase(orig, lang);
      if (t) {
        if (nu !== t) el.setAttribute(a, t);
        if (!st) { st = {}; attrTilstand.set(el, st); }
        st[a] = { orig: orig, sidst: t };
      } else if (s && nu !== orig) {
        el.setAttribute(a, orig);
      }
    }
  }
  function gaaIgennem(rod, lang) {
    if (!rod) return;
    if (rod.nodeType === 3) { behandlNode(rod, lang); return; }
    if (rod.nodeType !== 1) return;
    if (rod.closest && rod.closest("script,style,noscript,template")) return;
    behandlAttr(rod, lang);
    var els = rod.querySelectorAll("[placeholder],[aria-label],[title],[alt]");
    for (var i = 0; i < els.length; i++) behandlAttr(els[i], lang);
    var w = document.createTreeWalker(rod, NodeFilter.SHOW_TEXT), n, noder = [];
    while ((n = w.nextNode())) if (n.textContent.trim()) noder.push(n);
    for (var j = 0; j < noder.length; j++) behandlNode(noder[j], lang);
  }

  /* ---------- Artikelopslag: titel og manchet fra indhold-i18n.js ---------- */
  var slugTilstand = new WeakMap();  /* element → { html, tekst, sidst } */
  var origTitel = null;

  function saet(el, t) {             /* t tom ⇒ sæt originalen tilbage */
    if (!el) return;
    var st = slugTilstand.get(el), nu = el.textContent;
    if (st && nu !== st.sidst && nu !== st.tekst) { slugTilstand.delete(el); st = null; }
    if (!t) { if (st && nu !== st.tekst) el.innerHTML = st.html; return; }
    if (!st) st = { html: el.innerHTML, tekst: nu };
    if (nu !== t) el.textContent = t;
    st.sidst = t;
    slugTilstand.set(el, st);
  }
  function slugAf(a) {          /* <a>-element: bruger den fulde adresse (a.href), så relative links også virker */
    var m = String((a && (a.href || a.getAttribute("href"))) || "").match(/articles\/([a-z0-9-]+)\.html/);
    return m ? m[1] : "";
  }
  function origSprog(slug) { return (window.NORDLYS_ORIGSPROG && window.NORDLYS_ORIGSPROG[slug]) || BASE; }
  function art(slug, lang) {
    if (!slug || lang === origSprog(slug)) return null;                    /* originalen står urørt */
    /* Dansk visning af en engelsk artikel: originalen står, indtil læseren selv har
       bedt om maskinoversættelse af netop den artikel (oversaet-krop.js). */
    var I = window.NORDLYS_INDHOLD && window.NORDLYS_INDHOLD[lang];
    return (I && I[slug]) || null;
  }
  /* Første sætning — uden at knække ved «kl.», «ca.», «bl.a.» eller et årstal med punktum. */
  function foersteSaetning(s) {
    s = String(s || "").trim();
    var re = /[.!?](?=\s+[A-ZÆØÅÄÖ«„"'(])/g, m;
    while ((m = re.exec(s))) {
      var foran = s.slice(0, m.index);
      if (/(?:^|\s)(?:kl|ca|bl\.a|f\.eks|fx|dvs|nr|st|jf|mio|mia|pct|inkl|ekskl|evt|osv|Dr|Mr|Mrs|No|vs|approx|e\.g|i\.e|c|t\.ex|bl\.a|m\.m|d|s)$/i.test(foran)) continue;
      if (/\d$/.test(foran) && s.charAt(m.index) === "." && /^\s+\d/.test(s.slice(m.index + 1))) continue;
      return s.slice(0, m.index + 1);
    }
    return /[.!?…]$/.test(s) ? s : s + ".";
  }
  window.nordlysFoersteSaetning = foersteSaetning;

  function anvendArtikler(lang) {
    var m = location.pathname.match(/\/articles\/([a-z0-9-]+)\.html/);
    if (m) {
      var e = art(m[1], lang);
      /* Artikelsiderne bruger .article-hero .head (h1 + p.dek); de ældre sider
         brugte .article-head/.article-dek — begge varianter dækkes her (23.11.2026). */
      ["article .article-head h1", "article .article-hero .head h1", "article .head h1"]
        .forEach(function (v) { saet(document.querySelector(v), e && e.t); });
      ["article .article-dek", "article .article-hero .head .dek", "article .head .dek"]
        .forEach(function (v) { saet(document.querySelector(v), e && e.d); });
      /* Kicker og kicker-linjen under bylinen oversættes via NORDLYS_KAT (tilføjet 16.11.2026) */
      try {
        var kickEl = document.querySelector("article .article-head .kicker, article .article-hero .head .kicker, article .head .kicker");
        if (kickEl) {
          /* e er null på dansk — så skal kickeren sættes tilbage til originalen,
             ellers blev «Tech & AI · Profile» stående efter et skift tilbage til dansk. */
          var kickerTekst = e && e.k ? ((window.nordlysKat && window.nordlysKat(e.k, lang)) || e.k) : null;
          saet(kickEl, kickerTekst);
        }
      } catch (_) {}
      if (origTitel === null) origTitel = document.title;
      var nyTitel = e ? e.t + " — Nordlys & Co." : origTitel;
      if (document.title !== nyTitel) document.title = nyTitel;
    } else {
      if (origTitel === null) origTitel = document.title;
      /* Emne-sider har titlen «Samfund & Retsstat — Nordlys & Co.»; emne-navnet
         oversættes for sig (tilføjet 16.11.2026 — titlen stod på dansk i EN/SV/NO). */
      var tt = origTitel;
      if (lang !== BASE) {
        tt = frase(origTitel, lang);
        if (!tt) {
          var dele = origTitel.split(" — ");
          if (dele.length > 1) {
            var hoved = frase(dele[0], lang) || kat(dele[0], lang);
            if (hoved) { dele[0] = hoved; tt = dele.join(" — "); }
          }
        }
        if (!tt) tt = origTitel;
      }
      if (document.title !== tt) document.title = tt;
    }
    var top = document.querySelector(".top-story");
    if (top) {
      var a = top.querySelector("h1 a");
      var et = a && art(slugAf(a), lang);
      saet(a, et && et.t);
      saet(top.querySelector(".top-story-content > p"), et && et.d);
    }
    var kort = document.querySelectorAll("a.card[href]");
    for (var i = 0; i < kort.length; i++) {
      var ek = art(slugAf(kort[i]), lang);
      saet(kort[i].querySelector("h3"), ek && ek.t);
      saet(kort[i].querySelector(".card-body > p"), ek && foersteSaetning(ek.d));
    }
    var liste = document.querySelectorAll(ARTIKELLINK_SEL);
    for (var j = 0; j < liste.length; j++) {
      var sl = slugAf(liste[j]);
      if (!sl) continue;                       /* ikke et artikellink — fraselaget tager det */
      var el = art(sl, lang);
      saet(liste[j], el && el.t);
    }
  }

  /* ---------- Anvend + overvågning ---------- */
  var obs = null;
  function start() {
    if (!obs || !document.body) return;
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  }
  function anvend(lang, rod) {
    if (!document.body) return;
    if (obs) obs.disconnect();
    try { anvendArtikler(lang); gaaIgennem(rod || document.body, lang); }
    finally { start(); }
  }
  if (window.MutationObserver) {
    obs = new MutationObserver(function (poster) {
      var lang = window.nordlysLang || BASE;
      if (lang === BASE) { obs.disconnect(); try { anvendArtikler(lang); } finally { start(); } return; }
      var roedder = [];
      for (var i = 0; i < poster.length; i++) {
        var r = poster[i], t = r.target, tel = t.nodeType === 1 ? t : t.parentElement;
        if (tel && tel.closest && tel.closest("[data-no-i18n]")) continue;
        if (r.type === "childList") { for (var j = 0; j < r.addedNodes.length; j++) roedder.push(r.addedNodes[j]); }
        else roedder.push(t);
      }
      if (!roedder.length) return;
      obs.disconnect();
      try {
        anvendArtikler(lang);
        for (var k = 0; k < roedder.length; k++) if (roedder[k].isConnected) gaaIgennem(roedder[k], lang);
      } finally { start(); }
    });
  }

  /* i18n.js kalder denne ved start og ved hvert sprogskift. */
  window.nordlysApplyIndhold = function (lang) {
    window.nordlysLang = lang;
    anvend(lang);
  };

  /* Til tools/sprogtjek.py: er denne tekst dækket af en oversættelse? */
  window.nordlysI18nTest = {
    oversaet: function (tekst, lang) { return oversaet(tekst, lang, null); },
    daekketNode: function (n) {
      var p = n.parentElement;
      if (!p) return false;
      if (tilstand.has(n) || slugTilstand.has(p)) return true;
      var k = p.closest("[data-i18n]"), lang = window.nordlysLang || BASE;
      try { if (k && NORDLYS_I18N[lang] && NORDLYS_I18N[lang][k.getAttribute("data-i18n")] !== undefined) return true; } catch (_) {}
      return false;
    },
    daekketAttr: function (el, a) {
      var st = attrTilstand.get(el);
      if (st && st[a]) return true;
      return a === "placeholder" && el.hasAttribute("data-i18n-placeholder");
    }
  };
})();

/* =====================================================================
   FÆLLES FRASER — det, der står på (næsten) alle sider.
   Format:  "dansk tekst": ["svensk", "engelsk", "norsk"]     ·  0 = ens på alle sprog
   ===================================================================== */
nordlysFraser({
  /* Navne og mærker */
  "Jonas Håkansson": 0, "Nordlys & Co.": 0, "The Nordlys Dispatch": 0, "MobilePay": 0, "PayPal": 0, "RSS": 0, "EN": 0,
  "Sitemap": 0, "info@nordlysco.dk": 0, "Jonas": 0,

  /* Topbjælke, menu, mobilmenu */
  "Redaktionen": ["Redaktionen", "Newsroom", "Redaksjonen"],
  "Kontakt": ["Kontakt", "Contact", "Kontakt"],
  "Samfund": ["Samhälle", "Society", "Samfunn"],
  "Nyhedsbrev": ["Nyhetsbrev", "Newsletter", "Nyhetsbrev"],
  "Annoncér": ["Annonsera", "Advertise", "Annonser"],
  "Om redaktionen": ["Om redaktionen", "About the newsroom", "Om redaksjonen"],
  "Støt uafhængige medier": ["Stöd oberoende medier", "Support independent media", "Støtt uavhengige medier"],
  "Støt": ["Stöd", "Support", "Støtt"],
  "Uafhængige": ["Oberoende", "Independent", "Uavhengige"],
  "nordiske nyheder": ["nordiska nyheter", "Nordic news", "nordiske nyheter"],
  "Genvej": ["Genväg", "Shortcuts", "Snarvei"],
  "Nordlys & Co. forside": ["Nordlys & Co. startsida", "Nordlys & Co. front page", "Nordlys & Co. forside"],
  "Søg i artikler": ["Sök bland artiklar", "Search articles", "Søk i artikler"],
  "Søg": ["Sök", "Search", "Søk"],
  "Menu": ["Meny", "Menu", "Meny"],
  "Sektioner": ["Sektioner", "Sections", "Seksjoner"],
  "Seneste overskrifter": ["Senaste rubrikerna", "Latest headlines", "Siste overskrifter"],
  "Forrige historie": ["Föregående historia", "Previous story", "Forrige historie"],

  /* Kategorier og genrer, der ikke står i NORDLYS_KAT */
  "Debat": ["Debatt", "Debate", "Debatt"],
  "Retsstat": ["Rättsstat", "Rule of law", "Rettsstat"],
  "Straffuldbyrdelse": ["Straffverkställighet", "Prison enforcement", "Straffegjennomføring"],
  "Langlæsning": ["Långläsning", "Long read", "Langlesning"],
  "Reportage": ["Reportage", "Report", "Reportasje"],
  "Essay": ["Essä", "Essay", "Essay"],
  "Briefing": ["Briefing", "Briefing", "Briefing"],
  "Regulering": ["Reglering", "Regulation", "Regulering"],
  "Baggrund": ["Bakgrund", "Background", "Bakgrunn"],
  "Explainer": ["Förklaring", "Explainer", "Forklaring"],
  "Betalinger": ["Betalningar", "Payments", "Betalinger"],
  "Politi": ["Polis", "Police", "Politi"],
  "Menneskerettigheder": ["Mänskliga rättigheter", "Human rights", "Menneskerettigheter"],
  "Freelancejournalist": ["Frilansjournalist", "Freelance journalist", "Frilansjournalist"],
  "Fast plads": ["Fast plats", "Fixed slot", "Fast plass"],
  "Politisk fokus": ["Politiskt fokus", "Political Spotlight", "Politisk fokus"],
  "Udvalgt historie": ["Utvald historia", "Featured Story", "Utvalgt historie"],
  "Gaming & Kultur": ["Spel & Kultur", "Gaming & Culture", "Spill & Kultur"],
  "Særrapport": ["Specialrapport", "Special Report", "Spesialrapport"],
  "Illustration i skumringslys af Vice Citys neonoplyste strandboulevard med art deco-hoteller, palmer og sportsvogne": [
    "Illustration i skymningsljus av Vice Citys neonupplysta strandboulevard med art déco-hotell, palmer och sportbilar",
    "Editorial twilight illustration of Vice City’s neon-soaked oceanfront boulevard lined with Art Deco hotels, palm trees, and sports cars",
    "Illustrasjon i skumringslys av Vice Citys neonopplyste strandboulevard med art deco-hotell, palmer og sportsbiler"],
  "Arkivfoto": ["Arkivbild", "Archive photo", "Arkivfoto"],
  "Af": ["Av", "By", "Av"],
  "Vis originaltekst": ["Visa originaltext", "Show original text", "Vis originaltekst"],
  "Udbrændt stue i landsbyen al-Mughayyir nordøst for Ramallah på Vestbredden": [
    "Utbränt vardagsrum i byn al-Mughayyir nordost om Ramallah på Västbanken",
    "Burned living room in the village of al-Mughayyir northeast of Ramallah in the West Bank",
    "Utbrent stue i landsbyen al-Mughayyir nordøst for Ramallah på Vestbredden"],
  "Nyhedsanalyse": ["Nyhetsanalys", "News Analysis", "Nyhetsanalyse"],
  "Billedserie": ["Bildserie", "Photo Essay", "Bildeserie"],
  "Forstørret billede": ["Förstorad bild", "Enlarged image", "Forstørret bilde"],
  "Luk": ["Stäng", "Close", "Lukk"],
  "Forrige billede": ["Föregående bild", "Previous image", "Forrige bilde"],
  "Næste billede": ["Nästa bild", "Next image", "Neste bilde"],
  "← Forrige": ["← Föregående", "← Previous", "← Forrige"],
  "Næste →": ["Nästa →", "Next →", "Neste →"],
  "Israelske styrker er det seneste døgn rykket ind i et bryllup i al-Mughayyir, en velkomstfest i Jericho og en begravelse i Silwad på den besatte Vestbred, mens palæstinensiske myndigheder har registreret over 21 bosætterangreb på ét døgn.": [
    "Israeliska styrkor har det senaste dygnet ryckt in i ett bröllop i al-Mughayyir, en välkomstfest i Jeriko och en begravning i Silwad på den ockuperade Västbanken, medan palestinska myndigheter har registrerat över 21 bosättarattacker på ett dygn.",
    "Israeli forces raided a wedding in al-Mughayyir, a welcome reception in Jericho and a funeral in Silwad in the occupied West Bank over the past 24 hours, as Palestinian authorities recorded more than 21 settler attacks in a single day.",
    "Israelske styrker har det siste døgnet rykket inn i et bryllup i al-Mughayyir, en velkomstfest i Jeriko og en begravelse i Silwad på den okkuperte Vestbredden, mens palestinske myndigheter har registrert over 21 bosetterangrep på ett døgn."],
  "Ruinlandskaber i Rafah og Gaza City, vandkøer mellem murbrokker, nødtelte og udbrændte hjem i al-Mughayyir: 15 frit licenserede fotografier dokumenterer krigens spor over tid med dato, sted og fotograf.": [
    "Ruinlandskap i Rafah och Gaza stad, vattenköer bland rasmassor, nödtält och utbrända hem i al-Mughayyir: 15 fritt licensierade fotografier dokumenterar krigets spår över tid med datum, plats och fotograf.",
    "Ruined neighbourhoods in Rafah and Gaza City, water queues amid rubble, emergency tents and burned homes in al-Mughayyir: 15 freely licensed photographs document the war’s toll over time with date, place and photographer.",
    "Ruinlandskap i Rafah og Gaza by, vannkøer mellom ruiner, nødtelt og utbrente hjem i al-Mughayyir: 15 fritt lisensierte fotografier dokumenterer krigens spor over tid med dato, sted og fotograf."],
  "Moskeen i Silwad øst for Ramallah på Vestbredden, set over det tørre bakkelandskab mod landsbyens hvide huse": [
    "Moskén i Silwad öster om Ramallah på Västbanken, sedd över det torra backlandskapet mot byns vita hus",
    "The mosque in Silwad east of Ramallah in the West Bank, seen across dry hills toward the village’s white houses",
    "Moskeen i Silwad øst for Ramallah på Vestbredden, sett over det tørre bakkelandskapet mot landsbyens hvite hus"],
  "Luftfoto af udbombede boligkvarterer langs en gennemgående vej i Rafah i det sydlige Gaza": [
    "Flygbild av sönderbombade bostadskvarter längs en genomgående väg i Rafah i södra Gaza",
    "Aerial view of bombed residential neighbourhoods along a main road in Rafah in southern Gaza",
    "Luftfoto av utbombede boligkvarterer langs en gjennomgående vei i Rafah sør i Gaza"],
  "Anonym": ["Anonym", "Anonymous", "Anonym"],
  "Debatindlæg": ["Debattinlägg", "Op-ed", "Debattinnlegg"],
  "Redaktionen er bekendt med skribentens identitet": [
    "Redaktionen känner till skribentens identitet",
    "The editors know the author's identity",
    "Redaksjonen er kjent med skribentens identitet"],
  "Domhuset på Nytorv i København med indskriften MED LOV SKAL MAN LAND BYGGE over søjlegangen": [
    "Domhuset på Nytorv i Köpenhamn med inskriptionen MED LOV SKAL MAN LAND BYGGE över pelargången",
    "Copenhagen Courthouse on Nytorv with the inscription MED LOV SKAL MAN LAND BYGGE above the colonnade",
    "Domhuset på Nytorv i København med innskriften MED LOV SKAL MAN LAND BYGGE over søylegangen"],

  /* Nyhedsbrevsboksen (sidespalte) */
  "Jeg giver samtykke til, at Nordlys & Co. opbevarer min e-mail i overensstemmelse med": [
    "Jag samtycker till att Nordlys & Co. sparar min e-postadress i enlighet med",
    "I consent to Nordlys & Co. storing my e-mail address in accordance with",
    "Jeg samtykker til at Nordlys & Co. lagrer e-postadressen min i samsvar med"],
  "privatlivspolitikken": ["integritetspolicyn", "the privacy policy", "personvernerklæringen"],
  "for at sende mig The Dispatch. Afmeld når som helst.": [
    "för att skicka The Dispatch till mig. Avsluta när som helst.",
    "in order to send me The Dispatch. Unsubscribe at any time.",
    "for å sende meg The Dispatch. Meld deg av når som helst."],
  "dig@firma.dk": ["du@foretag.se", "you@company.com", "deg@firma.no"],
  "Indtast venligst en gyldig e-mailadresse.": ["Ange en giltig e-postadress.", "Please enter a valid e-mail address.", "Skriv inn en gyldig e-postadresse."],
  "Bekræft venligst samtykke, så vi må gemme din tilmelding (GDPR).": [
    "Bekräfta samtycket, så att vi får spara din anmälan (GDPR).",
    "Please confirm your consent so that we may store your sign-up (GDPR).",
    "Bekreft samtykket, slik at vi kan lagre påmeldingen din (GDPR)."],
  "Du står allerede på listen — tak for tilliden!": ["Du står redan på listan — tack för förtroendet!", "You are already on the list — thank you for your trust!", "Du står allerede på listen — takk for tilliten!"],
  "Tak for tilmeldingen — du er nu skrevet op.": ["Tack för anmälan — du är nu uppskriven.", "Thank you for signing up — you are now on the list.", "Takk for påmeldingen — du er nå skrevet opp."],
  "Udfyld venligst alle påkrævede felter.": ["Fyll i alla obligatoriska fält.", "Please fill in all required fields.", "Fyll ut alle obligatoriske felt."],
  "Modtaget — vi vender tilbage inden for én hverdag.": ["Mottaget — vi återkommer inom en vardag.", "Received — we will get back to you within one working day.", "Mottatt — vi kommer tilbake innen én virkedag."],
  "Kopieret ✓": ["Kopierat ✓", "Copied ✓", "Kopiert ✓"],
  "Link kopieret": ["Länken kopierad", "Link copied", "Lenken er kopiert"],
  "Kopiér nummeret her:": ["Kopiera numret här:", "Copy the number here:", "Kopier nummeret her:"],

  /* Annoncefelter */
  "Annonce": ["Annons", "Advertisement", "Annonse"],
  "Annonce · Nordlys & Co.": ["Annons · Nordlys & Co.", "Advertisement · Nordlys & Co.", "Annonse · Nordlys & Co."],
  "Hver historie findes på fire sprog": ["Varje artikel finns på fyra språk", "Every story is available in four languages", "Hver sak finnes på fire språk"],
  "Dansk, svensk, engelsk og norsk — samme dag, uden genindlæsning.": [
    "Danska, svenska, engelska och norska — samma dag, utan sidladdning.",
    "Danish, Swedish, English and Norwegian — same day, without reloading.",
    "Dansk, svensk, engelsk og norsk — samme dag, uten ny sideinnlasting."],
  "Se hvordan": ["Se hur", "See how", "Se hvordan"],
  "Københavns havn ved solnedgang": ["Köpenhamns hamn i solnedgång", "Copenhagen harbour at sunset", "Københavns havn ved solnedgang"],
  "Annonce · Artikel-sidebar": ["Annons · Artikelns sidospalt", "Advertisement · Article sidebar", "Annonse · Artikkelens sidekolonne"],
  "Annoncér her": ["Annonsera här", "Advertise here", "Annonser her"],
  "Annoncér i dette felt": ["Annonsera i det här fältet", "Advertise in this slot", "Annonser i dette feltet"],
  "Erhvervsrejser — flyv på business class til Skandinavien på minutter.": [
    "Affärsresor — flyg business class till Skandinavien på några minuter.",
    "Business travel — fly business class to Scandinavia in minutes.",
    "Forretningsreiser — fly business class til Skandinavia på minutter."],
  "Fleksible billetter · lounges · 24/7 dansk support.": [
    "Flexibla biljetter · lounger · dansk support dygnet runt.",
    "Flexible tickets · lounges · 24/7 Danish support.",
    "Fleksible billetter · lounger · dansk kundeservice døgnet rundt."],
  "Premium ejendom i København — udsøgte lejligheder og portføljekøb.": [
    "Premiumfastigheter i Köpenhamn — utsökta lägenheter och portföljköp.",
    "Premium property in Copenhagen — select apartments and portfolio acquisitions.",
    "Premium eiendom i København — utsøkte leiligheter og porteføljekjøp."],
  "Diskretion · Selskaber og private formuer · Nørrebro til Frederiksberg.": [
    "Diskretion · Bolag och privata förmögenheter · Nørrebro till Frederiksberg.",
    "Discretion · Companies and private wealth · Nørrebro to Frederiksberg.",
    "Diskresjon · Selskaper og private formuer · Nørrebro til Frederiksberg."],
  "Formuepleje &": ["Förmögenhetsförvaltning &", "Wealth management &", "Formuesforvaltning &"],
  "privatbank": ["privatbank", "private banking", "privatbank"],
  "Tal med en personlig formuerådgiver.": ["Tala med en personlig förmögenhetsrådgivare.", "Talk to a personal wealth adviser.", "Snakk med en personlig formuesrådgiver."],
  "Formuer fra 5 mio. DKK og opefter.": ["Förmögenheter från 5 miljoner DKK och uppåt.", "Portfolios from DKK 5 million and up.", "Formuer fra 5 millioner DKK og oppover."],

  /* Sidepaneler */
  "Nordisk Wind Idx": ["Nordiskt vindindex", "Nordic Wind Idx", "Nordisk vindindeks"],
  "+3,6 % YTD": ["+3,6 % i år", "+3.6% YTD", "+3,6 % hittil i år"],
  "Illustrative, forsinkede kurser. Ikke investeringsrådgivning.": [
    "Illustrativa, fördröjda kurser. Inte investeringsrådgivning.",
    "Illustrative, delayed prices. Not investment advice.",
    "Illustrative, forsinkede kurser. Ikke investeringsrådgivning."],

  /* Fod */
  "1432 København K": ["1432 Köpenhamn K", "1432 Copenhagen K", "1432 København K"],
  "CVR:": ["Org.nr (CVR):", "Company reg. no. (CVR):", "Org.nr. (CVR):"],
  "Samfund & Retsstat": ["Samhälle & Rättsstat", "Society & Rule of Law", "Samfunn & Rettsstat"],
  "Om Nordlys & Co.": ["Om Nordlys & Co.", "About Nordlys & Co.", "Om Nordlys & Co."],
  "Om & Redaktionen": ["Om & Redaktionen", "About & Newsroom", "Om & Redaksjonen"],
  "AI-deklaration": ["AI-deklaration", "AI disclosure", "AI-erklæring"],
  "RSS-feed": ["RSS-flöde", "RSS feed", "RSS-strøm"],
  "Nordlys & Co. · CVR 39115131 · København, Danmark": ["Nordlys & Co. · CVR 39115131 · Köpenhamn, Danmark", "Nordlys & Co. · CVR 39115131 · Copenhagen, Denmark", "Nordlys & Co. · CVR 39115131 · København, Danmark"],
  "Privatliv": ["Integritet", "Privacy", "Personvern"],
  "Vilkår": ["Villkor", "Terms", "Vilkår"],
  "Standarder": ["Standarder", "Standards", "Standarder"],

  /* Cookiebjælken (samtykke.js) */
  "Cookies": ["Kakor", "Cookies", "Informasjonskapsler"],
  "Vi bruger cookies.": ["Vi använder kakor.", "We use cookies.", "Vi bruker informasjonskapsler."],
  "Kun til at huske dit valg og se, hvilke historier der bliver læst. Du kan sige nej tak uden at miste noget.": [
    "Bara för att komma ihåg ditt val och se vilka artiklar som blir lästa. Du kan tacka nej utan att gå miste om något.",
    "Only to remember your choice and to see which stories are read. You can say no thanks without missing anything.",
    "Bare for å huske valget ditt og se hvilke saker som blir lest. Du kan si nei takk uten å gå glipp av noe."],
  "Læs mere": ["Läs mer", "Read more", "Les mer"],
  "Kun nødvendige": ["Endast nödvändiga", "Necessary only", "Kun nødvendige"],
  "OK": 0,

  /* Artikelsider: del, reaktioner, oplæsning */
  "Brødkrumme": ["Brödsmulor", "Breadcrumb", "Brødsmuler"],
  "Del denne historie": ["Dela den här artikeln", "Share this story", "Del denne saken"],
  "Del på Facebook": ["Dela på Facebook", "Share on Facebook", "Del på Facebook"],
  "Del på X": ["Dela på X", "Share on X", "Del på X"],
  "Del på LinkedIn": ["Dela på LinkedIn", "Share on LinkedIn", "Del på LinkedIn"],
  "Del via e-mail": ["Dela via e-post", "Share by e-mail", "Del via e-post"],
  "Kopiér link": ["Kopiera länk", "Copy link", "Kopier lenke"],
  "Vurder historien": ["Betygsätt artikeln", "Rate this story", "Vurder saken"],
  "Billede: Max Amini / YouTube": ["Bild: Max Amini / YouTube", "Image: Max Amini / YouTube", "Bilde: Max Amini / YouTube"],
  "Økonomi & Iværksætteri": ["Ekonomi & Entreprenörskap", "Economics & Entrepreneurship", "Økonomi & Gründerliv"],
  "Redaktionel note.": ["Redaktionell not.", "Editorial note.", "Redaksjonell merknad."],
  "Engelsk analyse (English analysis). Udarbejdet af skribenten med åben, deklareret AI-assistance, menneske-verificeret og redigeret.": [
    "Engelsk analys. Utarbetad av skribenten med öppen, deklarerad AI-assistans, faktagranskad och redigerad av människa.",
    "English analysis. Prepared by the author with open, declared AI assistance, human-verified and edited.",
    "Engelsk analyse. Utarbeidet av skribenten med åpen, deklarert KI-assistanse, menneskeverifisert og redigert."
  ],
  "Sådan bruger Nordlys & Co. AI →": ["Så använder Nordlys & Co. AI →", "How Nordlys & Co. uses AI →", "Slik bruker Nordlys & Co. KI →"],
  "Reager på denne historie": ["Reagera på den här artikeln", "React to this story", "Reager på denne saken"],
  "Medvirkende og kilder": ["Medverkande och källor", "Contributors and sources", "Medvirkende og kilder"],
  "Summary in English": 0,

  "Læs også:": ["Läs också:", "Read also:", "Les også:"],
  "Redaktionelle standarder": ["Redaktionella standarder", "Editorial Standards", "Redaksjonelle standarder"],

  /* Formularer (kontakt, annoncering) */
  "Navn *": ["Namn *", "Name *", "Navn *"],
  "E-mail *": ["E-post *", "E-mail *", "E-post *"],
  "Nyhedstip": ["Nyhetstips", "News tip", "Nyhetstips"],
  "Rettelse": ["Rättelse", "Correction", "Rettelse"],
  "Samarbejde": ["Samarbete", "Partnership", "Samarbeid"],
  "Andet": ["Annat", "Other", "Annet"],
  "< 5.000 DKK": ["< 5\u00a0000 DKK", "< DKK 5,000", "< 5\u00a0000 DKK"],
  "5–15.000 DKK": ["5–15\u00a0000 DKK", "DKK 5–15,000", "5–15\u00a0000 DKK"],
  "15–50.000 DKK": ["15–50\u00a0000 DKK", "DKK 15–50,000", "15–50\u00a0000 DKK"],
  "50.000+ DKK": ["50\u00a0000+ DKK", "DKK 50,000+", "50\u00a0000+ DKK"],
  "news@nordlysco.dk": 0, "corrections@nordlysco.dk": 0, "ads@nordlysco.dk": 0, "dt@datatilsynet.dk": 0,

  /* 404 */
  "Siden blev ikke fundet — Nordlys & Co.": ["Sidan hittades inte — Nordlys & Co.", "Page not found — Nordlys & Co.", "Siden ble ikke funnet — Nordlys & Co."],
  "Vildledt af nordlyset?": ["Vilseledd av norrskenet?", "Led astray by the northern lights?", "Villedet av nordlyset?"],
  "Den side gled ned bag horisonten. Prøv": ["Den sidan gled ner bakom horisonten. Prova", "That page slipped below the horizon. Try", "Den siden gled ned bak horisonten. Prøv"],
  "forsiden": ["startsidan", "the front page", "forsiden"],
  "The Dispatch": 0,
  "eller søgefeltet ovenfor.": ["eller sökfältet ovan.", "or the search field above.", "eller søkefeltet ovenfor."]
});
