#!/usr/bin/env node
const fs = require('fs');

const TPL = 'nordlysco-deploy/articles/jacob-haugaard-portraet-2026.html';
const OUT = 'nordlysco-deploy/articles/mormonsagen-tro-haab-og-voldtaegt-2026.html';
const BODY = fs.readFileSync('tools/mormon-body-da.html', 'utf8').trim();

let s = fs.readFileSync(TPL, 'utf8');

const SLUG = 'mormonsagen-tro-haab-og-voldtaegt-2026';
const TITEL = 'Da kirken blev dommer: Mormonsagen og retsstatens gr\u00e6nse';
const MANCHET = 'TV 2-dokumentaren \u201eTro, h\u00e5b og voldt\u00e6gt\u201c fulgte Kiran Vesterholm, der gennem \u00e5r blev bed\u00f8vet og voldtaget af sin mand \u2014 mens mormonkirkens ledelse kendte overgrebene og valgte kirkens egen straf til. Manden blev til sidst d\u00f8mt. Kirkens tavshed blev det aldrig. Om et parallelt retssystem midt i en dansk retsstat \u2014 og om den gr\u00e6nse, serien \u201eHertil og ikke l\u00e6ngere\u201c konstant bev\u00e6ger sig langs.';
const KICKER = 'Samfund &amp; Retsstat \u00b7 Analyse';
const DATO_ISO = '2026-12-02T21:00:00+01:00';
const IMG_BASE = '../assets/img/mormonkirken-2026/';

s = s.replace(/<title>.*?<\/title>/s, `<title>${TITEL} — Nordlys &amp; Co.</title>`);
s = s.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="https://nordlysco.dk/articles/${SLUG}.html">`);
s = s.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${MANCHET.replace(/"/g, '&quot;')}">`);
s = s.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${TITEL}">`);
s = s.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${MANCHET.replace(/"/g, '&quot;')}">`);
s = s.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="https://nordlysco.dk/articles/${SLUG}.html">`);
s = s.replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="https://nordlysco.dk/assets/img/mormonkirken-2026/mormontempel-delekort-1200x630.jpg?v=20261202b">`);
s = s.replace(/<meta property="og:image:alt"[^>]*>/, `<meta property="og:image:alt" content="Jesu Kristi Kirke af Sidste Dages Helliges tempel i Frederiksberg med Moroni-englen p\u00e5 spiret">`);
s = s.replace(/<meta property="article:published_time"[^>]*>/, `<meta property="article:published_time" content="${DATO_ISO}">`);
s = s.replace(/<meta property="article:section"[^>]*>/, `<meta property="article:section" content="${KICKER}">`);
s = s.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${TITEL}">`);
s = s.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${MANCHET.replace(/"/g, '&quot;')}">`);
s = s.replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="https://nordlysco.dk/assets/img/mormonkirken-2026/mormontempel-delekort-1200x630.jpg?v=20261202b">`);
s = s.replace(/<meta name="twitter:image:alt"[^>]*>/, `<meta name="twitter:image:alt" content="Jesu Kristi Kirke af Sidste Dages Helliges tempel i Frederiksberg med Moroni-englen p\u00e5 spiret">`);

const ld = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'NewsArticle',
  headline: TITEL, description: MANCHET, inLanguage: 'da-DK', datePublished: DATO_ISO,
  author: { '@type': 'Person', name: 'Jonas H\u00e5kansson', jobTitle: 'Ansvarshavende redakt\u00f8r', url: 'https://nordlysco.dk/about.html#masthead', sameAs: ['https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449'] },
  publisher: { '@type': 'Organization', name: 'Nordlys & Co.', url: 'https://nordlysco.dk', sameAs: ['https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449'], logo: { '@type': 'ImageObject', url: 'https://nordlysco.dk/assets/img/icon-512.png?v=20261130g' } },
  mainEntityOfPage: `https://nordlysco.dk/articles/${SLUG}.html`,
  image: ['https://nordlysco.dk/assets/img/mormonkirken-2026/mormontempel-delekort-1200x630.jpg?v=20261202b'],
  articleSection: KICKER.replace(/&amp;/g, '&'), isAccessibleForFree: true
});
s = s.replace(/<script type="application\/ld\+json" data-delemeta="newsarticle">.*?<\/script>/s, `<script type="application/ld+json" data-delemeta="newsarticle">${ld}</script>`);

