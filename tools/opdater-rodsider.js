#!/usr/bin/env node
/* Nordlys & Co. — Opdaterer index.html, privacy.html, about.html, contact.html
   samt de statiske emnesider (emne-udland.html, emne-samfund.html, emne-klima-energi.html)
   ud fra live-serverens snapshots med:
     · Komplet Open Graph, Twitter Card & Schema.org JSON-LD (WebSite SearchAction, sameAs LinkedIn m.m.)
     · Opdateret statisk forside (top 10 nyeste historier fra meta-artikler.js) + ticker
     · Opdaterede statiske emnesider (.emne-liste nyeste først + korrekt emne-tal)
     · Sprogmoduler (sprog-2026-11-30.js + sprog-mirakler-2026.js) og cache-bump (?v=20261130c) */
"use strict";

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const DEPLOY = path.join(ROOT, "nordlysco-deploy");
const V = "20261204a";

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(DEPLOY, "assets/js/meta-artikler.js"), "utf8"), sandbox);
const META = sandbox.window.NORDLYS_META;

function gitShow(refPath) {
  return execSync(`git show ${refPath}`, { cwd: ROOT, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 });
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function imgSrc(a) {
  const b = String(a.billede || "").replace(/^\/+/, "");
  return b.startsWith("assets/img/") ? b : "assets/img/" + b;
}

function datoLang(iso) {
  const m = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];
  const d = new Date(String(iso || "") + "T12:00:00");
  return isNaN(d) ? "" : `${d.getDate()}. ${m[d.getMonth()]} ${d.getFullYear()}`;
}

function datoKort(iso) {
  const m = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
  const d = new Date(String(iso || "") + "T12:00:00");
  return isNaN(d) ? "" : `${d.getDate()}. ${m[d.getMonth()]} ${d.getFullYear()}`;
}

function datoKortPunktum(iso) {
  const m = ["jan.", "feb.", "mar.", "apr.", "maj", "jun.", "jul.", "aug.", "sep.", "okt.", "nov.", "dec."];
  const d = new Date(String(iso || "") + "T12:00:00");
  return isNaN(d) ? "" : `${d.getDate()}. ${m[d.getMonth()]} ${d.getFullYear()}`;
}

/* Sortér og vælg de 10 nyeste unikke historier + fast daglig Solstråle-rotation (nr. 2 <-> nr. 4) */
const sorted = META.map((a, idx) => Object.assign({ _idx: idx }, a)).sort((x, y) => {
  const dx = String(x.dato || "") + "T" + String(x.tid || "00:00");
  const dy = String(y.dato || "") + "T" + String(y.tid || "00:00");
  if (dx !== dy) return dy < dx ? -1 : 1;
  return x._idx - y._idx;
});

const solIdx = sorted.findIndex(a => a && a.solstraale);
if (solIdx >= 0 && sorted.length >= 2) {
  const [solArt] = sorted.splice(solIdx, 1);
  const cphParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Copenhagen",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date()).split("-");
  const idagUtc = Date.UTC(Number(cphParts[0]), Number(cphParts[1]) - 1, Number(cphParts[2]));
  const startUtc = Date.UTC(2026, 10, 30);
  const dageSidenStart = Math.max(0, Math.round((idagUtc - startUtc) / 86400000));
  const maalIndeks = dageSidenStart % 2 === 0 ? 1 : 3;
  sorted.splice(Math.min(maalIndeks, sorted.length), 0, solArt);
}

const top10 = [];
const usedUrl = new Set();
const usedImg = new Set();
for (const c of sorted) {
  if (top10.length >= 10) break;
  if (!c.url || !c.titel || usedUrl.has(c.url) || (c.billede && usedImg.has(c.billede))) continue;
  usedUrl.add(c.url);
  if (c.billede) usedImg.add(c.billede);
  top10.push(c);
}

const tickerItems = top10.slice(0, 5).map(a => `    <a href="${esc(a.url)}">${esc(a.titel)}</a>`).join("\n");

