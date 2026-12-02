/* Nordlys & Co. — automatisk fuld oversættelse af artikler på alle valgte sprog (v3, 14. nov. 2026).
   ---------------------------------------------------------------------
   Når sidens valgte sprog (DA / SV / EN / NO) adskiller sig fra artiklens
   originalsprog (<article lang="...">), oversættes hele artiklen automatisk
   med det samme — inkl. brødtekst, mellemrubrikker, faktabokse, tidslinjer,
   billedtekster, kortetiketter (SVG), kildeboks, tags og galleri-lightbox.
   Oversættelsen caches i hukommelsen + sessionStorage, så sprogskift frem og
   tilbage sker øjeblikkeligt (0 ms), og læseren kan altid skifte til
   originalteksten med ét klik.
   --------------------------------------------------------------------- */
"use strict";
(function () {
  const SPROGNAVN = {
    da: { da: "dansk", sv: "svensk", en: "engelsk", no: "norsk" },
    sv: { da: "danska", sv: "svenska", en: "engelska", no: "norska" },
    en: { da: "Danish", sv: "Swedish", en: "English", no: "Norwegian" },
    no: { da: "dansk", sv: "svensk", en: "engelsk", no: "norsk" }
  };
  const art = document.querySelector("article");
  const body = document.querySelector("article .article-body");
  if (!art || !body) return;
  const artLang = (art.getAttribute("lang") || "da").split("-")[0];
  const SEL = window.NORDLYS_MT_SEL ||
    "article .article-body, article .article-hero figcaption, article figure figcaption, article svg text, article .credit-box, article .medvirkende, article .kilde-note, article .ai-note, article .tags";
  const SPRING = "script,style,sup,code,.nordlys-mt,.nordlys-listen-prompt,.ssplayer_wrapper,.ssplayer_full,.gsp_full_player,.ss_loading_container,.ss_message_container,[data-no-mt],[lang]:not(html):not(article)" +
    (window.NORDLYS_ARTIKELLINK_SEL ? "," + window.NORDLYS_ARTIKELLINK_SEL : "");
  const GSP_SEL = ".ssplayer_full, .ssplayer_wrapper, .gsp_full_player, .ss_loading_container";
  const slug = (location.pathname.match(/\/articles\/([a-z0-9-]+)\.html/) || [])[1] || "art";

  let oversat = false, iArbejde = false, koersel = 0;
  const original = new Map();          /* tekstnode → oprindelig tekst */
  const origZoom = new Map();          /* a.zoomable → { tekst, kilde } */
  const origEngDisp = new Map();       /* .eng-summary → oprindelig display */
  const memCache = new Map();          /* cacheKey → Array<string> */
  const kurateret = (window.NORDLYS_KURATERET && window.NORDLYS_KURATERET[slug]) || null;
  let kurateretOrig = null;
  if (kurateret) laasKurateretOrig();

  function bevarGspeech(fn) {
    const gsp = Array.from(body.children).filter(el => el.matches && el.matches(GSP_SEL));
    gsp.forEach(el => el.remove());
    try { fn(); } finally {
      for (let i = gsp.length - 1; i >= 0; i--) body.prepend(gsp[i]);
    }
  }

  function laasKurateretOrig() {
    if (kurateretOrig) return;
    const hCap = art.querySelector(".article-hero figcaption");
    const hImg = art.querySelector(".article-hero img");
    const hZoom = art.querySelector(".article-hero a.zoomable");
    const cBox = art.querySelector(".credit-box");
    const klon = body.cloneNode(true);
    klon.querySelectorAll(GSP_SEL).forEach(el => el.remove());
    kurateretOrig = {
      heroCap: hCap ? hCap.innerHTML : null,
      heroAlt: hImg ? hImg.getAttribute("alt") : null,
      heroZoomT: hZoom ? hZoom.getAttribute("data-tekst") : null,
      heroZoomK: hZoom ? hZoom.getAttribute("data-kilde") : null,
      creditHtml: cBox ? cBox.innerHTML : null,
      bodyHtml: klon.innerHTML
    };
  }

  function genopretKurateret() {
    if (!kurateretOrig) return;
    const hCap = art.querySelector(".article-hero figcaption");
    const hImg = art.querySelector(".article-hero img");
    const hZoom = art.querySelector(".article-hero a.zoomable");
    const cBox = art.querySelector(".credit-box");
    if (hCap && kurateretOrig.heroCap !== null) hCap.innerHTML = kurateretOrig.heroCap;
    if (hImg && kurateretOrig.heroAlt !== null) hImg.setAttribute("alt", kurateretOrig.heroAlt);
    if (hZoom) {
      if (kurateretOrig.heroZoomT !== null) hZoom.setAttribute("data-tekst", kurateretOrig.heroZoomT);
      if (kurateretOrig.heroZoomK !== null) hZoom.setAttribute("data-kilde", kurateretOrig.heroZoomK);
    }
    if (cBox && kurateretOrig.creditHtml !== null) cBox.innerHTML = kurateretOrig.creditHtml;
    if (kurateretOrig.bodyHtml !== null) bevarGspeech(() => {
      if (body.innerHTML !== kurateretOrig.bodyHtml) body.innerHTML = kurateretOrig.bodyHtml;
    });
    if (window.nordlysApplyIndhold) window.nordlysApplyIndhold(uiLang());
  }

  function anvendKurateret(k) {
    laasKurateretOrig();
    const hCap = art.querySelector(".article-hero figcaption");
    const hImg = art.querySelector(".article-hero img");
    const hZoom = art.querySelector(".article-hero a.zoomable");
    const cBox = art.querySelector(".credit-box");
    if (hCap && k.heroCap) hCap.innerHTML = k.heroCap;
    if (hImg && k.heroAlt) hImg.setAttribute("alt", k.heroAlt);
    if (hZoom && k.heroZoom) {
      if (k.heroZoom.tekst) hZoom.setAttribute("data-tekst", k.heroZoom.tekst);
      if (k.heroZoom.kilde) hZoom.setAttribute("data-kilde", k.heroZoom.kilde);
    }
    if (cBox && k.creditHtml) cBox.innerHTML = k.creditHtml;
    if (k.bodyHtml) bevarGspeech(() => { body.innerHTML = k.bodyHtml; });
    if (window.nordlysApplyIndhold) window.nordlysApplyIndhold(uiLang());
    skjulEngBox(uiLang() !== "en");
    oversat = true;
  }

  const uiLang = () => window.nordlysLang || "da";
  const T = k => (window.nordlysT ? window.nordlysT(k) : k);
  const navn = (kode, ui) => (SPROGNAVN[ui] || SPROGNAVN.da)[kode] || kode;
  const KODE = k => (k === "nb" ? "no" : k);

  function hashLinjer(arr) {
    let h = 2166136261 >>> 0;
    const s = arr.length + ":" + (arr[0] || "").slice(0, 40) + ":" + (arr[arr.length - 1] || "").slice(0, 40);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return arr.length + "_" + h.toString(36);
  }

  function laesCache(key, len) {
    if (memCache.has(key)) {
      const a = memCache.get(key);
      if (Array.isArray(a) && a.length === len) return a;
    }
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const a = JSON.parse(raw);
      if (Array.isArray(a) && a.length === len) {
        memCache.set(key, a);
        return a;
      }
    } catch (_) {}
    return null;
  }

  function gemCache(key, arr) {
    memCache.set(key, arr);
    try { sessionStorage.setItem(key, JSON.stringify(arr)); } catch (_) {}
  }

  function skjulEngBox(skjul) {
    art.querySelectorAll("aside.eng-summary").forEach(el => {
      if (skjul) {
        if (!origEngDisp.has(el)) origEngDisp.set(el, el.style.display || "");
        el.style.display = "none";
      } else if (origEngDisp.has(el)) {
        el.style.display = origEngDisp.get(el);
      }
    });
  }

  function visOriginal() {
    koersel++;
    iArbejde = false;
    original.forEach((tekst, n) => { if (n.textContent !== tekst) n.textContent = tekst; });
    original.clear();
    origZoom.forEach((v, el) => {
      if (v.tekst !== null) el.setAttribute("data-tekst", v.tekst);
      if (v.kilde !== null) el.setAttribute("data-kilde", v.kilde);
    });
    origZoom.clear();
    genopretKurateret();
    skjulEngBox(false);
    oversat = false;
  }

  function tekstNoder() {
    const roedder = [...document.querySelectorAll(SEL)].filter((r, i, a) => !a.some(o => o !== r && o.contains(r)));
    const ud = [];
    roedder.forEach(rod => {
      const w = document.createTreeWalker(rod, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = w.nextNode())) {
        const p = n.parentElement;
        if (!p || p.closest(SPRING)) continue;
        if (!/[A-Za-zÀ-ÿ]{2}/.test(n.textContent)) continue;
        ud.push(n);
      }
    });
    return ud;
  }

  function zoomPoster() {
    const ud = [];
    art.querySelectorAll("a.zoomable").forEach(el => {
      if (!origZoom.has(el)) {
        origZoom.set(el, { tekst: el.getAttribute("data-tekst"), kilde: el.getAttribute("data-kilde") });
      }
      const orig = origZoom.get(el);
      if (orig.tekst && /[A-Za-zÀ-ÿ]{2}/.test(orig.tekst)) ud.push({ el, attr: "data-tekst", orig: orig.tekst });
      if (orig.kilde && /[A-Za-zÀ-ÿ]{2}/.test(orig.kilde)) ud.push({ el, attr: "data-kilde", orig: orig.kilde });
    });
    return ud;
  }

  async function gtx(linjer, tgt) {
    const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=" + KODE(artLang) +
      "&tl=" + KODE(tgt) + "&dt=t&q=" + encodeURIComponent(linjer.join("\n"));
    const r = await fetch(url);
    if (!r.ok) throw new Error("gtx " + r.status);
    const j = await r.json();
    const ud = (j[0] || []).map(s => s[0] || "").join("").split("\n");
    if (ud.length !== linjer.length) throw new Error("gtx linjetal");
    return ud;
  }

  async function bundt(linjer, tgt) {
    try { return await gtx(linjer, tgt); }
    catch (_) {
      const ud = [];
      for (const l of linjer) ud.push((await gtx([l], tgt))[0]);
      return ud;
    }
  }

  function anvendOversat(noder, zPoster, oversatte, tgt, btn, note) {
    noder.forEach((n, idx) => {
      const o = original.get(n) || "";
      const tr = oversatte[idx];
      if (tr) n.textContent = o.match(/^\s*/)[0] + tr.trim() + o.match(/\s*$/)[0];
    });
    zPoster.forEach((zp, idx) => {
      const tr = oversatte[noder.length + idx];
      if (tr) zp.el.setAttribute(zp.attr, tr.trim());
    });
    skjulEngBox(tgt !== "en");
    oversat = true;
    if (note) note.textContent = T("mt-note").replace("%SRC%", navn(artLang, tgt));
    if (btn) { btn.disabled = false; btn.setAttribute("data-i18n", "mt-back"); btn.textContent = T("mt-back"); }
  }

  async function oversaet(btn, note) {
    const tgt = uiLang();
    if (tgt === artLang) return;

    const noder = tekstNoder();
    noder.forEach(n => { if (!original.has(n)) original.set(n, n.textContent); });
    const zPoster = zoomPoster();
    const kildeLinjer = noder.map(n => (original.get(n) || "").replace(/\s+/g, " ").trim())
      .concat(zPoster.map(z => z.orig.replace(/\s+/g, " ").trim()));
    if (!kildeLinjer.length) return;

    const cKey = "nordlys_mt_v3:" + slug + ":" + tgt + ":" + hashLinjer(kildeLinjer);
    const fraCache = laesCache(cKey, kildeLinjer.length);
    if (fraCache) {
      anvendOversat(noder, zPoster, fraCache, tgt, btn, note);
      return;
    }

    iArbejde = true;
    const min = ++koersel;
    window.__nordlysMtPending = (window.__nordlysMtPending || 0) + 1;
    if (btn) { btn.disabled = true; btn.textContent = T("mt-working"); }
    try {
      const bundter = [];
      let nu = [], tegn = 0;
      kildeLinjer.forEach((t, idx) => {
        if (nu.length && (tegn + t.length > 1800 || nu.length >= 55)) { bundter.push(nu); nu = []; tegn = 0; }
        nu.push({ idx, t });
        tegn += t.length;
      });
      if (nu.length) bundter.push(nu);

      const resultat = new Array(kildeLinjer.length);
      let faerdige = 0, naeste = 0;
      const arbejder = async () => {
        while (naeste < bundter.length) {
          const b = bundter[naeste++];
          const ud = await bundt(b.map(x => x.t), tgt);
          if (min !== koersel) return;
          b.forEach((x, i) => {
            resultat[x.idx] = ud[i] || x.t;
            if (x.idx < noder.length) {
              const n = noder[x.idx];
              const o = original.get(n) || "";
              if (ud[i]) n.textContent = o.match(/^\s*/)[0] + ud[i].trim() + o.match(/\s*$/)[0];
            } else {
              const zp = zPoster[x.idx - noder.length];
              if (zp && ud[i]) zp.el.setAttribute(zp.attr, ud[i].trim());
            }
          });
          faerdige++;
          if (btn) btn.textContent = T("mt-working") + " " + Math.round(100 * faerdige / bundter.length) + " %";
        }
      };
      await Promise.all([arbejder(), arbejder(), arbejder(), arbejder(), arbejder(), arbejder()]);
      if (min !== koersel) return;
      gemCache(cKey, resultat);
      anvendOversat(noder, zPoster, resultat, tgt, btn, note);
    } catch (_) {
      if (min === koersel) {
        visOriginal();
        if (note) note.textContent = T("mt-fail");
        if (btn) { btn.setAttribute("data-i18n", "mt-btn"); btn.textContent = T("mt-btn"); }
      }
    } finally {
      if (btn && min === koersel) btn.disabled = false;
      if (min === koersel) iArbejde = false;
      window.__nordlysMtPending = Math.max(0, (window.__nordlysMtPending || 1) - 1);
    }
  }

  function bygOgOversaet() {
    document.querySelectorAll(".nordlys-mt").forEach(e => e.remove());
    const lang = uiLang();
    if (lang === artLang) return;
    if (kurateret && kurateret[lang]) {
      anvendKurateret(kurateret[lang]);
      return;
    }
    const wrap = document.createElement("div");
    wrap.className = "nordlys-mt";
    wrap.setAttribute("style", "margin:0 auto 1.1rem;padding:.7rem .95rem;border:1px solid #d8c78a;border-radius:.45rem;background:#fdf8e8;font:13.5px/1.45 var(--sans,Arial,sans-serif);max-width:100%;box-sizing:border-box;color:#4a3f18;display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap");
    const note = document.createElement("span");
    note.style.cssText = "font-size:12.5px;color:#5c4e20";
    note.textContent = T("mt-lead").replace("%SRC%", navn(artLang, lang)).replace("%TGT%", navn(lang, lang));
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("style", "background:#102d41;color:#fff;border:0;border-radius:.35rem;padding:.45rem .85rem;font-size:12.5px;font-weight:700;cursor:pointer;max-width:100%");
    btn.setAttribute("data-i18n", "mt-btn"); btn.textContent = T("mt-btn");
    wrap.append(note, btn);
    (document.querySelector(".nordlys-listen-prompt") || body).before(wrap);
    btn.addEventListener("click", () => {
      if (oversat) {
        visOriginal();
        btn.setAttribute("data-i18n", "mt-btn"); btn.textContent = T("mt-btn");
        note.textContent = T("mt-lead").replace("%SRC%", navn(artLang, uiLang())).replace("%TGT%", navn(uiLang(), uiLang()));
        return;
      }
      oversaet(btn, note);
    });
    /* Automatisk oversættelse af hele artiklen straks ved valg af sprog */
    oversaet(btn, note);
  }

  bygOgOversaet();
  document.addEventListener("nordlys:lang", () => { visOriginal(); bygOgOversaet(); });
})();
