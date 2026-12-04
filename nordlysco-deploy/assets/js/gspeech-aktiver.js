/*!
 * gspeech-aktiver.js — Nordlys & Co.
 * "Lyt til"-bjælken på alle artikelssider. Erstatter den gamle browser-talesyntese
 * (GSpeech-widgetten, der hang i "Indlæser afspiller …") med afspiller for
 * færdigindspillet lyd (MP3) pr. artikel-slug:
 *   /articles/<slug>.html  ->  /assets/audio/<slug>.mp3
 *
 * Adfærd:
 *  - BJÆLKEN ER ALID VISUEL (også før lydfilen findes). Når MP3 mangler, vises en
 *    ærlig statuslinje ("Lydfilen ... er under produktion") i stedet for en død knap,
 *    og et tryk på knappen giver synlig feedback på statuslinjen.
 *  - Når MP3 findes: fuld afspiller (afspil/pause, søgebjælke, tid, tangenter).
 *  - Knappens navn følger artiklens format via <meta property="article:section">:
 *      "Lyt til artikel"  — nyhedsjournalistik: nyhed, reportage, undersøgende,
 *                           kulegravning, briefing, dokumentation, forklaring,
 *                           explainer, nyhedsanalyse, baggrund, videnskab m.m.
 *      "Lyt til tekst"    — egenstemt prosa: kronik, debatinlæg, debat, leder,
 *                           essay, analyse, interviewserie, portræt, kommentar
 *      "Lyt til skrift"   — fortællende/billedbærende: fortælling, billedserie,
 *                           fotoessay, solstrålehistorie, mysterium, Historie & Mysterier
 *    Kortlægningen ligger i LABEL_RULES nedenfor — ombytning af ord eller bucket
 *    er en ændring på én linje.
 *  - MP3generering: tools/tts/render_audio.py på redaktionens egen maskine;
 *    filerne uploades med deploy-workflowet og tages i brug automatisk her.
 *
 * Filnavnet er beholdt bevidst: ALLE artikel-HTML-filer på serveren indlæser
 * denne fil, så en erstatning af indholdet retter oplæsningen site-wide uden
 * at ét enkelt artikel-html skal redigeres.
 */
