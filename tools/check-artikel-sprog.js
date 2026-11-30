#!/usr/bin/env node
/* Nordlys & Co. — sprogtjek for artikler (30.11.2026)
 ---------------------------------------------------------------------
 Kontrollerer, at sprogknapperne DA / SV / EN / NO faktisk kan virke på
 hver artikel i nordlysco-deploy/articles/:

   1. Siden har fire .lang-btn-knapper (da, sv, en, no).
   2. <article lang="…"> findes (oversaet-krop.js bruger den som kilde).
   3. Undersiden indlæser de fire sprogfiler i den rigtige rækkefølge,
      med sprogmodulet FØR i18n.js.
   4. Artiklen har titel (t), manchet (d) og kicker (k) i NORDLYS_INDHOLD
      for alle fire sprog — enten i indhold-i18n.js eller i et sprogmodul
      som sprog-2026-11-30.js.
   5. Artiklen har KURATERET brødtekst på SV, EN og NO i NORDLYS_KURATERET
      (nordlysco-deploy/assets/js/kurateret-<dato>.js), inkl. billedtekst og
      alt-tekst til hovedbilledet. Maskinoversættelse er ikke tilladt på en
      side, der går live: mangler der kurateret tekst, er det et HUL.

 Kør: node tools/check-artikel-sprog.js
 Exit 1 = mindst én artikel kan ikke skifte sprog rigtigt (deploy bør stoppe).
 --------------------------------------------------------------------- */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DEPLOY = path.join(ROOT, 'nordlysco-deploy');
const ARTIKLER = path.join(DEPLOY, 'articles');
const JS = path.join(DEPLOY, 'assets', 'js');

const SPROG = ['da', 'sv', 'en', 'no'];

/* --- minimal DOM-stub, så sprogfilerne kan indlæses uden browser --- */
function lavKontekst() {
  const el = {
    style: {}, classList: { toggle() {}, add() {}, remove() {} },
    setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
    append() {}, appendChild() {}, prepend() {}, before() {}, after() {}, remove() {},
    addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
    closest() { return null; }, matches() { return false; }, contains() { return false; },
    textContent: '', innerHTML: '', children: [], dataset: {}
  };
  const document = {
    readyState: 'complete',
    documentElement: { lang: 'da' },
    body: el,
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    createElement() { return Object.assign({}, el); },
    createTreeWalker() { return { nextNode() { return null; } }; },
    querySelector() { return null; }, querySelectorAll() { return []; },
    getElementById() { return null; }
  };
  const window = {
    document,
    localStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    sessionStorage: { getItem() { return null; }, setItem() {} },
    addEventListener() {}, removeEventListener() {},
    location: { pathname: '/articles/x.html', href: 'https://nordlysco.dk/' },
    navigator: { language: 'da' },
    matchMedia() { return { matches: false, addEventListener() {} }; },
    CustomEvent: function () {},
    setTimeout() {}, setInterval() {}, clearTimeout() {}
  };
  window.window = window;
  const ctx = { window, document, navigator: window.navigator, location: window.location,
    localStorage: window.localStorage, sessionStorage: window.sessionStorage,
    CustomEvent: window.CustomEvent, console, setTimeout() {}, setInterval() {},
    clearTimeout() {}, MutationObserver: function () { this.observe = () => {}; this.disconnect = () => {}; } };
  ctx.globalThis = ctx;
  return vm.createContext(ctx);
}

/* Sprogfilerne i den rækkefølge siden indlæser dem (uden i18n.js, der kun
   bruger opslagene, og uden oversaet-krop.js, der kræver en rigtig DOM). */
const SPROGFILER = [
  'indhold-i18n.js',
  'fraser-i18n.js',
  'sprog-tillaeg.js',
  'sprog-2026-11-30.js'
];

function indlaesSprog() {
  const ctx = lavKontekst();
  for (const fil of SPROGFILER) {
    const sti = path.join(JS, fil);
    if (!fs.existsSync(sti)) continue;
    try {
      vm.runInContext(fs.readFileSync(sti, 'utf8'), ctx, { filename: fil, timeout: 5000 });
    } catch (e) {
      console.log(`  (advarsel: kunne ikke køre ${fil}: ${e.message})`);
    }
  }
  /* Kurateringsmodulet ligger som UMD-fil; hent dataene direkte. */
  try {
    ctx.window.NORDLYS_KURATERET = require(path.join(JS, 'kurateret-2026-11-30.js'));
  } catch (e) {
    ctx.window.NORDLYS_KURATERET = null;
  }
  return ctx.window;
}