const ORG_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "NewsMediaOrganization",
  "name": "Nordlys & Co.",
  "url": "https://nordlysco.dk",
  "logo": `https://nordlysco.dk/assets/img/icon-512.png?v=${V}`,
  "description": "Uafhængige nordiske nyheder og analyser om politik, samfund, retsstat, teknologi og klima.",
  "sameAs": [
    "https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449",
    "https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder"
  ],
  "publishingPrinciples": "https://nordlysco.dk/standards.html",
  "ethicsPolicy": "https://nordlysco.dk/standards.html",
  "masthead": "https://nordlysco.dk/about.html",
  "founder": {
    "@type": "Person",
    "name": "Jonas Håkansson",
    "jobTitle": "Ansvarshavende redaktør",
    "url": "https://nordlysco.dk/about.html#masthead",
    "sameAs": ["https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449"]
  },
  "address": { "@type": "PostalAddress", "addressLocality": "København", "postalCode": "1432", "addressCountry": "DK" },
  "contactPoint": { "@type": "ContactPoint", "contactType": "editorial", "email": "news@nordlysco.dk", "availableLanguage": ["da", "sv", "en", "no"] }
});

const WEBSITE_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Nordlys & Co.",
  "alternateName": "The Nordlys Dispatch",
  "url": "https://nordlysco.dk/",
  "inLanguage": ["da-DK", "sv-SE", "en-GB", "nb-NO"],
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://nordlysco.dk/?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
});

function cleanCloudflareArtifacts(html) {
  return html
    .replace(/\s+type="[0-9a-f]+-text\/javascript"/gi, "")
    .replace(/<script[^>]*src="\/cdn-cgi\/scripts\/[^"]+"[^>]*><\/script>/gi, "")
    .replace(/<a href="\/cdn-cgi\/l\/email-protection[^"]*"([^>]*)><span class="__cf_email__"[^>]*>\[email&#160;protected\]<\/span><\/a>/gi, '<a href="mailto:info@nordlysco.dk"$1>info@nordlysco.dk</a>');
}

function upgradeScriptsAndTicker(html) {
  html = cleanCloudflareArtifacts(html);
  html = html.replace(
    /<div class="ticker-track" id="ticker-track">[\s\S]*?<\/div><\/div>/,
    `<div class="ticker-track" id="ticker-track">\n${tickerItems}\n  </div></div>`
  );
  html = html.replace(/href="assets\/css\/(styles|broadsheet)\.css(?:\?v=[^"]*)?"/g, `href="assets/css/$1.css?v=${V}"`);
  html = html.replace(
    /src="(\.\.\/)?assets\/js\/(kilder|samtykke|indhold-i18n|fraser-i18n|sprog-tillaeg|main|meta-artikler|articles-index|edition-data|edition-nav|emner|forside-prioritering|vaekst-config|vaekst|gspeech-aktiver|i18n|oversaet-krop)\.js(?:\?v=[^"]*)?"/g,
    `src="$1assets/js/$2.js?v=${V}"`
  );
  /* Sørg for at edition-nav.js altid har data-cookieconsent="ignore", så swipe virker før cookie-valg */
  html = html.replace(
    /<script(?![^>]*data-cookieconsent)([^>]*src="assets\/js\/edition-nav\.js[^"]*"><\/script>)/g,
    `<script data-cookieconsent="ignore"$1`
  );

  /* Indsæt sprog-2026-11-30.js, sprog-mirakler-2026.js og sprog-2026-12-02.js efter fraser-i18n.js og før i18n.js */
  html = html.replace(/\n?<script[^>]*src="assets\/js\/sprog-(?:2026-11-30|mirakler-2026|2026-12-02)\.js\?v=[^"]*"><\/script>/g, "");
  html = html.replace(
    /(<script[^>]*src="assets\/js\/fraser-i18n\.js\?v=[^"]*"><\/script>)/,
    `$1\n<script charset="utf-8" data-cookieconsent="ignore" src="assets/js/sprog-2026-11-30.js?v=${V}"></script>\n<script charset="utf-8" data-cookieconsent="ignore" src="assets/js/sprog-mirakler-2026.js?v=${V}"></script>\n<script charset="utf-8" data-cookieconsent="ignore" src="assets/js/sprog-2026-12-02.js?v=${V}"></script>`
  );

  if (!html.includes("assets/js/vaekst.js")) {
    html = html.replace(
      new RegExp(`(<script[^>]*src="assets/js/main\\.js\\?v=${V}"><\\/script>)`),
      `<script data-cookieconsent="ignore" src="assets/js/vaekst-config.js?v=${V}"></script>\n$1\n<script data-cookieconsent="ignore" src="assets/js/vaekst.js?v=${V}"></script>`
    );
  }
  return html;
}