// Brødkrumme + article-head
s = s.replace(/<nav aria-label="Br\u00f8dkrumme".*?<\/nav>/s, `<nav aria-label="Br\u00f8dkrumme" style="font-size:.7rem;color:var(--muted);margin-bottom:.6rem"><a href="../index.html">Nordlys &amp; Co.</a> \u203a Samfund &amp; Retsstat</nav>`);
s = s.replace(/<span class="kicker red">.*?<\/span>/s, `<span class="kicker red">${KICKER}</span>`);
s = s.replace(/<h1>.*?<\/h1>/s, `<h1>${TITEL}</h1>`);
s = s.replace(/<p class="article-dek">.*?<\/p>/s, `<p class="article-dek">${MANCHET}</p>`);
s = s.replace(/<small>Skrevet med hj\u00e6lp fra Arena AI[^<]*<\/small>/, `<small>Skrevet med hj\u00e6lp fra Arena AI \u00b7 2. dec. 2026 \u00b7 10 min l\u00e6sning</small>`);

// Hero
s = s.replace(/<figure class="article-hero">.*?<\/figure>/s, `<figure class="article-hero">
      <img src="${IMG_BASE}mormontempel-frederiksberg.jpg?v=20261202b" alt="Jesu Kristi Kirke af Sidste Dages Helliges tempel i Frederiksberg med gylden Moroni-engel p\u00e5 spiret og tr\u00e6er foran bygningen">
      <figcaption>Jesu Kristi Kirke af Sidste Dages Helliges tempel i Frederiksberg \u2014 trossamfundets danske hoveds\u00e6de, hvis ledelse i 2013 fik kendskab til overgrebene og if\u00f8lge dokumentaren valgte intern behandling frem for politiet. Foto: Ib Rasmussen, <a href="https://commons.wikimedia.org/wiki/File:Mormon_Tempel_Copenhagen.jpg">Public domain</a>, via Wikimedia Commons.</figcaption>
    </figure>`);

// Brødtekst
s = s.replace(/(<div class="article-body">)[\s\S]*?(<\/div>\s*<\/article>)/s, `$1\n${BODY}\n    $2`);

// eng-summary
const engSummary = `      <div class="eng-summary-head">In English</div>
      TV 2's documentary "Tro, h\u00e5b og voldt\u00e6gt" ("Faith, Hope and Rape") followed Kiran Vesterholm, who for years was sedated and raped by her husband \u2014 while the leadership of their congregation, the Church of Jesus Christ of Latter-day Saints, knew of the abuse and chose its own internal punishment instead of the police. The husband was finally convicted for two assaults; the period in which the church knew of the abuse was never part of any verdict. The church refused to report the crimes, citing the couple's wishes \u2014 a claim she rejects. Police never investigated the leadership; a church ministry review closed in March 2026 without consequences. This article is part of the series "Hertil og ikke l\u00e6ngere" on the line between the rule of law and arbitrary power.`;
s = s.replace(/(<aside class="eng-summary"[^>]*>)[\s\S]*?(<\/aside>)/s, `$1
${engSummary}
    $2`);

// Ticker: jacob + fn + hertil ×2
const tk = `    <a href="../articles/jacob-haugaard-portraet-2026.html">Englen bag tossen: Portr\u00e6t af Jacob Haugaard</a>
    <a href="../articles/fn-skattekonvention-394-mia-dollar-2026.html">FN-opg\u00f8r om 394 milliarder dollar: Europa bremser egen milliardgevinst</a>
    <a href="../articles/mormonsagen-tro-haab-og-voldtaegt-2026.html">Da kirken blev dommer: Mormonsagen og retsstatens gr\u00e6nse</a>
    <a href="../articles/jacob-haugaard-portraet-2026.html">Englen bag tossen: Portr\u00e6t af Jacob Haugaard</a>
    <a href="../articles/fn-skattekonvention-394-mia-dollar-2026.html">FN-opg\u00f8r om 394 milliarder dollar: Europa bremser egen milliardgevinst</a>
    <a href="../articles/mormonsagen-tro-haab-og-voldtaegt-2026.html">Da kirken blev dommer: Mormonsagen og retsstatens gr\u00e6nse</a>`;
s = s.replace(/(<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">)[\s\S]*?(<\/div><\/div>)/s, `$1
${tk}
  $2`);

// v-bumps
s = s.split('?v=20261202a').join('?v=20261202b');

fs.writeFileSync(OUT, s, 'utf8');
const m = BODY.match(/<h2[\s>]/g), p = BODY.match(/<p[\s>]/g), li = BODY.match(/<li[\s>]/g);
console.log('Skrevet: ' + OUT);
console.log('Body-struktur: h2=' + m.length + ', p=' + p.length + ', ul=' + (BODY.match(/<ul[\s>]/g)||[]).length + ', li=' + li.length);
