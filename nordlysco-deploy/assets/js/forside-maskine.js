/* Nordlys & Co. — Separat forside-minimaskine (assets/js/forside-maskine.js)
   ---------------------------------------------------------------------------
   Kører KUN på forsiden og driver tre ting helt uafhængigt af de statiske sider:
     1) Forsidens 3 annoncepladser (top, midt, side) styret fra forside-annoncer.js
        + Google AdSense.
     2) KARRUSEL PÅ TVÆRS (vandret billedkarrusel med pile/swipe + gul top-ticker),
        som automatisk viser de nyeste artikler vandret hen over skærmen.
     3) KARRUSEL / STRØM NEDADGÅENDE (hovedhistorie + nedadgående artikelstrøm),
        som automatisk opdateres, så snart en simpel artikel-HTML uploades til
        /articles/ (hentes live fra api/forside-maskine.php + meta-artikler.js).
   --------------------------------------------------------------------------- */
(function () {
  "use strict";

  var topEl = document.querySelector(".top-story");
  var stripEl = document.querySelector(".story-strip");
  if (!topEl || !stripEl) return; /* Kører kun på selve forsiden */

  /* ---------- Stil til den vandrette karrusel på tværs ---------- */
  var st = document.createElement("style");
  st.textContent =
    ".nl-tvaers-wrap{width:min(var(--max,1180px),calc(100% - 2rem));max-width:1180px;min-width:0;box-sizing:border-box;overflow:hidden;margin:.85rem auto .2rem;padding:0}" +
    ".nl-tvaers-head{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-bottom:.48rem}" +
    ".nl-tvaers-title{font:800 .72rem/1 var(--sans,system-ui,sans-serif);letter-spacing:.11em;text-transform:uppercase;color:#84161c;display:flex;align-items:center;gap:.45rem}" +
    ".nl-tvaers-title::before{content:'';width:8px;height:8px;border-radius:50%;background:#c8102e;display:inline-block;flex:0 0 8px}" +
    ".nl-tvaers-nav{display:flex;gap:.35rem;flex:0 0 auto}" +
    ".nl-tvaers-btn{width:30px;height:30px;border-radius:999px;border:1px solid #d5d0c5;background:#fff;color:#151b22;font-weight:800;font-size:.95rem;cursor:pointer;display:grid;place-items:center}" +
    ".nl-tvaers-btn:hover{border-color:#173b63;background:#173b63;color:#fff}" +
    ".nl-tvaers-spor{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(248px,285px);gap:.75rem;max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding-bottom:.35rem;scrollbar-width:thin}" +
    ".nl-tvaers-spor::-webkit-scrollbar{height:5px}" +
    ".nl-tvaers-spor::-webkit-scrollbar-thumb{background:#c9c3b8;border-radius:99px}" +
    ".nl-tvaers-kort{scroll-snap-align:start;display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid #e2ded4;border-radius:8px;overflow:hidden;text-decoration:none!important;color:#111317!important;transition:transform .15s,border-color .15s}" +
    ".nl-tvaers-kort:hover{transform:translateY(-2px);border-color:#173b63}" +
    ".nl-tvaers-img{height:132px;background:#173b63;overflow:hidden;position:relative}" +
    ".nl-tvaers-img img{width:100%;height:100%;object-fit:cover;display:block}" +
    ".nl-tvaers-nr{position:absolute;top:.45rem;left:.45rem;background:rgba(17,19,23,.84);color:#fff;font:800 .66rem/1 var(--sans,sans-serif);padding:.26rem .45rem;border-radius:4px}" +
    ".nl-tvaers-body{padding:.68rem .78rem .78rem;display:flex;flex-direction:column;gap:.28rem;flex:1;min-width:0}" +
    ".nl-tvaers-kat{font:800 .64rem/1.2 var(--sans,sans-serif);letter-spacing:.07em;text-transform:uppercase;color:#84161c}" +
    ".nl-tvaers-body h3{font:700 .92rem/1.28 Georgia,serif;color:#111317;margin:0;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
    ".nl-tvaers-meta{margin-top:auto;padding-top:.3rem;font:600 .68rem/1.2 var(--sans,sans-serif);color:#667080}" +
    "@media(max-width:640px){.nl-tvaers-wrap{width:calc(100% - 1.3rem);margin:.65rem auto .15rem}.nl-tvaers-nav{display:none}.nl-tvaers-spor{grid-auto-columns:minmax(212px,74vw);gap:.58rem}.nl-tvaers-img{height:112px}.nl-tvaers-body{padding:.58rem .68rem .66rem}.nl-tvaers-body h3{font-size:.86rem;line-height:1.24}}";
  document.head.appendChild(st);

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normUrl(u) {
    return String(u || "").replace(/^https?:\/\/[^/]+\//i, "").replace(/^\/+/, "").split(/[?#]/)[0];
  }

  function imgSrc(a) {
    var b = String((a && a.billede) || "").replace(/^\/+/, "");
    if (!b) return "assets/img/nordlys-share-2026.jpg";
    return b.indexOf("assets/img/") === 0 ? b : "assets/img/" + b;
  }

  function datoKort(iso) {
    var m = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
    var d = new Date(String(iso || "") + "T12:00:00");
    return isNaN(d) ? "" : d.getDate() + ". " + m[d.getMonth()] + " " + d.getFullYear();
  }

  function datoLang(iso) {
    var m = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];
    var d = new Date(String(iso || "") + "T12:00:00");
    return isNaN(d) ? "" : d.getDate() + ". " + m[d.getMonth()] + " " + d.getFullYear();
  }

  /* ---------- 1. Forsidens separate annonce-maskine ---------- */
  function opdaterForsideAnnoncer() {
    var cfg = window.NORDLYS_FORSIDE_ANNONCER;
    if (!cfg) return;
    var client = (window.NORDLYS_VAEKST && window.NORDLYS_VAEKST.adsense && window.NORDLYS_VAEKST.adsense.client) || "ca-pub-6886037267057484";

    var pladser = [
      { noegle: "top", el: document.querySelector("[data-forside-ad='top'], .ad-slot.ad-leaderboard") },
      { noegle: "midt", el: document.querySelector("[data-forside-ad='midt'], #latest .ad-slot.ad-inline, #latest [data-ad-kind='leaderboard']") },
      { noegle: "side", el: document.querySelector("aside.rail .ad-slot.ad-rail") }
    ];

    pladser.forEach(function (p) {
      var data = cfg[p.noegle];
      if (!p.el || !data) return;
      p.el.setAttribute("data-no-i18n", "1");

      function tegnEgen() {
        p.el.classList.add("ad-house");
        if (p.noegle === "top") {
          p.el.innerHTML =
            (data.billede ? '<div class="ad-foto" style="background-image:url(\'' + esc(data.billede) + '\')" role="img" aria-label="' + esc(data.overskrift) + '"></div>' : "") +
            '<span class="ad-tag">' + esc(data.maerkat || "Annonce") + "</span>" +
            '<div class="hus-indhold">' +
              '<div class="hus-navn">Nordlys <em>&amp; Co.</em></div>' +
              '<div class="ad-print">' + esc(data.overskrift) + "</div>" +
              '<div class="ad-sub">' + esc(data.tekst) + "</div>" +
            "</div>" +
            '<a class="ad-cta" href="' + esc(data.link || "advertise.html") + '">' + esc(data.knapTekst || "Læs mere →") + "</a>";
        } else if (p.noegle === "side") {
          p.el.innerHTML =
            (data.billede ? '<div class="ad-foto" style="background-image:url(\'' + esc(data.billede) + '\')" role="img" aria-label="' + esc(data.overskrift) + '"></div>' : "") +
            '<span class="ad-tag">' + esc(data.maerkat || "Annonce") + "</span>" +
            '<div class="hus-navn">Nordlys <em>&amp; Co.</em></div>' +
            '<div class="ad-print">' + esc(data.overskrift) + "</div>" +
            '<div class="ad-sub">' + esc(data.tekst) + "</div>" +
            '<a class="ad-cta" href="' + esc(data.link || "advertise.html") + '">' + esc(data.knapTekst || "Læs mere →") + "</a>";
        } else {
          p.el.innerHTML =
            '<span class="ad-tag">' + esc(data.maerkat || "Annonce") + "</span>" +
            '<div><div class="ad-print">' + esc(data.overskrift) + "</div>" +
            '<div class="ad-sub">' + esc(data.tekst) + "</div></div>" +
            '<a class="ad-cta" href="' + esc(data.link || "advertise.html") + '">' + esc(data.knapTekst || "Læs mere →") + "</a>";
        }
      }

      if (data.tilstand === "adsense" && data.slotId && /^\d+$/.test(String(data.slotId).trim())) {
        p.el.classList.remove("ad-house");
        p.el.innerHTML =
          '<span class="ad-tag">Annonce</span>' +
          '<ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="' + esc(client) + '" data-ad-slot="' + esc(String(data.slotId).trim()) + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (_) {
          tegnEgen();
        }
      } else {
        tegnEgen();
      }
    });
  }

  var TVAERS_TEKST = {
    da: { titel: "Seneste udgivelser — bladr på tværs", aria: "Seneste artikler på tværs", v: "Rul mod venstre", h: "Rul mod højre" },
    sv: { titel: "Senaste publiceringar — bläddra i sidled", aria: "Senaste artiklar i sidled", v: "Rulla åt vänster", h: "Rulla åt höger" },
    en: { titel: "Latest dispatches — swipe across", aria: "Latest articles across", v: "Scroll left", h: "Scroll right" },
    no: { titel: "Siste utgivelser — bla på tvers", aria: "Siste artikler på tvers", v: "Rull mot venstre", h: "Rull mot høyre" }
  };
  function aktivtSprog() {
    var l = String(window.nordlysLang || document.documentElement.lang || "da").slice(0, 2).toLowerCase();
    return TVAERS_TEKST[l] ? l : "da";
  }
  function slugFraUrl(u) {
    return normUrl(u).replace(/^articles\//, "").replace(/\.html.*$/, "");
  }
  function oversatFelt(a, felt, lang) {
    if (lang === "da") return felt === "t" ? a.titel : (felt === "d" ? a.manchet : a.kategori);
    var sl = slugFraUrl(a.url);
    var pakke = window.NORDLYS_INDHOLD && window.NORDLYS_INDHOLD[lang] && window.NORDLYS_INDHOLD[lang][sl];
    if (pakke && pakke[felt]) return pakke[felt];
    if (felt === "t" && typeof window.nordlysArtTitel === "function") {
      var ot = window.nordlysArtTitel(sl);
      if (ot) return ot;
    }
    if (felt === "k" && a.kategori && window.NORDLYS_KAT) {
      var idx = lang === "sv" ? 0 : (lang === "en" ? 1 : 2);
      var dele = String(a.kategori).split(/\s*·\s*/);
      var ovDele = dele.map(function (d) {
        return (window.NORDLYS_KAT[d] && window.NORDLYS_KAT[d][idx]) || d;
      });
      return ovDele.join(" · ");
    }
    return felt === "t" ? a.titel : (felt === "d" ? a.manchet : a.kategori);
  }

  /* ---------- 2. Byg vandret karrusel PÅ TVÆRS + nedadgående karrusel ---------- */
  function sikrTvaersContainer() {
    var eks = document.getElementById("nl-karrusel-tvaers");
    var tx = TVAERS_TEKST[aktivtSprog()];
    if (eks) {
      eks.setAttribute("aria-label", tx.aria);
      var tEl = eks.querySelector(".nl-tvaers-title");
      if (tEl) tEl.textContent = tx.titel;
      return eks;
    }
    var wrap = document.createElement("section");
    wrap.id = "nl-karrusel-tvaers";
    wrap.className = "nl-tvaers-wrap";
    wrap.setAttribute("data-no-i18n", "1");
    wrap.setAttribute("aria-label", tx.aria);
    wrap.innerHTML =
      '<div class="nl-tvaers-head">' +
        '<div class="nl-tvaers-title">' + esc(tx.titel) + "</div>" +
        '<div class="nl-tvaers-nav">' +
          '<button type="button" class="nl-tvaers-btn" data-dir="-1" aria-label="' + esc(tx.v) + '">‹</button>' +
          '<button type="button" class="nl-tvaers-btn" data-dir="1" aria-label="' + esc(tx.h) + '">›</button>' +
        "</div>" +
      "</div>" +
      '<div class="nl-tvaers-spor" id="nl-tvaers-spor"></div>';

    var grid = document.getElementById("latest");
    if (grid && grid.parentNode) {
      grid.parentNode.insertBefore(wrap, grid);
    }

    var spor = wrap.querySelector("#nl-tvaers-spor");
    function rulSpor(delta, nulstil) {
      if (!spor) return;
      if (nulstil) {
        if (typeof spor.scrollTo === "function") spor.scrollTo({ left: 0, behavior: "smooth" });
        else spor.scrollLeft = 0;
      } else {
        if (typeof spor.scrollBy === "function") spor.scrollBy({ left: delta, behavior: "smooth" });
        else spor.scrollLeft += delta;
      }
    }
    wrap.querySelectorAll(".nl-tvaers-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = Number(btn.getAttribute("data-dir")) || 1;
        rulSpor(d * 580, false);
      });
    });

    /* Automatisk blid fremrulning på tværs hvert 8. sekund, når musen ikke hviler over */
    setInterval(function () {
      if (!spor || (wrap.matches && wrap.matches(":hover")) || document.hidden) return;
      if (spor.scrollLeft + spor.clientWidth >= spor.scrollWidth - 20) {
        rulSpor(0, true);
      } else {
        rulSpor(295, false);
      }
    }, 8000);

    return wrap;
  }

  function fletOgSorter(serverListe, metaListe) {
    var map = Object.create(null);
    var samlet = [];

    /* meta-artikler.js har kuraterede manchetter og billeder — lægges ind først */
    (metaListe || []).forEach(function (a, idx) {
      var u = normUrl(a.url);
      if (!u || !a.titel) return;
      var kopi = Object.assign({ _idx: idx }, a, { url: u });
      map[u] = kopi;
      samlet.push(kopi);
    });

    /* Nye simple HTML-artikler fra /articles/ tilføjes automatisk, selv hvis de endnu ikke står i meta-artikler.js! */
    (serverListe || []).forEach(function (s, idx) {
      var u = normUrl(s.url);
      if (!u || !s.titel) return;
      if (!map[u]) {
        var ny = Object.assign({ _idx: -1000 + idx }, s, { url: u });
        map[u] = ny;
        samlet.push(ny);
      }
    });

    samlet.sort(function (x, y) {
      var dx = String(x.dato || "") + "T" + String(x.tid || "00:00");
      var dy = String(y.dato || "") + "T" + String(y.tid || "00:00");
      if (dx !== dy) return dy < dx ? -1 : 1;
      return (x._idx || 0) - (y._idx || 0);
    });

    /* Fast daglig Solstrålehistorie-rotation (LOCKBOOK):
       Dag 1 (startdag 2026-11-30 og hver anden dag derefter): artikel nr. 2 (indeks 1).
       Dag 2 (næste dag og hver anden dag derefter): artikel nr. 4 (indeks 3).
       Skiftet (nr. 2 -> nr. 4 -> nr. 2) kører kontinuerligt uanset månedslængder. */
    var solIdx = -1;
    for (var si = 0; si < samlet.length; si++) {
      if (samlet[si] && samlet[si].solstraale) {
        solIdx = si;
        break;
      }
    }
    if (solIdx >= 0 && samlet.length >= 2) {
      var solArt = samlet.splice(solIdx, 1)[0];
      var cphParts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/Copenhagen",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(new Date()).split("-");
      var idagUtc = Date.UTC(Number(cphParts[0]), Number(cphParts[1]) - 1, Number(cphParts[2]));
      var startUtc = Date.UTC(2026, 10, 30); /* Dag 1 = 30. nov. 2026 */
      var dageSidenStart = Math.max(0, Math.round((idagUtc - startUtc) / 86400000));
      var maalIndeks = dageSidenStart % 2 === 0 ? 1 : 3; /* 1 = artikel nr. 2, 3 = artikel nr. 4 */
      samlet.splice(Math.min(maalIndeks, samlet.length), 0, solArt);
    }

    return samlet;
  }

  var senesteAlle = [];

  function opdaterTvaersSprog() {
    var wrap = document.getElementById("nl-karrusel-tvaers");
    if (!wrap || !senesteAlle.length) return;
    var lang = aktivtSprog();
    var tx = TVAERS_TEKST[lang];
    wrap.setAttribute("aria-label", tx.aria);
    var tEl = wrap.querySelector(".nl-tvaers-title");
    if (tEl) tEl.textContent = tx.titel;
    var spor = wrap.querySelector("#nl-tvaers-spor");
    if (!spor) return;
    spor.innerHTML = senesteAlle.slice(0, 12).map(function (a, i) {
      var oKat = oversatFelt(a, "k", lang) || "Nyhed";
      var oTit = oversatFelt(a, "t", lang) || a.titel;
      return (
        '<a class="nl-tvaers-kort" href="' + esc(a.url) + '">' +
          '<div class="nl-tvaers-img">' +
            '<span class="nl-tvaers-nr">#' + (i + 1) + "</span>" +
            '<img src="' + esc(imgSrc(a)) + '" alt="' + esc(a.alt || oTit) + '" loading="lazy">' +
          "</div>" +
          '<div class="nl-tvaers-body">' +
            '<span class="nl-tvaers-kat">' + esc(oKat) + "</span>" +
            "<h3>" + esc(oTit) + "</h3>" +
            '<div class="nl-tvaers-meta">' + esc(datoKort(a.dato)) + (a.min ? " · " + esc(a.min) + " min" : "") + "</div>" +
          "</div>" +
        "</a>"
      );
    }).join("");
  }

  function tegnForsideMaskine(alle) {
    if (!alle || !alle.length) return;
    senesteAlle = alle;

    /* A) KARRUSEL 1 — PÅ TVÆRS (top 12 seneste artikler vandret med billeder + 4-sprog) */
    sikrTvaersContainer();
    opdaterTvaersSprog();

    /* B) KARRUSEL 2 — NEDADGÅENDE (Plads 1 hovedhistorie + Plads 2..12 nedadgående strøm) */
    var uniktBillede = Object.create(null);
    var nedadListe = [];
    for (var i = 0; i < alle.length && nedadListe.length < 10; i++) {
      var cand = alle[i];
      if (cand.billede && uniktBillede[cand.billede]) continue;
      if (cand.billede) uniktBillede[cand.billede] = true;
      nedadListe.push(cand);
    }

    var top = nedadListe[0];
    if (top) {
      topEl.innerHTML =
        '<a class="top-story-media" href="' + esc(top.url) + '" tabindex="-1">' +
          '<img src="' + esc(imgSrc(top)) + '" alt="' + esc(top.alt || top.titel) + '" fetchpriority="high">' +
        "</a>" +
        '<div class="top-story-content">' +
          '<span class="kicker">' + esc(top.kategori || "Nyhed") + "</span>" +
          '<h1><a href="' + esc(top.url) + '">' + esc(top.titel) + "</a></h1>" +
          (top.manchet ? "<p>" + esc(top.manchet) + "</p>" : "") +
          '<div class="byline">Af <strong>' + esc(top.forfatter || "Jonas Håkansson") + "</strong>" +
            (top.kategori ? " · " + esc(top.kategori) : "") +
            (top.dato ? " · " + esc(datoLang(top.dato)) : "") +
            (top.min ? " · " + esc(top.min) + " min læsning" : "") +
          "</div>" +
        "</div>";
      window.NORDLYS_HOVED = { url: top.url, titel: top.titel };
      try {
        document.dispatchEvent(new CustomEvent("nordlys:hoved", { detail: window.NORDLYS_HOVED }));
      } catch (_) {}
    }

    stripEl.innerHTML = nedadListe.slice(1).map(function (a, idx) {
      var plads = idx + 2;
      return (
        '<a class="card" href="' + esc(a.url) + '">' +
          '<div class="card-thumb">' +
            '<span class="slot-num">' + plads + "</span>" +
            '<img src="' + esc(imgSrc(a)) + '" alt="' + esc(a.alt || a.titel) + '" loading="lazy">' +
          "</div>" +
          '<div class="card-body">' +
            '<span class="kicker">' + esc(a.kategori || "Nyhed") + "</span>" +
            "<h3>" + esc(a.titel) + "</h3>" +
            (a.manchet ? "<p>" + esc(a.manchet) + "</p>" : "") +
            '<div class="card-meta"><span class="by">' + esc(a.forfatter || "Jonas Håkansson") + " · </span>" +
              esc(datoKort(a.dato)) + (a.min ? " · " + esc(a.min) + " min" : "") +
            "</div>" +
          "</div>" +
        "</a>"
      );
    }).join("");

    if (window.nordlysLang && window.nordlysLang !== "da" && typeof window.nordlysApplyIndhold === "function") {
      try { window.nordlysApplyIndhold(window.nordlysLang); } catch (_) {}
    }
  }

  document.addEventListener("nordlys:lang", function () {
    opdaterTvaersSprog();
  });
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest(".lang-btn[data-lang]") : null;
    if (btn) setTimeout(opdaterTvaersSprog, 35);
  });

  /* Start straks med lokale metadata og opdatér derefter live fra api/forside-maskine.php */
  opdaterForsideAnnoncer();
  var metaStart = fletOgSorter([], window.NORDLYS_META || []);
  tegnForsideMaskine(metaStart);

  fetch("api/forside-maskine.php", { credentials: "same-origin", cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (data && Array.isArray(data.articles) && data.articles.length) {
        tegnForsideMaskine(fletOgSorter(data.articles, window.NORDLYS_META || []));
      }
    })
    .catch(function () {});
})();