function upgradeCommonHeadAndScripts(html, { ogTitle, ogDesc, ogUrl }) {
  html = cleanCloudflareArtifacts(html);
  html = html.replace(
    /<meta property="og:type"[\s\S]*?<\/script>/,
    `<meta property="og:type" content="website">\n` +
    `<meta property="og:site_name" content="Nordlys &amp; Co.">\n` +
    `<meta property="og:locale" content="da_DK">\n` +
    `<meta property="og:locale:alternate" content="sv_SE">\n` +
    `<meta property="og:locale:alternate" content="en_GB">\n` +
    `<meta property="og:locale:alternate" content="nb_NO">\n` +
    `<meta property="og:title" content="${esc(ogTitle)}">\n` +
    `<meta property="og:description" content="${esc(ogDesc)}">\n` +
    `<meta property="og:image" content="https://nordlysco.dk/assets/img/nordlys-share-2026.jpg?v=${V}">\n` +
    `<meta property="og:image:width" content="1200">\n` +
    `<meta property="og:image:height" content="630">\n` +
    `<meta property="og:image:alt" content="Nordlys &amp; Co. — Uafhængige nordiske nyheder">\n` +
    `<meta property="og:url" content="${esc(ogUrl)}">\n` +
    `<meta name="twitter:card" content="summary_large_image">\n` +
    `<meta name="twitter:title" content="${esc(ogTitle)}">\n` +
    `<meta name="twitter:description" content="${esc(ogDesc)}">\n` +
    `<meta name="twitter:image" content="https://nordlysco.dk/assets/img/nordlys-share-2026.jpg?v=${V}">\n` +
    `<meta name="twitter:image:alt" content="Nordlys &amp; Co. — Uafhængige nordiske nyheder">\n` +
    `<link rel="alternate" type="application/rss+xml" title="The Nordlys Dispatch — RSS" href="rss.xml">\n` +
    `<script type="application/ld+json">\n${ORG_LD}\n</script>` +
    (ogUrl === "https://nordlysco.dk/" ? `\n<script type="application/ld+json">\n${WEBSITE_LD}\n</script>` : "")
  );

  html = html.replace(/\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="[^"]*">/g, "");
  return upgradeScriptsAndTicker(html);
}

/* ---------- 1. index.html ---------- */
let indexHtml = fs.existsSync(path.join(DEPLOY, "index.html"))
  ? fs.readFileSync(path.join(DEPLOY, "index.html"), "utf8")
  : gitShow("origin/site-snapshot-live:index.html");
indexHtml = upgradeCommonHeadAndScripts(indexHtml, {
  ogTitle: "Nordlys & Co. — Uafhængige nordiske nyheder | Samfund, AI, Erhverv & Klima",
  ogDesc: "Uafhængig journalistik om dansk samfund, politik, AI, erhverv og klima — rapporteret fra København. The Nordlys Dispatch: de fem vigtigste historier i din indbakke kl. 07:30.",
  ogUrl: "https://nordlysco.dk/"
});

const h1Art = top10[0];
const topStoryHtml =
  `    <article class="top-story">\n` +
  `      <a class="top-story-media" href="${esc(h1Art.url)}" tabindex="-1"><img src="${esc(imgSrc(h1Art))}" alt="${esc(h1Art.alt)}" fetchpriority="high"></a>\n` +
  `      <div class="top-story-content">\n` +
  `        <span class="kicker">${esc(h1Art.kategori)}</span>\n` +
  `        <h1><a href="${esc(h1Art.url)}">${esc(h1Art.titel)}</a></h1>\n` +
  `        <p>${esc(h1Art.manchet)}</p>\n` +
  `        <div class="byline">Af <strong>${esc(h1Art.forfatter || "Jonas Håkansson")}</strong> &middot; ${esc(h1Art.kategori)} &middot; ${esc(datoLang(h1Art.dato))} &middot; ${h1Art.min} min læsning</div>\n` +
  `      </div>\n` +
  `    </article>`;