function main() {
  const fejl = [];
  const advarsler = [];

  if (!fs.existsSync(ARTIKLER)) {
    console.log('Ingen articles/-mappe — intet at tjekke.');
    return 0;
  }

  const win = indlaesSprog();
  const INDHOLD = win.NORDLYS_INDHOLD || {};

  const filer = fs.readdirSync(ARTIKLER).filter(f => f.endsWith('.html'));

  for (const fil of filer.sort()) {
    const html = fs.readFileSync(path.join(ARTIKLER, fil), 'utf8');
    if (!html.includes('<article')) continue; // ikke en artikelside

    const problemer = [];

    /* 1. Fire sprogknapper */
    const knapper = [...html.matchAll(/data-lang="([a-z]{2})"/g)].map(m => m[1]);
    const manglendeKnapper = SPROG.filter(s => !knapper.includes(s));
    if (manglendeKnapper.length) {
      problemer.push(`mangler sprogknap(per): ${manglendeKnapper.join(', ')}`);
    }

    /* 2. article lang */
    if (!/<article[^>]*\blang="[a-z]{2}"/.test(html)) {
      problemer.push('<article> mangler lang-attribut (brødteksten oversættes ikke)');
    }

    /* 3. Script-rækkefølge */
    const i18nPos = html.indexOf('assets/js/i18n.js');
    const modulPos = html.search(/assets\/js\/sprog-20\d\d-\d\d-\d\d\.js/);
    if (i18nPos === -1) {
      problemer.push('indlæser ikke assets/js/i18n.js (sprogknapperne har ingen funktion)');
    } else if (modulPos === -1) {
      problemer.push('indlæser intet sprogmodul (assets/js/sprog-ÅÅÅÅ-MM-DD.js)');
    } else if (modulPos > i18nPos) {
      problemer.push('sprogmodulet indlæses EFTER i18n.js — knapperne ser ikke opslagene');
    }
    if (!html.includes('assets/js/indhold-i18n.js')) {
      problemer.push('indlæser ikke indhold-i18n.js');
    }

    /* 4. Titel/manchet/kicker på alle fire sprog */
    const slug = fil.replace(/\.html$/, '');
    for (const s of SPROG) {
      const e = INDHOLD[s] && INDHOLD[s][slug];
      if (!e) { problemer.push(`ingen overskrift på ${s.toUpperCase()} (${slug})`); continue; }
      const mangler = ['t', 'd', 'k'].filter(k => !e[k] || !String(e[k]).trim());
      if (mangler.length) {
        problemer.push(`mangler ${mangler.join('/')} på ${s.toUpperCase()}`);
      }
    }

    /* 5. Kurateret brødtekst på SV/EN/NO — ingen huller */
    const KUR = win.NORDLYS_KURATERET;
    const KURATERET_SPROG = ['sv', 'en', 'no'];
    for (const s of KURATERET_SPROG) {
      const k = KUR && KUR[slug] && KUR[slug][s];
      if (!k) {
        problemer.push(`HUL: ingen kurateret brødtekst på ${s.toUpperCase()} (kør node tools/byg-kurateret.js)`);
        continue;
      }
      if (!k.bodyHtml || k.bodyHtml.trim().length < 200) {
        problemer.push(`HUL: kurateret brødtekst på ${s.toUpperCase()} er tom eller for kort`);
      }
      if (!k.heroCap) problemer.push(`HUL: mangler oversat billedtekst på ${s.toUpperCase()}`);
      if (!k.heroAlt) problemer.push(`HUL: mangler oversat alt-tekst på ${s.toUpperCase()}`);
      if (!k.note) problemer.push(`HUL: mangler note om redaktionel oversættelse på ${s.toUpperCase()} (note-${s}.txt)`);
      /* Et '> <' i bodyHtml betyder typisk en tom oversættelse et sted i teksten */
      if (/<(h2|h3|p|li)(\s[^>]*)?>\s*<\/(h2|h3|p|li)>/.test(k.bodyHtml)) {
        problemer.push(`HUL: tomt afsnit i kurateret brødtekst på ${s.toUpperCase()}`);
      }
    }

    /* Kurateret indhold skal følge med i samme fil som siden indlæser */
    if (!/assets\/js\/kurateret-\d{4}-\d{2}-\d{2}\.js/.test(html)) {
      problemer.push('indlæser ikke kurateringsmodulet (assets/js/kurateret-ÅÅÅÅ-MM-DD.js)');
    }

    if (problemer.length) fejl.push([fil, problemer]);

    /* Blødt tjek: kendte og ukendte slugs noteret, så listen er til at læse */
    if (!INDHOLD.da || !INDHOLD.da[slug]) advarsler.push(`${fil}: ukendt for sprogmodulet`);
  }

  if (advarsler.length) {
    console.log('Bemærkninger:');
    advarsler.forEach(a => console.log('  · ' + a));
  }

  if (fejl.length) {
    console.log(`\nSPROGTJEK FEJLEDE — ${fejl.length} artikel/artikler kan ikke skifte sprog korrekt:`);
    for (const [fil, problemer] of fejl) {
      console.log(`\n--- ${fil} ---`);
      problemer.forEach(p => console.log('  - ' + p));
    }
    console.log('\nEt HUL betyder, at siden ville blive vist maskinoversat — det må ikke gå live.');
    console.log('Se nordlysco-deploy/LOGBOG.md (posten 2026-11-30) for, hvordan det rettes.');
    return 1;
  }

  console.log(`SPROGTJEK OK — ${filer.length} artikelsider har DA/SV/EN/NO i knapper, opslag, indhold og kurateret brødtekst (ingen huller).`);
  return 0;
}

process.exit(main());
