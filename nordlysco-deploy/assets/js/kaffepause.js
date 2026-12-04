/*!
 * kaffepause.js — Nordlys & Co.
 * "Kaffepause"-modulet: et stille, implicit udpluk af sager fra ANDRE
 * udgiveres dækning, indarbejdet i slutningen af hvert artikelopslag
 * (før kilder-blokken), så læseren møder det som en rolig redaktionel
 * henvisning og ikke som reklame.
 *
 * Regler for indhold (jf. logbogen og redaktionens kildekriterium):
 *  - Hver sag har et dato, en navngiven kilde og et link til kilens egen side.
 *  - Forfatter nævnes KUN når vedkommende er verificeret på kilens side
 *    ("eventuelt forfatter" — ellers står kun kildens navn).
 *  - Billedet pr. sag er en symbolsk AI-illustration med synlig kredit
 *    "Illustration (AI)" — jf. sidens eksisterende konvention for
 *    AI-billeder. Ingen hotlinking af andres fotos (ophavsret + skrøbelighed).
 *  - Udvalget opdateres af redaktionen ved deploy; "Opdateret"-linjen
 *    følger med.
 *
 * Indlæses af gspeech-aktiver.js på alle artikelssider (samme trick som
 * lyd-afspilleren: én fælles fil = site-wide uden at redigere artikel-HTML).
 */
