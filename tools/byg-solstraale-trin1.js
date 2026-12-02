#!/usr/bin/env node
/* Nordlys & Co. — trin1-builder for de to solstråle-artikler (2026-12-02).
   Bygger articles/<slug>.html fra jacob-skabelonen m. dansk krop fra tools/.
   Genbruger mønsteret fra byg-mormon-artikel-trin1.js (JSON-LD, brødkrumme,
   hero, ticker, v-bumps). Bevidst uden regex-backslashes i udskiftningerne:
   der bruges indexOf/new RegExp, så filen er robust mod escape-fejl. */
'use strict';
const fs = require('fs');

const ARTIKLER = [
  {
    SLUG: 'jesper-hansen-superliga-rekord-2026',
    BODYFIL: 'tools/hansen-body-da.html',
    TITEL: '453 kampe og et clean sheet: Jesper Hansen slog Superliga-rekorden i Silkeborg',
    MANCHET: 'Søndag 29. november 2026 spillede en 41-årig målmand sin 453. Superligakamp — flere end nogen anden i dansk topfodbolds historie. Jesper Hansen slog Rasmus Würtz’ rekord på 452 kampe med en 3-0-sejr ude over Silkeborg og et clean sheet i målet: »Et clean sheet i den kamp, hvor jeg slår rekorden«, sagde han selv. Karrieren har kørt gennem FC Nordsjælland, Lyngby, Frankrig, FC Midtjylland og AGF — og én landskamp er der aldrig blevet af. En solstrålehistorie om vedholdenhed.',
    KICKER: 'Sport · Rekord',
    DATO_ISO: '2026-12-02T22:00:00+01:00',
    DATO_TEKST: '2. dec. 2026',
    MIN: 9,
    IMG_BASE: '../assets/img/jesper-hansen-2026/',
    DELEKORT: 'parken-delekort-1200x630.jpg',
    HERO: 'parken-stadion.jpg',
    HEROALT: 'Parken i København om aftenen med tændte flomlys over fodboldbanen og røde tribuner',
    FIGCAP: 'Parken — Danmarks nationalstadion i København og scenen for pokalfinalen 2019, hvor Jesper Hansen løftede pokalen med FC Midtjylland. Rekordkampen spillede han i Silkeborg; fra aftenen findes ingen frit tilgængelige billeder. Foto: Valeriy Ded, <a href="https://commons.wikimedia.org/wiki/File:Copenhagen_Parken_Stadium_1.jpg">CC BY 3.0</a>, via Wikimedia Commons.',
    BRODKRUMME: 'Sport',
    OG_ALT: 'Parken i København om aftenen med tændte flomlys over fodboldbanen og røde tribuner',
    ENG_SUMMARY: [
      '      <div class="eng-summary-head">In English</div>',
      '      On Sunday 29 November 2026, 41-year-old goalkeeper Jesper Hansen became the most-capped player in the history of the Danish Superliga: 453 league games, played in AGF’s 3-0 away win over Silkeborg — with a clean sheet in the record match. Hansen broke Rasmus Würtz’s record of 452 games. He debuted in March 2008 for FC Nordsjælland and later played for Lyngby, spent three seasons in France (Évian and Bastia), won Danish championships and the 2019 cup final on penalties with FC Midtjylland days after his younger brother’s death — and now keeps goal for AGF, five minutes from his front door. He never earned a senior national-team cap.'
    ].join('\n')
  },
  {
    SLUG: 'alle-fortjener-en-god-jul-horsens-2026',
    BODYFIL: 'tools/horsens-body-da.html',
    TITEL: '77 gæster og 355.000 kroner: Velgørenhedsmiddagen der indfriste hele varmestuens ønskeliste',
    MANCHET: 'Elleve kvinder, ét mål på 250.000 kroner og en auktion med alt fra gavekort til et diamanthalsbånd: Da »Alle fortjener en god jul« inviterede Horsens til velgørenhedsmiddag på Café Gran, mødte 77 gæster op og samlede 355.000 kroner til Kirkens Korshærs varmestue — så meget, at hele varmestuens ønskeliste nu kan finansieres: julegaver, varme handsker og ekstra mad i december og starten af det nye år. Historien om en persillesovs, der blev til byens varmeste solstråle.',
    KICKER: 'Lokal · Velgørenhed',
    DATO_ISO: '2026-12-02T17:30:00+01:00',
    DATO_TEKST: '2. dec. 2026',
    MIN: 8,
    IMG_BASE: '../assets/img/horsens-varmestue-2026/',
    DELEKORT: 'varmestue-delekort-1200x630.jpg',
    HERO: 'varmestue-illustration.jpg',
    HEROALT: 'AI-illustration af en varmestue i december med julelys, papirstjerner, dampende suppe og mennesker samlet om et langbord',
    FIGCAP: 'Illustration: Nordlys &amp; Co. (AI-genereret). Motivet viser en varmestue i december — ikke et foto af Kirkens Korshærs varmestue i Horsens; pressebilleder fra middagen er ophavsretligt beskyttede og er ikke brugt.',
    BRODKRUMME: 'Lokal',
    OG_ALT: 'AI-illustration af en varmestue i december med julelys, papirstjerner, dampende suppe og mennesker samlet om et langbord',
    ENG_SUMMARY: [
      '      <div class="eng-summary-head">In English</div>',
      '      Eleven women in Horsens, Denmark — led by city council member Christina Egelund Antonsen — hosted a charity dinner and auction on 2 November 2026 at Café Gran to raise money for Kirkens Korshær’s (the Salvation Army’s) warming room in Horsens. The result: 77 guests and DKK 355,000 — more than DKK 100,000 above the DKK 250,000 target, enough to fund the warming room’s entire wish list: Christmas presents, warm gloves and extra food through December and into the new year. Last year the same initiative, »Alle fortjener en god jul« (»Everyone deserves a good Christmas«), raised DKK 250,000 for an extra Christmas present for 500 vulnerable children.'
    ].join('\n')
  }
];

