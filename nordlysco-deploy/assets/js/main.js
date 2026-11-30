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
    v.src = base + 'assets/js/vaekst.js?v=20261130a';
    v.setAttribute('data-cookieconsent', 'ignore');
    document.head.appendChild(v);
  }
  if (window.NORDLYS_VAEKST) { indlaesVaekst(); return; }
  var c = document.createElement('script');
  c.src = base + 'assets/js/vaekst-config.js?v=20261130a';
  c.setAttribute('data-cookieconsent', 'ignore');
  c.onload = indlaesVaekst;
  document.head.appendChild(c);
})();