const stripCardsHtml = top10.slice(1).map((a, idx) => {
  const slot = idx + 2;
  return (
    `      <a class="card" href="${esc(a.url)}">\n` +
    `        <div class="card-thumb"><span class="slot-num">${slot}</span><img src="${esc(imgSrc(a))}" alt="${esc(a.alt)}" loading="lazy"></div>\n` +
    `        <div class="card-body"><span class="kicker">${esc(a.kategori)}</span>\n` +
    `          <h3>${esc(a.titel)}</h3>\n` +
    `          <p>${esc(a.manchet)}</p>\n` +
    `          <div class="card-meta">${esc(a.forfatter || "Jonas Håkansson")} &middot; ${esc(datoKort(a.dato))} &middot; ${a.min} min</div>\n` +
    `        </div>\n` +
    `      </a>`
  );
}).join("\n");

indexHtml = indexHtml.replace(
  /    <article class="top-story">[\s\S]*?<\/div>\n\n    <div class="section-header" id="historie">/,
  `${topStoryHtml}\n\n    <div class="story-strip">\n${stripCardsHtml}\n    </div>\n\n    <div class="section-header" id="historie">`
);

indexHtml = indexHtml.replace(/\n?<script[^>]*src="assets\/js\/forside-(?:annoncer|maskine)\.js\?v=[^"]*"><\/script>/g, "");
indexHtml = indexHtml.replace(
  /(<script[^>]*src="assets\/js\/forside-prioritering\.js\?v=[^"]*"><\/script>)/,
  `$1\n<script charset="utf-8" data-cookieconsent="ignore" src="assets/js/forside-annoncer.js?v=${V}"></script>\n<script charset="utf-8" data-cookieconsent="ignore" src="assets/js/forside-maskine.js?v=${V}"></script>`
);

fs.writeFileSync(path.join(DEPLOY, "index.html"), indexHtml, "utf8");

/* ---------- 2. privacy.html ---------- */
let privHtml = fs.readFileSync(path.join(DEPLOY, "privacy.html"), "utf8");
privHtml = upgradeCommonHeadAndScripts(privHtml, {
  ogTitle: "Privatliv, Cookies & GDPR — Nordlys & Co.",
  ogDesc: "Sådan behandler Nordlys & Co. personoplysninger, nyhedsbrevstilmeldinger, Google Consent Mode v2 og annoncer.",
  ogUrl: "https://nordlysco.dk/privacy.html"
});
privHtml = privHtml.replace("Senest opdateret 9. november 2026.", "Senest opdateret 30. november 2026.");
if (!privHtml.includes("Google Consent Mode v2")) {
  privHtml = privHtml.replace(
    "  <h2>Cookies</h2>\n  <p>Strengt nødvendige: samtykkehukommelse. Funktionelle (kun med samtykke): indlejrede visninger/medier. Statistik: cookiefri eller samtykkebaseret. Annoncering: ingen sporing på tværs af sites uden udtrykkeligt samtykke.</p>",
    "  <h2>Cookies, Google AdSense &amp; samtykke (Consent Mode v2)</h2>\n" +
    "  <p>Strengt nødvendige: samtykkehukommelse. Funktionelle (kun med samtykke): indlejrede visninger/medier. Statistik: cookiefri eller samtykkebaseret. Annoncering: ingen sporing på tværs af sites uden udtrykkeligt samtykke.</p>\n" +
    "  <p>Vi benytter Google AdSense til at vise tydeligt mærkede annoncer. Via Google Consent Mode v2 er lagring til annoncering og statistik som udgangspunkt afvist, indtil du aktivt vælger at acceptere alle cookies. Siger du nej tak (kun nødvendige), anmodes der kun om kontekstuelle, ikke-personaliserede annoncer uden profilering. Læs mere om, hvordan Google behandler data på partnersider: <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" rel=\"noopener noreferrer\">Googles partnerpolitik</a>.</p>\n" +
    "  <p><button type=\"button\" class=\"btn btn-aurora\" onclick=\"if(window.nordlysAabnSamtykke)window.nordlysAabnSamtykke()\">Ændr dit cookievalg</button></p>"
  );
}
privHtml = privHtml.replace(/src="assets\/js\/fraser\/privacy\.js\?v=[^"]*"/, `src="assets/js/fraser/privacy.js?v=${V}"`);
fs.writeFileSync(path.join(DEPLOY, "privacy.html"), privHtml, "utf8");

