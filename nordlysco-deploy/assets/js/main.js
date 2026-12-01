/* Nordlys & Co. — interactive layer (opdateret 30. nov. 2026 med SEO-søgning, UTM-deling & vækstmodul) */
"use strict";

/* Sikker localStorage-adgang (OWASP A10:2025 — fejler aldrig åbent ved fuldt lager eller korrupt JSON) */
function safeReadList(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}
function safeWriteList(key, list, maxItems) {
  try {
    const trimmed = list.slice(-(maxItems || 100));
    localStorage.setItem(key, JSON.stringify(trimmed));
    return true;
  } catch (_) {
    return false;
  }
}
function isSafeRelUrl(u) {
  const s = String(u || "").trim();
  if (!s || s.startsWith("//")) return false;
  return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s);
}

function initNordlysMain() {
  if (window.__nordlysMainReady) return;
  window.__nordlysMainReady = true;
  /* ---------- Year + live clock ---------- */
  const y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();

  const clock = document.getElementById("utc-clock");
  if (clock) {
    /* Uret følger det valgte sprog (stod før altid på engelsk — også i dansk visning). */
    const LOKALE = { da: "da-DK", sv: "sv-SE", en: "en-GB", no: "nb-NO" };
    clock.setAttribute("data-no-i18n", "");
    const fmt = () => {
      const now = new Date();
      const loc = LOKALE[window.nordlysLang || "da"] || "da-DK";
      const tekst = now.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Copenhagen" })
        + " · " + now.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Copenhagen" }) + " CET";
      if (clock.textContent !== tekst) clock.textContent = tekst;
    };
    fmt(); setInterval(fmt, 1000);
    document.addEventListener("nordlys:lang", fmt);
  }

  /* ---------- Mobile menu + kompakt sticky-header ved scroll ---------- */
  const burger = document.getElementById("hamburger");
  const menu = document.getElementById("mobile-menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  let nlScrolled = false;
  const syncMastScroll = () => {
    const sy = window.scrollY || window.pageYOffset || 0;
    if (!nlScrolled && sy > 76) {
      nlScrolled = true;
      document.body.classList.add("nl-scrolled");
    } else if (nlScrolled && sy < 16) {
      nlScrolled = false;
      document.body.classList.remove("nl-scrolled");
    }
  };
  syncMastScroll();
  window.addEventListener("scroll", syncMastScroll, { passive: true });

  /* ---------- Search overlay (DOM-XSS-fri via createElement + textContent + Google SearchAction ?q=) ---------- */
  const overlay = document.getElementById("search-overlay");
  const openBtn = document.getElementById("search-open");
  const input = document.getElementById("search-input");
  const results = document.getElementById("search-results");
  const closeOverlay = () => overlay && overlay.classList.remove("open");
  function getSearchIndex() {
    if (Array.isArray(window.NORDLYS_INDEX) && window.NORDLYS_INDEX.length) return window.NORDLYS_INDEX;
    if (Array.isArray(window.NORDLYS_META) && window.NORDLYS_META.length) {
      return window.NORDLYS_META.map(a => ({
        title: a.titel || "",
        url: a.url || "",
        cat: a.kategori || "",
        tags: [a.manchet || "", (a.emner || []).join(" "), a.forfatter || ""].join(" ")
      }));
    }
    return [];
  }
  if (openBtn && overlay) {
    openBtn.addEventListener("click", () => {
      overlay.classList.add("open");
      if (input) { input.value = ""; renderResults(getSearchIndex()); input.focus(); }
    });
    overlay.addEventListener("click", e => { if (e.target === overlay) closeOverlay(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeOverlay(); });
  }
  const base = location.pathname.indexOf("/articles/") !== -1 ? "../" : "";
  function renderResults(items) {
    if (!results) return;
    results.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("div");
      empty.style.cssText = "padding:1rem 1.2rem;color:#5c6470;font-size:.85rem";
      empty.textContent = (window.nordlysT && window.nordlysT("search-empty")) || "Ingen artikler matcher søgningen endnu.";
      results.appendChild(empty);
      return;
    }
    const frag = document.createDocumentFragment();
    items.slice(0, 30).forEach(i => {
      if (!i || !isSafeRelUrl(i.url)) return;
      const a = document.createElement("a");
      a.href = base + String(i.url).replace(/^\/+/, "");
      const slug = (String(i.url).match(/articles\/([a-z0-9-]+)\.html/) || [])[1] || "";
      const sm = document.createElement("small");
      const katL = window.nordlysKat && window.nordlysKat(String(i.cat || "").split("·")[0].trim());
      sm.textContent = katL || String(i.cat || "");
      a.appendChild(sm);
      const titel = (window.nordlysArtTitel && window.nordlysArtTitel(slug)) || String(i.title || "");
      a.appendChild(document.createTextNode(titel));
      frag.appendChild(a);
    });
    results.appendChild(frag);
  }
  function runQuery(rawQ) {
    const q = String(rawQ || "").slice(0, 120).trim().toLowerCase();
    const idx = getSearchIndex();
    if (!q) return renderResults(idx);
    renderResults(idx.filter(i => (String(i.title) + " " + String(i.tags) + " " + String(i.cat)).toLowerCase().includes(q)));
  }
  if (input) {
    input.addEventListener("input", () => runQuery(input.value));
  }
  /* Åbn søgning automatisk ved ?q=... fra Google Sitelinks Searchbox */
  try {
    const urlQ = new URLSearchParams(location.search).get("q");
    if (urlQ && overlay && input) {
      const triggerUrlSearch = () => {
        overlay.classList.add("open");
        input.value = urlQ.slice(0, 120);
        runQuery(urlQ);
      };
      if (getSearchIndex().length) triggerUrlSearch();
      else window.addEventListener("DOMContentLoaded", triggerUrlSearch, { once: true });
    }
  } catch (_) {}

  /* ---------- Formularbeskyttelse: honeypot, længdegrænser og rate-limit ---------- */
  let lastSubmitTs = 0;
  function botOrFloodBlocked(form) {
    const hp = form.querySelector('input[name="website_hp"]');
    if (hp && hp.value) return true;
    const now = Date.now();
    if (now - lastSubmitTs < 3500) return true;
    lastSubmitTs = now;
    return false;
  }

  /* ---------- Newsletter forms: rigtig tilmelding med dobbelt opt-in (15.11.2026) ---------- */
  const NL_ENDPOINT = "/nyhedsbrev/tilmeld.php";
  function nlEnsureMsg(form) {
    let msg = form.querySelector(".nl-msg");
    if (!msg) {
      msg = document.createElement("p");
      msg.className = "nl-msg";
      msg.setAttribute("role", "status");
      msg.setAttribute("aria-live", "polite");
      msg.style.cssText = "margin:.7rem 0 0;font:400 .88rem/1.5 var(--sans,system-ui,sans-serif);color:#58606e";
      (form.querySelector(".nl-form") || form).appendChild(msg);
    }
    return msg;
  }
  function nlEnsureConsent(form) {
    let c = form.querySelector('input[name="consent"]');
    if (c) return c;
    const wrap = document.createElement("label");
    wrap.className = "nl-check";
    wrap.style.cssText = "display:flex;gap:.5rem;align-items:flex-start;font:400 .78rem/1.45 var(--sans,system-ui,sans-serif);color:#58606e;margin:.5rem 0";
    wrap.innerHTML = '<input type="checkbox" name="consent" style="margin-top:.2rem"> <span>Jeg giver samtykke til, at Nordlys &amp; Co. gemmer min e-mail og sender mig nyhedsbrevet. Afmeld når som helst.</span>';
    (form.querySelector(".nl-form") || form).appendChild(wrap);
    return wrap.querySelector('input[name="consent"]');
  }

  document.querySelectorAll("form[data-nl]").forEach(form => {
    const msg = nlEnsureMsg(form);
    const consent = nlEnsureConsent(form);
    let busy = false;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (busy) return;
      if (botOrFloodBlocked(form)) return;
      const emailEl = form.querySelector('input[type="email"]');
      const nameEl = form.querySelector('input[name="name"]');
      const email = ((emailEl && emailEl.value) || "").trim().slice(0, 254);
      const navn = ((nameEl && nameEl.value) || "").trim().slice(0, 120);
      if (!(email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))) {
        return setMsg(msg, "Indtast venligst en gyldig e-mailadresse.", false);
      }
      if (consent && !consent.checked) {
        return setMsg(msg, "Sæt venligst flueben ud for samtykke, så vi må gemme din tilmelding.", false);
      }
      const hp = form.querySelector('input[name="website_hp"]');
      busy = true;
      setMsg(msg, "Sender tilmelding…", true);
      try {
        const r = await fetch(NL_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            navn: navn,
            consent: consent ? (consent.checked ? "1" : "") : "1",
            kilde: String(form.dataset.nl || "site").slice(0, 40),
            sprog: (document.documentElement.lang || "da").slice(0, 2),
            website_hp: hp ? hp.value : ""
          })
        });
        const d = await r.json().catch(() => ({}));
        setMsg(msg, d.besked || (r.ok ? "Tjek din indbakke for at bekræfte tilmeldingen." : "Tilmeldingen kunne ikke gennemføres. Prøv igen om lidt."), !!d.ok);
        if (d.ok) {
          form.querySelectorAll('input[type="text"],input[type="email"]').forEach(i => { if (i.name !== "website_hp") i.value = ""; });
          if (consent) consent.checked = false;
        }
      } catch (_) {
        setMsg(msg, "Der skete en fejl. Prøv igen om lidt.", false);
      }
      busy = false;
    });
  });
  function setMsg(el, text, ok) {
    if (!el) return;
    el.textContent = text;
    el.className = "nl-msg " + (ok ? "ok" : "err");
  }

  /* ---------- Media kit / contact forms ---------- */
  document.querySelectorAll("form[data-lead]").forEach(form => {
    const msg = form.querySelector(".nl-msg, .form-msg");
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (botOrFloodBlocked(form)) return;
      const required = form.querySelectorAll("[required]");
      let ok = true;
      required.forEach(r => { if (!String(r.value || "").trim()) ok = false; });
      if (!ok) { if (msg) { msg.textContent = "Udfyld venligst alle påkrævede felter."; msg.className = "nl-msg err form-msg"; } return; }
      const leads = safeReadList("nordlys_leads");
      const data = {};
      new FormData(form).forEach((v, k) => {
        if (k !== "website_hp") data[String(k).slice(0, 40)] = String(v).slice(0, 4000);
      });
      data.ts = new Date().toISOString();
      data.type = String(form.dataset.lead || "").slice(0, 40);
      leads.push(data);
      safeWriteList("nordlys_leads", leads, 100);
      form.reset();
      if (msg) { msg.textContent = "Modtaget — vi vender tilbage inden for én hverdag."; msg.className = "nl-msg ok form-msg"; }
    });
  });

  /* ---------- Reading progress on articles ---------- */
  const bar = document.getElementById("progress-bar");
  if (bar) {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Share buttons (med UTM-attribution til Facebook, LinkedIn, Instagram, X & Mail) ---------- */
  document.querySelectorAll("[data-share]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const channel = btn.dataset.share;
      if (typeof window.nordlysDel === "function") {
        window.nordlysDel(channel);
        return;
      }
      const kanonisk = document.querySelector('link[rel="canonical"]');
      const baseHref = ((kanonisk && kanonisk.href) || window.location.href).split("#")[0];
      const sep = baseHref.indexOf("?") === -1 ? "?" : "&";
      const url = baseHref + sep + "utm_source=" + encodeURIComponent(channel || "share") + "&utm_medium=social&utm_campaign=article_share";
      const title = document.title;
      if (channel === "facebook") window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener,noreferrer,width=600,height=520");
      else if (channel === "x") window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(title) + "&url=" + encodeURIComponent(url), "_blank", "noopener,noreferrer,width=550,height=420");
      else if (channel === "linkedin") window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url), "_blank", "noopener,noreferrer,width=550,height=420");
      else if (channel === "mail") window.location.href = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(url);
      else if (channel === "copy") {
        try { await navigator.clipboard.writeText(url); btn.setAttribute("aria-label", "Link kopieret"); btn.style.borderColor = "var(--aurora-deep)"; }
        catch (_) { /* clipboard unavailable */ }
      }
    });
  });

  /* ---------- One-click copy buttons (fx MobilePay på stoet.html) ---------- */
  document.querySelectorAll("[data-copy]").forEach(btn => {
    const orig = btn.textContent;
    btn.addEventListener("click", async () => {
      const val = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = "Kopieret ✓";
        setTimeout(() => { btn.textContent = orig; }, 2200);
      } catch (_) {
        const fb = btn.getAttribute("data-copy-fallback");
        if (fb) window.prompt(window.nordlysFrase ? window.nordlysFrase("Kopiér nummeret her:") : "Kopiér nummeret her:", val);
      }
    });
  });

  /* ---------- Reactions (understøtter både data-reaction og data-r) ---------- */
  document.querySelectorAll(".reaction-btn").forEach(btn => {
    const rKey = btn.dataset.reaction || btn.dataset.r;
    if (!rKey) return;
    const storySlug = (btn.dataset.story || location.pathname.split("/").pop() || "story").slice(0, 80);
    const key = "nordlys_reaction_" + storySlug;
    let counts = {};
    try { counts = JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (_) { counts = {}; }
    const emoji = btn.dataset.emoji || (btn.textContent.trim().split(/\s+/)[0] || "💡");
    const render = () => { btn.textContent = emoji + " " + (Number(counts[rKey]) || 0); };
    render();
    btn.addEventListener("click", () => {
      counts[rKey] = (Number(counts[rKey]) || 0) + 1;
      try { localStorage.setItem(key, JSON.stringify(counts)); } catch (_) {}
      render();
    });
  });
}
if (document.body) initNordlysMain();
else window.addEventListener("load", initNordlysMain, { once: true });