(function () {
  "use strict";

  var OPPDATERET = "4. dec. 2026";

  var ITEMS = [
    {
      img: "bbc-uvildighed.jpg",
      alt: "Illustration: en retfærdighedsskala svæver over et udsendetårn",
      lead: "BBC sætter dækningen af Israel-Palæstina under uvildig vurdering.",
      text: "Styrelsen i den britiske kringkaster BBC har bekræftet en uafhængig thematic review af dækningen af konflikten i Israel, Gaza, Vestbredden og det sydlige Libanon — to år fra lige før 7. oktober 2023 til oktober 2025 — med den tidligere højtstående embedsmand Sir Jonathan Stephens som formand. Rapporten ventes fuldført over ét år.",
      date: "2. dec.",
      source: "BBC News",
      author: "Suzanne Leigh",
      url: "https://www.bbc.com/news/articles/cj20qg3n0y72o"
    },
    {
      img: "caracol-cali.jpg",
      alt: "Illustration: en mikrofon og hovedtelefoner ved et vindue med en knust rude",
      lead: "To bomber mod Cali-presse på en måned.",
      text: "En håndkastet granat ramte natten til 2. december bygningen hvor Caracol Radio holder til i Cali — tre uger efter et lignende angreb mod radionetværket RCN. Ingen personskade, og stationen sendte videre. Reporters Without Borders opfordrer colombianske myndigheder til at styrke beskyttelsen af journalister og nyhedsredaktioner.",
      date: "2. dec.",
      source: "RSF",
      author: null,
      url: "https://rsf.org/en/colombia-second-attack-cali-press-one-month-explosion-caracol-radio-raises-alarm-over-escalating"
    },
    {
      img: "newsweek-indtjening.jpg",
      alt: "Illustration: en stak blade ved en graf, hvor indtjeningen stiger mens trafikken falder",
      lead: "Newsweek mister læsere — og tjener alligevel rekord.",
      text: "Ifølge Press Gazette' månedsrankingen faldt Newsweeks amerikanske sidevisninger hurtigere end noget andet navn i top-50-listen sidste måned — og alligevel er omsætningen på vej mod 100 mio. dollars for første gang siden 2012, drevet af events, video og licenser. «We don't say you should trust us. We want to be trustworthy», siger chief content officer Dayan Candappa.",
      date: "2. dec.",
      source: "Press Gazette",
      author: null,
      url: "https://pressgazette.co.uk/north-america/how-newsweek-is-growing-revenue-while-losing-traffic/"
    },
    {
      img: "maskani-sabzevar.jpg",
      alt: "Illustration: en åben avis med en pen, set gennem skyggen af lodrette stænger",
      lead: "Iran: redaktør af Sabzevar Today arresteret.",
      text: "Amir Maskani, journalist og redaktør af tidsskriftet Sabzevar Today, blev den 1. december arresteret efter indkaldelse til anklagemyndigheden i Sabzevar og sigtet for «propaganda mod regimet»; bøde på tre billioner tomans er sat for midlertidig løsladelse. Menneskerettighedsgruppen HRANA oplyser, at Maskani tidligere har afsonet fængsel for sin journalistik.",
      date: "1.–2. dec.",
      source: "HRANA",
      author: null,
      url: "https://www.en-hrana.org/journalist-amir-maskani-arrested-in-sabzevar/"
    }
  ];

  var CSS =
    ".kaffepause{margin:2.2rem 0 0;padding:1.1rem 1.2rem 1.2rem;border-top:1px dashed rgba(23,35,55,.25);" +
    "background:rgba(23,35,55,.02);font-family:inherit}" +
    ".kaffepause .kb-head{font-size:.8rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;" +
    "color:#5a6577;margin:0 0 .9rem}" +
    ".kaffepause .kb-head .kb-sub{display:block;margin-top:.25rem;font-size:.7rem;font-weight:600;" +
    "letter-spacing:.02em;text-transform:none;color:#8a93a3}" +
    ".kaffepause ol.kb-list{margin:0;padding:0;list-style:none}" +
    ".kaffepause li.kb-item{display:flex;gap:.8rem;margin:0 0 1.05rem}" +
    ".kaffepause li.kb-item:last-child{margin-bottom:0}" +
    ".kaffepause .kb-thumb{flex:0 0 auto;width:104px}" +
    ".kaffepause .kb-thumb img{display:block;width:104px;height:59px;object-fit:cover;border-radius:.3rem;" +
    "border:1px solid rgba(23,35,55,.15)}" +
    ".kaffepause .kb-cred{display:block;margin-top:.22rem;font-size:.6rem;color:#8a93a3}" +
    ".kaffepause .kb-text{flex:1 1 auto;min-width:0;font-size:.86rem;line-height:1.5;color:#3c4657}" +
    ".kaffepause .kb-text b{color:#172337}" +
    ".kaffepause .kb-src{display:block;margin-top:.28rem;font-size:.72rem;color:#5a6577}" +
    ".kaffepause .kb-src a{color:#126c5d}" +
    "@media (max-width:560px){.kaffepause .kb-thumb,.kaffepause .kb-thumb img{width:76px}" +
    ".kaffepause .kb-thumb img{height:43px}.kaffepause .kb-text{font-size:.82rem}}";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Oversættelse via sidens eksisterende fraser-ordbog (nordlysT), med
     dansk fallback: når en ny sprogudgave (fx græsk) lanceres, tilføjes
     nøglerne 'kaffepause-head'/'kaffepause-sub' i ordbogen, og overskriften
     skifter af sig selv — uden kodeændring her. */
  function T(key, fallback) {
    return (window.nordlysT && window.nordlysT(key)) || fallback;
  }

  var HEAD_DA = "☕ Kaffepause";
  var SUB_DA = "Fire sager fra andre udgiveres dækning — læst og udvalgt af redaktionen";

  function buildItem(it) {
    var src = '<span class="kb-src">| <a href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' + esc(it.source) + "</a>";
    if (it.author) src += " · Af " + esc(it.author);
    src += " · " + esc(it.date) + "</span>";
    return (
      '<li class="kb-item">' +
      '<span class="kb-thumb">' +
      '<img src="../assets/img/kaffepause/' + esc(it.img) + '" alt="' + esc(it.alt) + '" loading="lazy">' +
      '<span class="kb-cred">Illustration (AI)</span>' +
      "</span>" +
      '<span class="kb-text"><b>' + esc(it.lead) + "</b> " + esc(it.text) + src + "</span>" +
      "</li>"
    );
  }

  function init() {
    if (document.querySelector(".kaffepause")) return;
    var article = document.querySelector("article");
    if (!article) return;
    var body = article.querySelector(".article-body") || article;

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var aside = document.createElement("aside");
    aside.className = "kaffepause";
    aside.setAttribute("aria-label", T("kaffepause-head", HEAD_DA) + " — " + T("kaffepause-sub", SUB_DA));
    var html =
      '<p class="kb-head">' + esc(T("kaffepause-head", HEAD_DA)) +
      '<span class="kb-sub">' + esc(T("kaffepause-sub", SUB_DA)) + " · opdateret " + esc(OPPDATERET) + "</span></p>" +
      '<ol class="kb-list">';
    for (var i = 0; i < ITEMS.length; i++) html += buildItem(ITEMS[i]);
    html += "</ol>";
    aside.innerHTML = html;

    /* Stille placering: før kilder-blokken, hvis den findes — ellers i enden. */
    var anchor = body.querySelector(".kilder, .deep-references, [class*='kilder'], [class*='deep-ref']");
    if (anchor && anchor.parentNode === body) body.insertBefore(aside, anchor);
    else body.appendChild(aside);

    /* Sprogskift: overskrift og undertekst tegnes på ny, så en ny sprogudgave
     * får modulets navn på sit eget sprog uden kodeændring. */
    document.addEventListener("nordlys:lang", function () {
      var h = aside.querySelector(".kb-head");
      var s = aside.querySelector(".kb-sub");
      if (h && h.firstChild) h.firstChild.nodeValue = T("kaffepause-head", HEAD_DA);
      if (s) s.textContent = T("kaffepause-sub", SUB_DA) + " · opdateret " + OPPDATERET;
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();