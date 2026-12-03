/*!
 * gspeech-aktiver.js — Nordlys & Co.
 * Afspiller artikler som færdigindspillet lyd (MP3) i stedet for
 * browserens talesyntese.
 *
 * Filen erstatter den gamle løsning, der hentede GSpeech'cloud-widget
 * (widget.gspeech.io) og ofte hang i "Indlæser afspiller …". Lydfilen
 * findes pr. artikel-slug:
 *   /articles/<slug>.html  ->  /assets/audio/<slug>.mp3
 * MP3'erne genereres offline på redaktionens egen maskine med
 * tools/tts/render_audio.py og uploades med deploy-workflowet.
 * Hvis filen ikke findes for en artikel (endnu ikke indspillet), skjules
 * spilleren automatisk — så vises der intet på siden.
 *
 * Filnavnet er beholdt bevidst: ALLE artikel-HTML-filer på serveren
 * indlæser denne fil, så en erstatning af indholdet retter oplæsningen
 * site-wide uden at ét enkelt artikel-html skal redigeres.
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
    ".lyd-afspiller .lyd-time{flex:0 0 auto;font-size:.72rem;color:#5a6577;font-variant-numeric:tabular-nums}";

  function fmt(s) {
    if (!isFinite(s) || s < 0) return "–:––";
    s = Math.round(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function init() {
    if (document.querySelector(".lyd-afspiller")) return;
    var article = document.querySelector("article");
    if (!article) return;
    var m = location.pathname.match(/\/articles\/([^\/]+)\.html/);
    if (!m) return;
    var slug = m[1];

    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var wrap = document.createElement("div");
    wrap.className = "lyd-afspiller";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Lyt til artikel");
    wrap.innerHTML =
      '<button class="lyd-btn" type="button" aria-label="Afspil artikel som lyd">&#9654;</button>' +
      '<span class="lyd-meta">' +
      '<span class="lyd-label">Lyt til artikel</span>' +
      '<span class="lyd-bar" tabindex="0" role="slider" aria-label="Lytteposition" ' +
      'aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="lyd-fill"></span></span>' +
      "</span>" +
      '<span class="lyd-time">–:––</span>';

    var head = article.querySelector(".article-head");
    if (head && head.parentNode) head.parentNode.insertBefore(wrap, head.nextSibling);
    else article.insertBefore(wrap, article.firstChild);

    var btn = wrap.querySelector(".lyd-btn");
    var fill = wrap.querySelector(".lyd-fill");
    var bar = wrap.querySelector(".lyd-bar");
    var timeEl = wrap.querySelector(".lyd-time");

    var audio = new Audio();
    audio.preload = "metadata";
    audio.src = "../assets/audio/" + encodeURIComponent(slug) + ".mp3";

    function update() {
      var d = audio.duration, c = audio.currentTime;
      timeEl.textContent = fmt(c) + " / " + fmt(d);
      var pct = isFinite(d) && d > 0 ? (c / d) * 100 : 0;
      fill.style.width = pct + "%";
      bar.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    function setPlaying(p) {
      btn.innerHTML = p ? "&#10074;&#10074;" : "&#9654;";
      btn.setAttribute("aria-label", p ? "Pause" : "Afspil artikel som lyd");
    }

    btn.addEventListener("click", function () {
      if (audio.paused) {
        var pr = audio.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else {
        audio.pause();
      }
    });
    audio.addEventListener("play", function () { setPlaying(true); });
    audio.addEventListener("pause", function () { setPlaying(false); });
    audio.addEventListener("ended", function () { setPlaying(false); audio.currentTime = 0; update(); });
    audio.addEventListener("loadedmetadata", update);
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("error", function () {
      /* Ingen lydfil til denne artikel endnu — skjul spilleren. */
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    });

    function seek(clientX) {
      if (!isFinite(audio.duration) || audio.duration <= 0) return;
      var r = bar.getBoundingClientRect();
      var frac = Math.min(Math.max((clientX - r.left) / r.width, 0), 1);
      audio.currentTime = frac * audio.duration;
      update();
    }
    bar.addEventListener("click", function (e) { seek(e.clientX); });
    bar.addEventListener("keydown", function (e) {
      if (!isFinite(audio.duration)) return;
      if (e.key === "ArrowRight") { audio.currentTime = Math.min(audio.currentTime + 15, audio.duration); update(); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { audio.currentTime = Math.max(audio.currentTime - 15, 0); update(); e.preventDefault(); }
      else if (e.key === " " || e.key === "Enter") { btn.click(); e.preventDefault(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();