/* ---------- 3. about.html ---------- */
let aboutHtml = fs.readFileSync(path.join(DEPLOY, "about.html"), "utf8");
aboutHtml = upgradeCommonHeadAndScripts(aboutHtml, {
  ogTitle: "Om Nordlys & Co. — redaktion, mission og uafhængighed",
  ogDesc: "Hvem står bag Nordlys & Co.: mission, redaktion, redaktionel uafhængighed og finansieringsmodel.",
  ogUrl: "https://nordlysco.dk/about.html"
});
if (!aboutHtml.includes("Jonas Håkansson på LinkedIn")) {
  aboutHtml = aboutHtml.replace(
    "Nyhedstips, rettelser og genmæle: <a href=\"mailto:news@nordlysco.dk\">news@nordlysco.dk</a> (viderestilles til redaktøren) · <a href=\"contact.html\">Kontaktsiden</a>",
    "Nyhedstips, rettelser og genmæle: <a href=\"mailto:news@nordlysco.dk\">news@nordlysco.dk</a> (viderestilles til redaktøren) · <a href=\"contact.html\">Kontaktsiden</a> · <a href=\"https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449\" target=\"_blank\" rel=\"noopener noreferrer\">Jonas Håkansson på LinkedIn</a>"
  );
}
aboutHtml = aboutHtml.replace(/src="assets\/js\/fraser\/about\.js\?v=[^"]*"/, `src="assets/js/fraser/about.js?v=${V}"`);
fs.writeFileSync(path.join(DEPLOY, "about.html"), aboutHtml, "utf8");

/* ---------- 4. contact.html ---------- */
let contactHtml = fs.readFileSync(path.join(DEPLOY, "contact.html"), "utf8");
contactHtml = upgradeCommonHeadAndScripts(contactHtml, {
  ogTitle: "Kontakt Nordlys & Co. — redaktion, tips og annoncering",
  ogDesc: "Kontakt Nordlys & Co. i København med nyhedstips, rettelser, samarbejde eller annonceforespørgsler.",
  ogUrl: "https://nordlysco.dk/contact.html"
});
if (!contactHtml.includes("Alle genveje (/bio)")) {
  contactHtml = contactHtml.replace(
    "<p class=\"nl-fine\" style=\"color:#8a8577\">CVR: 39115131 · Jonas Håkansson — Nordlys &amp; Co.</p>",
    "<p style=\"font-size:.86rem;margin-top:.45rem\"><a href=\"https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449\" target=\"_blank\" rel=\"noopener noreferrer\">Følg Jonas Håkansson på LinkedIn →</a> · <a href=\"bio.html\">Alle genveje (/bio)</a></p>\n      <p class=\"nl-fine\" style=\"color:#8a8577\">CVR: 39115131 · Jonas Håkansson — Nordlys &amp; Co.</p>"
  );
}
contactHtml = contactHtml.replace(/src="assets\/js\/fraser\/contact\.js\?v=[^"]*"/, `src="assets/js/fraser/contact.js?v=${V}"`);
fs.writeFileSync(path.join(DEPLOY, "contact.html"), contactHtml, "utf8");