(function () {
  "use strict";

  var CSS =
    ".lyd-afspiller{display:flex;align-items:center;gap:.75rem;margin:1.1rem 0;padding:.7rem .9rem;" +
    "border:1px solid rgba(23,35,55,.16);border-left:.28rem solid #c8a11a;border-radius:.55rem;" +
    "background:rgba(23,35,55,.035)}" +
    ".lyd-afspiller .lyd-btn{flex:0 0 auto;width:2.5rem;height:2.5rem;border-radius:50%;border:0;cursor:pointer;" +
    "background:#172337;color:#fff;font-size:.95rem;line-height:1;display:flex;align-items:center;justify-content:center}" +
    ".lyd-afspiller .lyd-btn:hover{background:#24364f}" +
    ".lyd-afspiller .lyd-meta{flex:1 1 auto;min-width:0}" +
    ".lyd-afspiller .lyd-label{display:block;font-size:.75rem;font-weight:800;letter-spacing:.03em;" +
    "text-transform:uppercase;color:#172337}" +
    ".lyd-afspiller .lyd-bar{display:block;margin-top:.4rem;height:.4rem;border-radius:.25rem;" +
    "background:rgba(23,35,55,.15);cursor:pointer;position:relative;touch-action:none}" +
    ".lyd-afspiller .lyd-fill{display:block;height:100%;width:0;border-radius:.25rem;background:#c8a11a}" +
    ".lyd-afspiller .lyd-time{flex:0 0 auto;font-size:.72rem;color:#5a6577;font-variant-numeric:tabular-nums}" +
    ".lyd-afspiller .lyd-status{display:block;margin-top:.35rem;font-size:.75rem;font-weight:600;color:#7a5c00}" +
    ".lyd-afspiller .lyd-status.pulse{animation:lyd-pulse .9s ease-out 2}" +
    "@keyframes lyd-pulse{0%{background:rgba(200,161,26,.35)}100%{background:transparent}}" +
    ".lyd-afspiller[hidden]{display:none}";

  /* Format -> etiket. Første regel der matcher, vinder; ellers "artikel".
   * Kilden er <meta property="article:section"> (fx "Interviewserie · Samfund"),
   * suppleret af JSON-LD articleSection og sidens article-head. */
  var LABEL_RULES = [
    [/nyhedsanalyse/i, "artikel"],
    [/kronik|debatinl|debat|leder|essay|analyse|interviewserie|portræt|kommentar/i, "tekst"],
    [/fortælling|billedserie|fotoessay|solstråle|mysterium|historie & mysterier/i, "skrift"]
  ];
  var LABELS = { artikel: "Lyt til artikel", tekst: "Lyt til tekst", skrift: "Lyt til skrift" };
  var LABEL_KEYS = { artikel: "listen-artikel", tekst: "listen-tekst", skrift: "listen-skrift" };
  function labelText(format) { return T(LABEL_KEYS[format], LABELS[format]); }

  function fmt(s) {
    if (!isFinite(s) || s < 0) return "–:––";
    s = Math.round(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function kildeTekst() {
    var m = document.querySelector('meta[property="article:section"]');
    if (m && m.content) return m.content;
    var scripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < scripts.length; i++) {
      var hit = scripts[i].textContent.match(/"articleSection"\s*:\s*"([^"]+)"/);
      if (hit) return hit[1];
    }
    var head = document.querySelector(".article-head");
    return head ? head.textContent : "";
  }

  function vaergtFormat() {
    var src = kildeTekst();
    for (var i = 0; i < LABEL_RULES.length; i++) {
      if (LABEL_RULES[i][0].test(src)) return LABEL_RULES[i][1];
    }
    return "artikel";
  }

  function T(key, fallback) {
    return (window.nordlysT && window.nordlysT(key)) || fallback;
  }

  function init() {
    if (document.querySelector(".lyd-afspiller")) return;
    var article = document.querySelector("article");
    if (!article) return;
    var m = location.pathname.match(/\/articles\/([^\/]+)\.html/);
    if (!m) return;
    var slug = m[1];
    var format = vaergtFormat();

    /* Kaffepause-modulet bor i kaffepause.js og indlæses herfra, så alle
     * artikelssider får det uden at noget artikel-html skal redigeres. */
    var kb = document.createElement("script");
    kb.src = "../assets/js/kaffepause.js?v=20261204a";
    kb.async = true;
    document.head.appendChild(kb);

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var wrap = document.createElement("div");
    wrap.className = "lyd-afspiller";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", labelText(format));
    wrap.innerHTML =
      '<button class="lyd-btn" type="button">&#9654;</button>' +
      '<span class="lyd-meta">' +
      '<span class="lyd-label"></span>' +
      '<span class="lyd-bar" tabindex="0" role="slider" ' +
      'aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="lyd-fill"></span></span>' +
      '<span class="lyd-status"></span>' +
      "</span>" +
      '<span class="lyd-time"></span>';

    var head = article.querySelector(".article-head");
    if (head && head.parentNode) head.parentNode.insertBefore(wrap, head.nextSibling);
    else article.insertBefore(wrap, article.firstChild);

    var btn = wrap.querySelector(".lyd-btn");
    var labelEl = wrap.querySelector(".lyd-label");
    var fill = wrap.querySelector(".lyd-fill");
    var bar = wrap.querySelector(".lyd-bar");
    var statusEl = wrap.querySelector(".lyd-status");
    var timeEl = wrap.querySelector(".lyd-time");

    var audio = new Audio();
    audio.preload = "metadata";
    audio.src = "../assets/audio/" + encodeURIComponent(slug) + ".mp3";

    var klar = null; /* null = ved ikke endnu; true = fil fundet; false = mangler */

    function tegnTekster() {
      labelEl.textContent = labelText(format);
      wrap.setAttribute("aria-label", labelText(format));
      btn.setAttribute("aria-label", T(audio.paused ? "listen-afspil" : "listen-pause", audio.paused ? "Afspil artikel som lyd" : "Pause"));
      bar.setAttribute("aria-label", T("listen-position", "Lytteposition"));
      if (klar === false) {
        statusEl.textContent = T("listen-ingen-lyd", "Lydfilen til denne artikel er under produktion — den kommer snart.");
      } else if (klar === null) {
        statusEl.textContent = T("listen-indlaeser", "Indlæser lydfil …");
      }
    }

    function visTilstand() {
      if (klar === true) {
        bar.hidden = false;
        statusEl.hidden = true;
        timeEl.hidden = false;
      } else if (klar === false) {
        bar.hidden = true;
        statusEl.hidden = false;
        timeEl.hidden = true;
      } else {
        bar.hidden = true;
        statusEl.hidden = false;
        timeEl.hidden = true;
      }
      tegnTekster();
    }

    function update() {
      var d = audio.duration, c = audio.currentTime;
      timeEl.textContent = fmt(c) + " / " + fmt(d);
      var pct = isFinite(d) && d > 0 ? (c / d) * 100 : 0;
      fill.style.width = pct + "%";
      bar.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    function setPlaying(p) {
      btn.innerHTML = p ? "&#10074;&#10074;" : "&#9654;";
      btn.setAttribute("aria-label", T(p ? "listen-pause" : "listen-afspil", p ? "Pause" : "Afspil artikel som lyd"));
    }

    btn.addEventListener("click", function () {
      if (klar === true) {
        if (audio.paused) {
          var pr = audio.play();
          if (pr && pr.catch) pr.catch(function () {});
        } else {
          audio.pause();
        }
      } else {
        /* Ingen lydfil endnu — synlig feedback på statuslinjen i stedet for en død knap. */
        statusEl.classList.remove("pulse");
        void statusEl.offsetWidth;
        statusEl.classList.add("pulse");
      }
    });
    audio.addEventListener("play", function () { setPlaying(true); });
    audio.addEventListener("pause", function () { setPlaying(false); });
    audio.addEventListener("ended", function () { setPlaying(false); audio.currentTime = 0; update(); });
    audio.addEventListener("loadedmetadata", function () { klar = true; visTilstand(); update(); });
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("error", function () { klar = false; visTilstand(); });

    function seek(clientX) {
      if (klar !== true || !isFinite(audio.duration) || audio.duration <= 0) return;
      var r = bar.getBoundingClientRect();
      var frac = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
      audio.currentTime = frac * audio.duration;
      update();
    }
    bar.addEventListener("click", function (e) { seek(e.clientX); });
    bar.addEventListener("keydown", function (e) {
      if (klar !== true || !isFinite(audio.duration)) return;
      if (e.key === "ArrowRight") { audio.currentTime = Math.min(audio.currentTime + 15, audio.duration); update(); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { audio.currentTime = Math.max(audio.currentTime - 15, 0); update(); e.preventDefault(); }
      else if (e.key === " " || e.key === "Enter") { btn.click(); e.preventDefault(); }
    });

    document.addEventListener("nordlys:lang", function () {
      var f = vaergtFormat();
      if (f !== format) { format = f; }
      wrap.setAttribute("aria-label", LABELS[format]);
      visTilstand();
    });

    visTilstand();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();