/* ---------- Nordlys & Co.: emne-menuer (15.11.2026) ----------
   Indlæser emner.js + menu-emner.js og emner.css på sider, der ikke selv har
   dem i <head>. Det gør, at alle eksisterende artikel-filer får de nye
   dropdowns uden at skulle redigeres. */
(function () {
  var deep = /\/articles\//.test(location.pathname);
  var base = deep ? '../' : '';
  if (!document.querySelector('link[data-emner]')) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = base + 'assets/css/emner.css?v=20261130a';
    l.setAttribute('data-emner', '1');
    document.head.appendChild(l);
  }
  function indlaesMenu() {
    if (window.__nordlysEmneMenu) return;
    var m = document.createElement('script');
    m.src = base + 'assets/js/menu-emner.js?v=20261130a';
    document.head.appendChild(m);
  }
  if (window.NORDLYS_EMNER) { indlaesMenu(); return; }
  var s = document.createElement('script');
  s.src = base + 'assets/js/emner.js?v=20261130a';
  s.onload = indlaesMenu;
  document.head.appendChild(s);
})();

/* ---------- Nordlys & Co.: SEO, AdSense & SoMe-vækstlag (30.11.2026) ----------
   Indlæser vaekst-config.js og vaekst.js automatisk på alle sider og samtlige
   40+ eksisterende artikler uden at ændre i hver enkelt artikel-fil. */