/* ---------- 5. Statiske emnesider (emne-udland, emne-samfund, emne-klima-energi) ---------- */
function bygEmneKort(a) {
  return (
    `<article class="card">\n` +
    `  <a class="card-thumb" href="${esc(a.url)}" aria-hidden="true" tabindex="-1"><img src="${esc(imgSrc(a))}" alt="${esc(a.alt)}" loading="lazy" width="800" height="450"></a>\n` +
    `  <div class="card-body">\n` +
    `    <div class="card-meta"><span>${esc(a.kategori)}</span><span>${esc(datoKortPunktum(a.dato))}</span><span>${a.min} min</span></div>\n` +
    `    <h3><a href="${esc(a.url)}">${esc(a.titel)}</a></h3>\n` +
    `    <p>${esc(a.manchet)}</p>\n` +
    `  </div>\n` +
    `</article>`
  );
}

for (const [fil, emneKey, gitRef] of [
  ["emne-udland.html", "udland", "origin/site-snapshot-live:emne-udland.html"],
  ["emne-samfund.html", "samfund", "origin/site-snapshot-live:emne-samfund.html"],
  ["emne-klima-energi.html", "klima-energi", "origin/site-snapshot-live:emne-klima-energi.html"],
  ["emne-kronik-debat.html", "kronik-debat", "origin/site-snapshot-articles:emne-kronik-debat.html"]
]) {
  let emneHtml = fs.existsSync(path.join(DEPLOY, fil))
    ? fs.readFileSync(path.join(DEPLOY, fil), "utf8")
    : gitShow(gitRef);
  emneHtml = upgradeScriptsAndTicker(emneHtml);
  /* Ensret engelske anførselstegn i evt. ældre manchetter på emne-klima-energi.html så _korrektur.py består */
  emneHtml = emneHtml.replace(/&#x27;/g, "’");

  /* Find hvilke nye artikler fra sorted (fra 2026-11-26 og frem) med emneKey der endnu ikke står på siden */
  const nyeKort = sorted
    .filter(a => Array.isArray(a.emner) && a.emner.includes(emneKey) && !emneHtml.includes(`href="${a.url}"`))
    .map(bygEmneKort)
    .join("\n");

  if (nyeKort) {
    emneHtml = emneHtml.replace('<div class="emne-liste">\n', `<div class="emne-liste">\n${nyeKort}\n`);
  }

  /* Tæl faktisk antal kort i .emne-liste og opdatér <p class="emne-tal"> */
  const listeMatch = emneHtml.match(/<div class="emne-liste">([\s\S]*?)<\/div>\s*<p class="emne-fod">/);
  if (listeMatch) {
    const antal = (listeMatch[1].match(/href="articles\/[^"]+"/g) || [])
      .filter((v, i, arr) => arr.indexOf(v) === i).length;
    emneHtml = emneHtml.replace(
      /<p class="emne-tal">[^<]*<\/p>/,
      `<p class="emne-tal">${antal} ${antal === 1 ? "artikel" : "artikler"} · nyeste først</p>`
    );
  }

  fs.writeFileSync(path.join(DEPLOY, fil), emneHtml, "utf8");
}

/* ---------- 6. Synkronisér ?v= på alle øvrige HTML-filer i nordlysco-deploy/ ---------- */
for (const dir of [DEPLOY, path.join(DEPLOY, "articles")]) {
  if (!fs.existsSync(dir)) continue;
  for (const fn of fs.readdirSync(dir)) {
    if (!fn.endsWith(".html")) continue;
    const fp = path.join(dir, fn);
    const orig = fs.readFileSync(fp, "utf8");
    const next = orig
      .replace(/href="(\.\.\/)?assets\/css\/(styles|broadsheet)\.css\?v=[^"]*"/g, `href="$1assets/css/$2.css?v=${V}"`)
      .replace(/src="(\.\.\/)?assets\/js\/(kilder|samtykke|main|meta-artikler|articles-index|edition-data|edition-nav|emner|forside-prioritering|forside-annoncer|forside-maskine|vaekst-config|vaekst|sprog-2026-11-30|sprog-mirakler-2026|brand-wordmark)\.js\?v=[^"]*"/g, `src="$1assets/js/$2.js?v=${V}"`);
    if (next !== orig) fs.writeFileSync(fp, next, "utf8");
  }
}

console.log(`OK: Opdaterede rodsider, emnesider (inkl. emne-kronik-debat.html) og cache-version (?v=${V}) i nordlysco-deploy/.`);