const TPL = 'nordlysco-deploy/articles/jacob-haugaard-portraet-2026.html';
const NYLINJE = String.fromCharCode(10);

function erstatMellem(s, startMaerke, slutMaerke, nyIndhold) {
  const i0 = s.indexOf(startMaerke);
  if (i0 < 0) throw new Error('Fandt ikke startmærke: ' + startMaerke);
  const i1 = s.indexOf(slutMaerke, i0);
  if (i1 < 0) throw new Error('Fandt ikke slutmærke: ' + slutMaerke);
  return s.slice(0, i0) + nyIndhold + s.slice(i1 + slutMaerke.length);
}

for (const cfg of ARTIKLER) {
  const BODY = fs.readFileSync(cfg.BODYFIL, 'utf8').trim();
  let s = fs.readFileSync(TPL, 'utf8');

  const SLUG = cfg.SLUG;
  const TITEL = cfg.TITEL;
  const MANCHET = cfg.MANCHET;
  const KICKER = cfg.KICKER;
  const DATO_ISO = cfg.DATO_ISO;
  const IMG_BASE = cfg.IMG_BASE;
  const KORT_URL = 'https://nordlysco.dk/' + IMG_BASE.replace('../', '') + cfg.DELEKORT + '?v=20261202c';

  s = s.replace(new RegExp('<title>.*?</title>', 's'), '<title>' + TITEL + ' — Nordlys &amp; Co.</title>');
  s = s.replace(new RegExp('<link rel="canonical"[^>]*>'), '<link rel="canonical" href="https://nordlysco.dk/articles/' + SLUG + '.html">');
  s = s.replace(new RegExp('<meta name="description"[^>]*>'), '<meta name="description" content="' + MANCHET.replace(/"/g, '&quot;') + '">');
  s = s.replace(new RegExp('<meta property="og:title"[^>]*>'), '<meta property="og:title" content="' + TITEL + '">');
  s = s.replace(new RegExp('<meta property="og:description"[^>]*>'), '<meta property="og:description" content="' + MANCHET.replace(/"/g, '&quot;') + '">');
  s = s.replace(new RegExp('<meta property="og:url"[^>]*>'), '<meta property="og:url" content="https://nordlysco.dk/articles/' + SLUG + '.html">');
  s = s.replace(new RegExp('<meta property="og:image"[^>]*>'), '<meta property="og:image" content="' + KORT_URL + '">');
  s = s.replace(new RegExp('<meta property="og:image:alt"[^>]*>'), '<meta property="og:image:alt" content="' + cfg.OG_ALT + '">');
  s = s.replace(new RegExp('<meta property="article:published_time"[^>]*>'), '<meta property="article:published_time" content="' + DATO_ISO + '">');
  s = s.replace(new RegExp('<meta property="article:section"[^>]*>'), '<meta property="article:section" content="' + KICKER + '">');
  s = s.replace(new RegExp('<meta name="twitter:title"[^>]*>'), '<meta name="twitter:title" content="' + TITEL + '">');
  s = s.replace(new RegExp('<meta name="twitter:description"[^>]*>'), '<meta name="twitter:description" content="' + MANCHET.replace(/"/g, '&quot;') + '">');
  s = s.replace(new RegExp('<meta name="twitter:image"[^>]*>'), '<meta name="twitter:image" content="' + KORT_URL + '">');
  s = s.replace(new RegExp('<meta name="twitter:image:alt"[^>]*>'), '<meta name="twitter:image:alt" content="' + cfg.OG_ALT + '">');

  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'NewsArticle',
    headline: TITEL, description: MANCHET, inLanguage: 'da-DK', datePublished: DATO_ISO,
    author: { '@type': 'Person', name: 'Jonas Håkansson', jobTitle: 'Ansvarshavende redaktør', url: 'https://nordlysco.dk/about.html#masthead', sameAs: ['https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449'] },
    publisher: { '@type': 'Organization', name: 'Nordlys & Co.', url: 'https://nordlysco.dk', sameAs: ['https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449'], logo: { '@type': 'ImageObject', url: 'https://nordlysco.dk/assets/img/icon-512.png?v=20261130g' } },
    mainEntityOfPage: 'https://nordlysco.dk/articles/' + SLUG + '.html',
    image: [KORT_URL],
    articleSection: KICKER, isAccessibleForFree: true
  });
  s = s.replace(new RegExp('<script type="application/ld\\+json" data-delemeta="newsarticle">.*?</script>', 's'), '<script type="application/ld+json" data-delemeta="newsarticle">' + ld + '</script>');

  // Brødkrumme + article-head
  const brod = '<nav aria-label="Brødkrumme" style="font-size:.7rem;color:var(--muted);margin-bottom:.6rem"><a href="../index.html">Nordlys &amp; Co.</a> › ' + cfg.BRODKRUMME + '</nav>';
  s = erstatMellem(s, '<nav aria-label="Brødkrumme"', '</nav>', brod);
  s = s.replace(new RegExp('<span class="kicker red">.*?</span>', 's'), '<span class="kicker red">' + KICKER + '</span>');
  s = erstatMellem(s, '<h1>', '</h1>', '<h1>' + TITEL + '</h1>');
  s = erstatMellem(s, '<p class="article-dek">', '</p>', '<p class="article-dek">' + MANCHET + '</p>');
  s = erstatMellem(s, '<small>Skrevet med hjælp fra Arena AI', '</small>', '<small>Skrevet med hjælp fra Arena AI · ' + cfg.DATO_TEKST + ' · ' + cfg.MIN + ' min læsning</small>');

  // Hero
  const heroFig = [
    '<figure class="article-hero">',
    '      <img src="' + IMG_BASE + cfg.HERO + '?v=20261202c" alt="' + cfg.HEROALT + '">',
    '      <figcaption>' + cfg.FIGCAP + '</figcaption>',
    '    </figure>'
  ].join(NYLINJE);
  s = erstatMellem(s, '<figure class="article-hero">', '</figure>', heroFig);

  // Brødtekst (lukker article-body-div igen forud for </article>)
  s = erstatMellem(s, '<div class="article-body">', '</article>', '<div class="article-body">' + NYLINJE + BODY + NYLINJE + '    </div>' + NYLINJE + '  </article>');

  // eng-summary: findes ikke i jacob-skabelonen — trinnet er droppet; kurateret
  // EN-krop leveres af kurateret-2026-12-02.js via oversaet-krop.js.

  // Ticker: de fire nyeste ×2
  const tk = [
    '    <a href="../articles/jesper-hansen-superliga-rekord-2026.html">453 kampe og et clean sheet: Jesper Hansen slog Superliga-rekorden i Silkeborg</a>',
    '    <a href="../articles/alle-fortjener-en-god-jul-horsens-2026.html">77 gæster og 355.000 kroner: Velgørenhedsmiddagen der indfriste hele varmestuens ønskeliste</a>',
    '    <a href="../articles/mormonsagen-tro-haab-og-voldtaegt-2026.html">Da kirken blev dommer: Mormonsagen og retsstatens grænse</a>',
    '    <a href="../articles/jesper-hansen-superliga-rekord-2026.html">453 kampe og et clean sheet: Jesper Hansen slog Superliga-rekorden i Silkeborg</a>',
    '    <a href="../articles/alle-fortjener-en-god-jul-horsens-2026.html">77 gæster og 355.000 kroner: Velgørenhedsmiddagen der indfriste hele varmestuens ønskeliste</a>',
    '    <a href="../articles/mormonsagen-tro-haab-og-voldtaegt-2026.html">Da kirken blev dommer: Mormonsagen og retsstatens grænse</a>'
  ].join(NYLINJE);
  s = erstatMellem(s, '<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">', '</div></div>', '<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">' + NYLINJE + tk + NYLINJE + '  </div></div>');

  // v-bump: alt fra 20261202b → 20261202c i de nye artikler
  s = s.split('?v=20261202b').join('?v=20261202c');

  const OUT = 'nordlysco-deploy/articles/' + SLUG + '.html';
  fs.writeFileSync(OUT, s, 'utf8');
  const m = BODY.match(new RegExp('<h2[\\s>]', 'g')), p = BODY.match(new RegExp('<p[\\s>]', 'g')), li = BODY.match(new RegExp('<li[\\s>]', 'g'));
  console.log('Skrevet: ' + OUT);
  console.log('Body-struktur: h2=' + m.length + ', p=' + p.length + ', ul=' + (BODY.match(new RegExp('<ul[\\s>]', 'g')) || []).length + ', li=' + li.length);
}