(function () {
  var deep = /\/articles\//.test(location.pathname);
  var base = deep ? '../' : '';
  function indlaesVaekst() {
    if (window.__nordlysVaekstReady) return;
    var v = document.createElement('script');
    v.src = base + 'assets/js/vaekst.js?v=20261130j';
    v.setAttribute('data-cookieconsent', 'ignore');
    document.head.appendChild(v);
  }
  if (window.NORDLYS_VAEKST) { indlaesVaekst(); return; }
  var c = document.createElement('script');
  c.src = base + 'assets/js/vaekst-config.js?v=20261130j';
  c.setAttribute('data-cookieconsent', 'ignore');
  c.onload = indlaesVaekst;
  document.head.appendChild(c);
})();

/* ---------- Nordlys & Co.: Popper-pil + 1,5 sek. swipe-banner + rød dansk "TIP OS"-postkasse ---------- */
(function () {
  var ASSET_V = '20261130j';
  var GFM_URL = 'https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder';
  var rawPath = (location.pathname || '').replace(/\/+$/, '') || '/';
  var deep = /\/articles(?:\/|$)/i.test(location.pathname || '');
  var base = deep ? '../' : '';
  var inArticles = /\/articles\/[^/]+$/i.test(rawPath);
  var isFront = !inArticles && (rawPath === '/' || /\/index(?:\.html)?$/i.test(rawPath));

  /* 0. Sørg for at ældre artikler i browser-cache altid henter nyeste broadsheet.css (København-relief + TIP OS) */
  (function opdaterBroadsheetCss() {
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (href.indexOf('broadsheet.css') !== -1 && href.indexOf('v=' + ASSET_V) === -1) {
        links[i].setAttribute('href', href.split('?')[0] + '?v=' + ASSET_V);
      }
    }
  })();

  /* Ryd evt. gammelt sessionStorage-flag fra tidligere version, der blokerede swipe-banneret permanent */
  try { sessionStorage.removeItem('nordlys:swiped-known'); } catch (_) {}

  /* 1. Sørg for at edition-data.js + edition-nav.js altid kører (også før cookie-accept og efter artikel-upload) */
  function indlaesSwipeNav() {
    if (window.__nordlysSwipeNav) return;
    var nav = document.createElement('script');
    nav.src = base + 'assets/js/edition-nav.js?v=' + ASSET_V;
    nav.setAttribute('data-cookieconsent', 'ignore');
    document.head.appendChild(nav);
  }
  if (inArticles || isFront) {
    if (Array.isArray(window.NORDLYS_EDITION) && window.NORDLYS_EDITION.length) {
      indlaesSwipeNav();
    } else {
      var ed = document.createElement('script');
      ed.src = base + 'assets/js/edition-data.js?v=' + ASSET_V;
      ed.setAttribute('data-cookieconsent', 'ignore');
      ed.onload = indlaesSwipeNav;
      ed.onerror = indlaesSwipeNav;
      document.head.appendChild(ed);
    }
  }

  /* 1b. Sørg for at 30.11.2026-sprogmodulerne også er indlæst på ældre sider (til ticker, menu og bladr-kort) */
  if (!document.querySelector('script[src*="sprog-mirakler-2026.js"]')) {
    ['sprog-2026-11-30.js', 'sprog-mirakler-2026.js'].forEach(function (fil) {
      if (document.querySelector('script[src*="' + fil + '"]')) return;
      var sc = document.createElement('script');
      sc.src = base + 'assets/js/' + fil + '?v=' + ASSET_V;
      sc.setAttribute('data-cookieconsent', 'ignore');
      sc.onload = function () {
        if (window.nordlysLang && window.nordlysLang !== 'da' && typeof window.nordlysApplyIndhold === 'function') {
          try { window.nordlysApplyIndhold(window.nordlysLang); } catch (_) {}
        }
      };
      document.head.appendChild(sc);
    });
  }

  /* 2. Fallback-CSS så flydere, København-baggrund og TIP OS-postkasse står skarpt selv før stylesheet-opdatering */
  if (!document.getElementById('nl-flyder-stil')) {
    var st = document.createElement('style');
    st.id = 'nl-flyder-stil';
    st.textContent =
      '.nl-top-pil{position:fixed;left:.85rem;bottom:var(--nl-pil-bund,calc(.95rem + env(safe-area-inset-bottom,0px)));z-index:8850;width:42px;height:42px;border-radius:999px;border:1.5px solid rgba(200,16,46,.86);background:rgba(17,19,23,.92);color:#fff;box-shadow:0 8px 22px rgba(17,19,23,.26),0 0 0 2px rgba(255,254,250,.72);display:grid;place-items:center;padding:0;cursor:pointer;opacity:0;visibility:hidden;transform:translate3d(0,14px,0) scale(.74);pointer-events:none;transition:opacity .24s ease,visibility .24s ease,transform .34s cubic-bezier(.22,1.34,.36,1),bottom .22s ease,background-color .16s ease}' +
      '.nl-top-pil.synlig{opacity:1;visibility:visible;transform:translate3d(0,0,0) scale(1);pointer-events:auto}' +
      '.nl-top-pil:hover{background:#c8102e;border-color:#c8102e}' +
      '.nl-top-pil svg{width:19px;height:19px;display:block}' +
      '.nl-swipe-banner{position:fixed;top:var(--nl-swipe-top,4.1rem);left:50%;z-index:8840;width:max-content;max-width:calc(100vw - 1.4rem);box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:.45rem;padding:.42rem .86rem;border-radius:999px;background:rgba(17,19,23,.82);border:1px solid rgba(255,255,255,.22);box-shadow:0 6px 20px rgba(17,19,23,.22);color:rgba(255,254,250,.98);font:600 .73rem/1.28 var(--sans,system-ui,sans-serif);text-align:center;pointer-events:none;opacity:0;visibility:hidden;transform:translate3d(-50%,-8px,0);transition:opacity .3s ease,visibility .3s ease,transform .3s ease}' +
      '.nl-swipe-banner.synlig{opacity:.92;visibility:visible;transform:translate3d(-50%,0,0)}' +
      '.nl-swipe-banner .nl-swipe-pil{color:#ff6b81;font-weight:900;font-size:.82rem;line-height:1;flex:0 0 auto}';
    document.head.appendChild(st);
  }

  var SPROG = {
    da: {
      opAria: 'Op til toppen',
      swipeTekst: 'Stryg til højre eller venstre for at skifte mellem artikler',
      tipKicker: 'Tip redaktionen',
      tipOverskrift: 'Har du kendskab til en historie, vi bør skrive?',
      tipUndertekst: 'Læg dit tip direkte i Nordlys & Co.s røde postkasse herunder — gerne anonymt.',
      tipSeddelTitel: 'Redaktionens postkasse',
      tipStempel: 'Fortroligt',
      tipEmneLabel: 'Hvad handler historien om?',
      tipEmnePh: 'Kort overskrift eller emne…',
      tipTekstLabel: 'Dit tip til en potentiel artikel *',
      tipTekstPh: 'Fortæl hvad der er sket, hvem det berører, og hvad vi bør undersøge…',
      tipKontaktLabel: 'Kontakt (valgfrit — du kan tippe anonymt)',
      tipKontaktPh: 'Navn, e-mail eller telefon',
      tipKnap: 'Læg tip i postkassen →',
      tipSender: 'Lægger tip i postkassen…',
      tipNote: 'Læses direkte af redaktionen i København · Anonyme tips er velkomne',
      tipForKort: 'Skriv lidt mere om dit tip (mindst 12 tegn), så vi har noget konkret at undersøge.',
      tipOkFallback: 'Tak! Dit tip ligger nu trygt i redaktionens postkasse.',
      tipFejlFallback: 'Kunne ikke aflevere tippet lige nu. Prøv igen om lidt eller skriv til news@nordlysco.dk.',
      tipPostkasseAlt: 'Klassisk rød dansk postkasse med kongekrone, posthorn og teksten TIP OS',
      gfmUnder: 'Støt os',
      gfmAria: 'Støt Nordlys & Co. på GoFundMe',
      gfmMenuSub: 'Støt på GoFundMe →',
      gfmRail: 'Støt uafhængig journalistik:'
    },
    sv: {
      opAria: 'Upp till toppen',
      swipeTekst: 'Svep åt höger eller vänster för att bläddra mellan artiklar',
      tipKicker: 'Tipsa redaktionen',
      tipOverskrift: 'Känner du till en historia som vi borde granska?',
      tipUndertekst: 'Lägg ditt tips direkt i Nordlys & Co.:s röda danska brevlåda nedan — gärna anonymt.',
      tipSeddelTitel: 'Redaktionens brevlåda',
      tipStempel: 'Konfidentiellt',
      tipEmneLabel: 'Vad handlar historien om?',
      tipEmnePh: 'Kort rubrik eller ämne…',
      tipTekstLabel: 'Ditt tips till en möjlig artikel *',
      tipTekstPh: 'Berätta vad som har hänt, vem det berör och vad vi bör undersöka…',
      tipKontaktLabel: 'Kontakt (valfritt — du kan tipsa anonymt)',
      tipKontaktPh: 'Namn, e-post eller telefon',
      tipKnap: 'Lägg tipset i brevlådan →',
      tipSender: 'Lägger tipset i brevlådan…',
      tipNote: 'Läses direkt av redaktionen i Köpenhamn · Anonyma tips är välkomna',
      tipForKort: 'Beskriv gärna ditt tips lite utförligare (minst 12 tecken).',
      tipOkFallback: 'Tack! Ditt tips ligger nu tryggt i redaktionens brevlåda.',
      tipFejlFallback: 'Kunde inte skicka tipset just nu. Försök igen eller mejla news@nordlysco.dk.',
      tipPostkasseAlt: 'Klassisk röd dansk brevlåda med kungakrona, posthorn och texten TIP OS',
      gfmUnder: 'Stöd oss',
      gfmAria: 'Stöd Nordlys & Co. på GoFundMe',
      gfmMenuSub: 'Stöd på GoFundMe →',
      gfmRail: 'Stöd oberoende journalistik:'
    },
    en: {
      opAria: 'Back to top',
      swipeTekst: 'Swipe left or right to flip between articles',
      tipKicker: 'Tip the newsroom',
      tipOverskrift: 'Know a story we should investigate?',
      tipUndertekst: 'Drop your story tip directly into Nordlys & Co.’s classic red Danish postbox below — anonymously if you prefer.',
      tipSeddelTitel: 'Newsroom postbox',
      tipStempel: 'Confidential',
      tipEmneLabel: 'What is the story about?',
      tipEmnePh: 'Short headline or subject…',
      tipTekstLabel: 'Your tip for a potential article *',
      tipTekstPh: 'Tell us what happened, who it affects, and what we should look into…',
      tipKontaktLabel: 'Contact details (optional — anonymous tips welcome)',
      tipKontaktPh: 'Name, email, or phone',
      tipKnap: 'Drop tip in postbox →',
      tipSender: 'Dropping tip into postbox…',
      tipNote: 'Read directly by our Copenhagen newsroom · Anonymous tips welcome',
      tipForKort: 'Please write a few more details (at least 12 characters) so we can look into your tip.',
      tipOkFallback: 'Thank you! Your story tip is now safely in the newsroom postbox.',
      tipFejlFallback: 'Could not deliver your tip right now. Please try again shortly or email news@nordlysco.dk.',
      tipPostkasseAlt: 'Classic red Danish street postbox with royal crown, posthorn, and the words TIP OS',
      gfmUnder: 'Support us',
      gfmAria: 'Support Nordlys & Co. on GoFundMe',
      gfmMenuSub: 'Support on GoFundMe →',
      gfmRail: 'Back independent journalism:'
    },
    no: {
      opAria: 'Opp til toppen',
      swipeTekst: 'Sveip til høyre eller venstre for å bla mellom artikler',
      tipKicker: 'Tips redaksjonen',
      tipOverskrift: 'Kjenner du til en sak vi bør skrive om?',
      tipUndertekst: 'Legg tipset ditt direkte i Nordlys & Co.s røde danske postkasse under — gjerne anonymt.',
      tipSeddelTitel: 'Redaksjonens postkasse',
      tipStempel: 'Fortrolig',
      tipEmneLabel: 'Hva handler saken om?',
      tipEmnePh: 'Kort overskrift eller tema…',
      tipTekstLabel: 'Ditt tips til en mulig artikkel *',
      tipTekstPh: 'Fortell hva som har skjedd, hvem det gjelder, og hva vi bør undersøke…',
      tipKontaktLabel: 'Kontakt (valgfritt — du kan tipse anonymt)',
      tipKontaktPh: 'Navn, e-post eller telefon',
      tipKnap: 'Legg tips i postkassen →',
      tipSender: 'Legger tips i postkassen…',
      tipNote: 'Leses direkte av redaksjonen i København · Anonyme tips er velkomne',
      tipForKort: 'Skriv gjerne litt mer om tipset ditt (minst 12 tegn), så vi har noe konkret å undersøke.',
      tipOkFallback: 'Takk! Tipset ditt ligger nå trygt i redaksjonens postkasse.',
      tipFejlFallback: 'Kunne ikke levere tipset akkurat nå. Prøv igjen om litt eller skriv til news@nordlysco.dk.',
      tipPostkasseAlt: 'Klassisk rød dansk postkasse med kongekrone, posthorn og teksten TIP OS',
      gfmUnder: 'Støtt oss',
      gfmAria: 'Støtt Nordlys & Co. på GoFundMe',
      gfmMenuSub: 'Støtt på GoFundMe →',
      gfmRail: 'Støtt uavhengig journalistikk:'
    }
  };
  function sprogData() {
    var l = String(window.nordlysLang || document.documentElement.lang || 'da').slice(0, 2).toLowerCase();
    return SPROG[l] || SPROG.da;
  }

  /* C) Den klassiske røde danske "TIP OS"-postkasse nederst på hjemmesiden */
  function monterTipOsPostkasse() {
    if (!document.body || document.getElementById('tip-os')) return;

    var d = sprogData();
    var sek = document.createElement('section');
    sek.className = 'nl-tipos-sektion';
    sek.id = 'tip-os';
    sek.setAttribute('data-no-i18n', '1');
    sek.setAttribute('aria-labelledby', 'nl-tipos-overskrift');

    var imgBase = base + 'assets/img/tip-os/';
    sek.innerHTML =
      '<div class="nl-tipos-ramme">' +
        '<div class="nl-tipos-intro">' +
          '<span class="nl-tipos-kicker" id="nl-tipos-kicker"></span>' +
          '<h2 class="nl-tipos-overskrift" id="nl-tipos-overskrift"></h2>' +
          '<p class="nl-tipos-undertekst" id="nl-tipos-undertekst"></p>' +
        '</div>' +
        '<div class="nl-tipos-postkasse">' +
          '<picture class="nl-tipos-top">' +
            '<source srcset="' + imgBase + 'postkasse-top.webp?v=' + ASSET_V + '" type="image/webp">' +
            '<img id="nl-tipos-top-img" src="' + imgBase + 'postkasse-top.jpg?v=' + ASSET_V + '" width="960" height="754" loading="lazy" decoding="async" alt="">' +
          '</picture>' +
          '<div class="nl-tipos-laage">' +
            '<form class="nl-tipos-seddel" id="nl-tipos-form" novalidate>' +
              '<input type="text" name="website_hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
              '<div class="nl-tipos-seddel-top">' +
                '<span id="nl-tipos-seddel-titel"></span>' +
                '<span class="nl-tipos-stempel" id="nl-tipos-stempel"></span>' +
              '</div>' +
              '<div class="nl-tipos-felt">' +
                '<label for="nl-tipos-emne" id="nl-tipos-emne-lbl"></label>' +
                '<input type="text" id="nl-tipos-emne" name="emne" maxlength="180" autocomplete="off">' +
              '</div>' +
              '<div class="nl-tipos-felt">' +
                '<label for="nl-tipos-tekst" id="nl-tipos-tekst-lbl"></label>' +
                '<textarea id="nl-tipos-tekst" name="tip" rows="3" maxlength="4000" required></textarea>' +
              '</div>' +
              '<div class="nl-tipos-felt">' +
                '<label for="nl-tipos-kontakt" id="nl-tipos-kontakt-lbl"></label>' +
                '<input type="text" id="nl-tipos-kontakt" name="kontakt" maxlength="220" autocomplete="name">' +
              '</div>' +
              '<button type="submit" class="nl-tipos-knap" id="nl-tipos-knap"></button>' +
              '<p class="nl-tipos-note" id="nl-tipos-note"></p>' +
              '<div class="nl-tipos-status" id="nl-tipos-status" role="status" aria-live="polite"></div>' +
            '</form>' +
          '</div>' +
          '<picture class="nl-tipos-bund" aria-hidden="true">' +
            '<source srcset="' + imgBase + 'postkasse-bund.webp?v=' + ASSET_V + '" type="image/webp">' +
            '<img src="' + imgBase + 'postkasse-bund.jpg?v=' + ASSET_V + '" width="960" height="166" loading="lazy" decoding="async" alt="">' +
          '</picture>' +
        '</div>' +
      '</div>';

    var footer = document.querySelector('footer.footer') || document.querySelector('footer');
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(sek, footer);
    } else {
      document.body.appendChild(sek);
    }

    var elKicker = sek.querySelector('#nl-tipos-kicker');
    var elOver = sek.querySelector('#nl-tipos-overskrift');
    var elUnder = sek.querySelector('#nl-tipos-undertekst');
    var elTopImg = sek.querySelector('#nl-tipos-top-img');
    var elSeddelTitel = sek.querySelector('#nl-tipos-seddel-titel');
    var elStempel = sek.querySelector('#nl-tipos-stempel');
    var elEmneLbl = sek.querySelector('#nl-tipos-emne-lbl');
    var elEmne = sek.querySelector('#nl-tipos-emne');
    var elTekstLbl = sek.querySelector('#nl-tipos-tekst-lbl');
    var elTekst = sek.querySelector('#nl-tipos-tekst');
    var elKontaktLbl = sek.querySelector('#nl-tipos-kontakt-lbl');
    var elKontakt = sek.querySelector('#nl-tipos-kontakt');
    var elKnap = sek.querySelector('#nl-tipos-knap');
    var elNote = sek.querySelector('#nl-tipos-note');
    var elStatus = sek.querySelector('#nl-tipos-status');
    var form = sek.querySelector('#nl-tipos-form');
    var sender = false;

    function opdaterTipSprog() {
      var sp = sprogData();
      elKicker.textContent = sp.tipKicker;
      elOver.textContent = sp.tipOverskrift;
      elUnder.textContent = sp.tipUndertekst;
      elTopImg.setAttribute('alt', sp.tipPostkasseAlt);
      elSeddelTitel.textContent = sp.tipSeddelTitel;
      elStempel.textContent = sp.tipStempel;
      elEmneLbl.textContent = sp.tipEmneLabel;
      elEmne.setAttribute('placeholder', sp.tipEmnePh);
      elTekstLbl.textContent = sp.tipTekstLabel;
      elTekst.setAttribute('placeholder', sp.tipTekstPh);
      elKontaktLbl.textContent = sp.tipKontaktLabel;
      elKontakt.setAttribute('placeholder', sp.tipKontaktPh);
      if (!sender) elKnap.textContent = sp.tipKnap;
      elNote.textContent = sp.tipNote;
    }
    opdaterTipSprog();
    document.addEventListener('nordlys:lang', opdaterTipSprog);

    function visStatus(tekst, erOk) {
      elStatus.textContent = tekst;
      elStatus.className = 'nl-tipos-status ' + (erOk ? 'ok' : 'err');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sender) return;
      var sp = sprogData();
      var hp = form.querySelector('input[name="website_hp"]');
      var tipVal = String(elTekst.value || '').trim();
      if (tipVal.length < 12) {
        visStatus(sp.tipForKort, false);
        elTekst.focus();
        return;
      }
      sender = true;
      elKnap.disabled = true;
      elKnap.textContent = sp.tipSender;
      elStatus.textContent = '';
      elStatus.className = 'nl-tipos-status';

      fetch(base + 'api/tip-os.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emne: String(elEmne.value || '').trim().slice(0, 180),
          tip: tipVal.slice(0, 4000),
          kontakt: String(elKontakt.value || '').trim().slice(0, 220),
          side: location.pathname || '/',
          sprog: String(window.nordlysLang || document.documentElement.lang || 'da').slice(0, 2).toLowerCase(),
          website_hp: hp ? hp.value : ''
        })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (data) {
            return { okHttp: r.ok, data: data };
          });
        })
        .then(function (res) {
          var ok = Boolean(res.okHttp && res.data && res.data.ok);
          visStatus((res.data && res.data.besked) || (ok ? sp.tipOkFallback : sp.tipFejlFallback), ok);
          if (ok) {
            form.reset();
          }
        })
        .catch(function () {
          visStatus(sp.tipFejlFallback, false);
        })
        .finally(function () {
          sender = false;
          elKnap.disabled = false;
          elKnap.textContent = sprogData().tipKnap;
        });
    });
  }

  function monterFlydere() {
    if (!document.body || document.getElementById('nl-top-pil')) return;

    /* A) Popper-pil i venstre hjørne -> op til toppen / headeren */
    var pil = document.createElement('button');
    pil.type = 'button';
    pil.id = 'nl-top-pil';
    pil.className = 'nl-top-pil';
    pil.setAttribute('data-no-i18n', '1');
    pil.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6.5 4.5h11"/>' +
        '<path d="M12 20V8.5"/>' +
        '<path d="m6.8 13.5 5.2-5.2 5.2 5.2"/>' +
      '</svg>';
    document.body.appendChild(pil);

    /* B) Subtilt swipe-banner: vises pålideligt 1,5 sek. efter åbning af siden (samt ved tidlig scroll) */
    var banner = null;
    var bannerTekstEl = null;
    if (inArticles || isFront) {
      banner = document.createElement('div');
      banner.id = 'nl-swipe-banner';
      banner.className = 'nl-swipe-banner';
      banner.setAttribute('role', 'status');
      banner.setAttribute('aria-live', 'polite');
      banner.setAttribute('aria-hidden', 'true');
      banner.setAttribute('data-no-i18n', '1');
      banner.innerHTML =
        '<span class="nl-swipe-pil nl-swipe-pil-v" aria-hidden="true">←</span>' +
        '<span class="nl-swipe-tekst"></span>' +
        '<span class="nl-swipe-pil nl-swipe-pil-h" aria-hidden="true">→</span>';
      bannerTekstEl = banner.querySelector('.nl-swipe-tekst');
      document.body.appendChild(banner);
    }

    function synkSprog() {
      var d = sprogData();
      pil.setAttribute('aria-label', d.opAria);
      pil.setAttribute('title', d.opAria);
      if (bannerTekstEl) bannerTekstEl.textContent = d.swipeTekst;
    }
    synkSprog();
    document.addEventListener('nordlys:lang', synkSprog);

    /* Hold popper-pilen fri af samtykkebjælken (#samtykke), hvis den stadig er åben */
    function synkPilBund() {
      var sam = document.getElementById('samtykke');
      if (sam && sam.offsetHeight > 0) {
        var r = sam.getBoundingClientRect();
        var fri = Math.max(16, Math.round(window.innerHeight - r.top + 10));
        pil.style.setProperty('--nl-pil-bund', fri + 'px');
      } else {
        pil.style.removeProperty('--nl-pil-bund');
      }
    }

    pil.addEventListener('click', function () {
      var reduce = false;
      try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });

    var sidstY = window.scrollY || window.pageYOffset || 0;
    var vistPaaSiden = false;
    var sidstVistTid = 0;
    var autoTimer = null;
    var skjulTimer = null;

    function skjulSwipeBanner() {
      if (!banner) return;
      if (skjulTimer) { clearTimeout(skjulTimer); skjulTimer = null; }
      banner.classList.remove('synlig');
      banner.setAttribute('aria-hidden', 'true');
    }

    function harAabenModal() {
      return Boolean(document.querySelector('.search-overlay.open, .mobile-menu.open, dialog[open]'));
    }

    function visSwipeKortvarigt() {
      if (!banner) return;
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      if (harAabenModal()) return;
      var mast = document.querySelector('.masthead');
      var ticker = document.querySelector('.ticker');
      var topPx = 0;
      if (ticker) {
        var tr = ticker.getBoundingClientRect();
        if (tr.bottom > 0 && tr.bottom < 250) topPx = Math.round(tr.bottom + 8);
      }
      if (!topPx && mast) {
        var mr = mast.getBoundingClientRect();
        if (mr.bottom > 0 && mr.bottom < 220) topPx = Math.round(mr.bottom + 10);
      }
      banner.style.setProperty('--nl-swipe-top', (topPx || 16) + 'px');
      banner.classList.add('synlig');
      banner.setAttribute('aria-hidden', 'false');
      vistPaaSiden = true;
      sidstVistTid = Date.now();
      if (skjulTimer) clearTimeout(skjulTimer);
      skjulTimer = setTimeout(skjulSwipeBanner, 2500);
    }

    function planlaegSwipeEfter15Sek() {
      if (!banner) return;
      if (autoTimer) clearTimeout(autoTimer);
      autoTimer = setTimeout(function () {
        autoTimer = null;
        if (!vistPaaSiden) visSwipeKortvarigt();
      }, 1500);
    }

    /* Start den faste 1,5-sekunders timer ved sideåbning (samt efter bfcache/tilbage-navigation) */
    planlaegSwipeEfter15Sek();

    window.addEventListener('pageshow', function (e) {
      if (e && e.persisted) {
        vistPaaSiden = false;
        skjulSwipeBanner();
        planlaegSwipeEfter15Sek();
      }
    });

    document.addEventListener('nordlys:swiped', skjulSwipeBanner);

    /* Eksponér ren genstarts-krog til automatiske browser- og regressions-tests */
    window.__nordlysGenstartSwipeHint = function () {
      vistPaaSiden = false;
      skjulSwipeBanner();
      planlaegSwipeEfter15Sek();
    };

    function vedScroll() {
      var nuY = window.scrollY || window.pageYOffset || 0;
      var dy = nuY - sidstY;

      /* Popper-pil vises i nederste venstre hjørne når man er scrollet lidt ned */
      if (nuY > 240) {
        synkPilBund();
        pil.classList.add('synlig');
      } else {
        pil.classList.remove('synlig');
      }

      /* Hvis man scroller helt tilbage til toppen efter >30 sek., må tippet vises igen */
      if (nuY < 20 && vistPaaSiden && Date.now() - sidstVistTid > 30000) {
        vistPaaSiden = false;
      }

      /* Scroller læseren ned før 1,5 sek. er gået, vises swipe-banneret straks (uden dobbeltvisning) */
      if (banner && !vistPaaSiden && dy > 4 && nuY > 80) {
        visSwipeKortvarigt();
      }

      sidstY = nuY;
    }

    vedScroll();
    window.addEventListener('scroll', vedScroll, { passive: true });
    window.addEventListener('resize', synkPilBund, { passive: true });
    document.addEventListener('nordlys:consent', function () {
      setTimeout(synkPilBund, 60);
    });

    /* D) Små GoFundMe-knapper i Nordlys & Co.s egne farver (uden GoFundMe-grøn) på tværs af hele siden */
    function monterGoFundMeKnapper() {
      var gfmHref = (window.NORDLYS_VAEKST && window.NORDLYS_VAEKST.gofundme) || GFM_URL;
      var hjerteSvg = '<svg class="nl-gfm-ikon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

      function bygKnap(ekstraKlasse) {
        var a = document.createElement('a');
        a.className = 'nl-gfm-knap ' + (ekstraKlasse || '');
        a.href = gfmHref;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('data-no-i18n', '1');
        a.innerHTML =
          hjerteSvg +
          '<span class="nl-gfm-tekst">' +
            '<span class="nl-gfm-navn">GoFundMe</span>' +
            '<span class="nl-gfm-under"></span>' +
          '</span>';
        return a;
      }

      /* 1) Topbar (.utility) på mobil + .mast-actions på tablet/desktop */
      var utilRight = document.querySelector('.utility .container > div:last-child');
      if (utilRight && !utilRight.querySelector('.nl-gfm-util')) {
        var aboutLink = utilRight.querySelector('a[href*="about"]');
        if (aboutLink && aboutLink.previousElementSibling && aboutLink.previousElementSibling.classList.contains('dot')) {
          aboutLink.previousElementSibling.classList.add('nl-hide-mob-dot');
        }
        var uBtn = bygKnap('nl-gfm-knap--moerk nl-gfm-knap--kompakt nl-gfm-util');
        var langSw = utilRight.querySelector('.lang-switch');
        if (langSw) utilRight.insertBefore(uBtn, langSw);
        else utilRight.appendChild(uBtn);
      }

      var mastActions = document.querySelector('.masthead .mast-actions');
      if (mastActions && !mastActions.querySelector('.nl-gfm-mast')) {
        var mBtn = bygKnap('nl-gfm-knap--moerk nl-gfm-knap--kompakt nl-gfm-mast');
        var searchBtn = mastActions.querySelector('#search-open');
        if (searchBtn) mastActions.insertBefore(mBtn, searchBtn);
        else mastActions.insertBefore(mBtn, mastActions.firstChild);
      }

      /* 2) Sektionsnavigation (.section-nav) + mobilmenu (#mobile-menu) */
      var secNav = document.querySelector('.section-nav .container');
      if (secNav && !secNav.querySelector('.nl-gfm-secnav')) {
        var secA = document.createElement('a');
        secA.className = 'nl-gfm-secnav';
        secA.href = gfmHref;
        secA.target = '_blank';
        secA.rel = 'noopener noreferrer';
        secA.setAttribute('data-no-i18n', '1');
        secA.innerHTML = hjerteSvg + '<span>GoFundMe</span>';
        var navStoet = secNav.querySelector('.nav-stoet');
        if (navStoet && navStoet.nextSibling) secNav.insertBefore(secA, navStoet.nextSibling);
        else secNav.appendChild(secA);
      }

      var mobMenu = document.getElementById('mobile-menu');
      if (mobMenu && !mobMenu.querySelector('.menu-gofundme')) {
        var mobA = document.createElement('a');
        mobA.className = 'menu-gofundme';
        mobA.href = gfmHref;
        mobA.target = '_blank';
        mobA.rel = 'noopener noreferrer';
        mobA.setAttribute('data-no-i18n', '1');
        mobA.innerHTML = '<span>GoFundMe</span><span class="nl-gfm-menu-badge"></span>';
        var menuStoet = mobMenu.querySelector('.menu-stoet');
        if (menuStoet && menuStoet.nextSibling) mobMenu.insertBefore(mobA, menuStoet.nextSibling);
        else mobMenu.appendChild(mobA);
      }

      /* 3) Artikel-hoved (.article-meta .share-row) */
      var shareRow = document.querySelector('.article-meta .share-row');
      if (shareRow && !shareRow.querySelector('.nl-gfm-share')) {
        var sBtn = bygKnap('nl-gfm-knap--kompakt nl-gfm-share');
        shareRow.appendChild(sBtn);
      }

      /* 4) Forsidens højre spalte (.rail) lige under nyhedsbrevsboksen */
      var railNl = document.querySelector('.rail .nl-box');
      if (railNl && railNl.parentNode && !document.querySelector('.nl-gfm-rail-boks')) {
        var railDiv = document.createElement('div');
        railDiv.className = 'nl-gfm-rail-boks';
        railDiv.setAttribute('data-no-i18n', '1');
        var railLbl = document.createElement('span');
        railLbl.className = 'nl-gfm-rail-tekst';
        var rBtn = bygKnap('nl-gfm-knap--kompakt');
        railDiv.appendChild(railLbl);
        railDiv.appendChild(rBtn);
        if (railNl.nextSibling) railNl.parentNode.insertBefore(railDiv, railNl.nextSibling);
        else railNl.parentNode.appendChild(railDiv);
      }

      /* 5) Sidefod (<footer>) — både som lille knap i kolonnen og direkte link i footer-bottom */
      var footer = document.querySelector('footer.footer') || document.querySelector('footer');
      if (footer && !footer.querySelector('.nl-gfm-footer-wrap')) {
        var stoetFooterLink = footer.querySelector('a[data-i18n="nav-support"], a[data-i18n="footer-support"]');
        if (stoetFooterLink && stoetFooterLink.parentNode) {
          var fWrap = document.createElement('div');
          fWrap.className = 'nl-gfm-footer-wrap';
          fWrap.appendChild(bygKnap('nl-gfm-knap--moerk'));
          stoetFooterLink.parentNode.appendChild(fWrap);
        }
        var fbLinks = footer.querySelector('.footer-bottom > div:last-child');
        if (fbLinks && fbLinks.innerHTML.indexOf('gofundme.com') === -1) {
          fbLinks.insertAdjacentHTML(
            'beforeend',
            ' · <a href="' + gfmHref + '" target="_blank" rel="noopener noreferrer" data-no-i18n="1">GoFundMe</a>'
          );
        }
      }

      function opdaterGfmSprog() {
        var sp = sprogData();
        document.querySelectorAll('.nl-gfm-knap[data-no-i18n="1"]').forEach(function (el) {
          el.setAttribute('aria-label', sp.gfmAria);
          el.setAttribute('title', sp.gfmAria);
          var u = el.querySelector('.nl-gfm-under');
          if (u) u.textContent = sp.gfmUnder;
        });
        document.querySelectorAll('.nl-gfm-secnav').forEach(function (el) {
          el.setAttribute('aria-label', sp.gfmAria);
          el.setAttribute('title', sp.gfmAria);
        });
        var mb = document.querySelector('.menu-gofundme .nl-gfm-menu-badge');
        if (mb) mb.textContent = sp.gfmMenuSub;
        var rl = document.querySelector('.nl-gfm-rail-tekst');
        if (rl) rl.textContent = sp.gfmRail;
      }
      opdaterGfmSprog();
      document.addEventListener('nordlys:lang', opdaterGfmSprog);
    }

    monterGoFundMeKnapper();
    monterTipOsPostkasse();
  }

  if (document.body) monterFlydere();
  else document.addEventListener('DOMContentLoaded', monterFlydere, { once: true });
})();

