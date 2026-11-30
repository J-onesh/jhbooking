#!/usr/bin/env node
/* Nordlys & Co. — byg kuraterede oversættelser til ét JS-modul (30.11.2026)
 ---------------------------------------------------------------------
 Kilder:  tools/kurateret/<slug>/<sprog>.html   (redaktionel HTML, samme
          struktur som .article-body i den danske artikel)
 Mål:     nordlysco-deploy/assets/js/kurateret-2026-11-30.js
          → window.NORDLYS_KURATERET[<slug>][<sprog>] = { bodyHtml, heroCap, heroAlt }

 oversaet-krop.js læser NORDLYS_KURATERET først og springer maskinoversættelsen
 over. Derfor er en artikel uden kurateret tekst et HUL, og hullet skal lukkes,
 før siden går live — se LOGBOG.md (posten 2026-11-30, anden del).

 Modulet er UMD-agtigt: virker både når deploy/assets/js/kurateret-2026-11-30.js
 indlæses som almindeligt script, og når værktøjer require()'er det i Node.

 Kør: node tools/byg-kurateret.js
 --------------------------------------------------------------------- */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const KILDE = path.join(__dirname, 'kurateret');
const ARTIKLER = path.join(ROOT, 'nordlysco-deploy', 'articles');
const MAAL = path.join(ROOT, 'nordlysco-deploy', 'assets', 'js', 'kurateret-2026-11-30.js');

const SPROG = ['sv', 'en', 'no'];

function tagHero(html, hvilken) {
  /* heroAlt fra .article-hero img, heroCap fra .article-hero figcaption */
  if (hvilken === 'alt') {
    const m = html.match(/<figure class="article-hero">[\s\S]*?<img[^>]*\balt="([^"]*)"/);
    return m ? m[1] : null;
  }
  const m = html.match(/<figure class="article-hero">[\s\S]*?<figcaption>([\s\S]*?)<\/figcaption>/);
  return m ? m[1].trim() : null;
}

/* Alle <img src="…"> i en HTML-streng, i rækkefølge. Bruges til at sikre at
   hver figur i den danske brødtekst også findes i den oversatte brødtekst —
   ellers ville en oversættelse "tabe" et billede, og det er et HUL. */
function imgKilder(html) {
  return [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
}

/* Groft ordtal uden HTML — bruges til at opdage en "oversættelse", der kun
   dækker en brøkdel af den danske tekst (det skete 30.11.2026 med
   hertil-og-ikke-laengere, hvor SV/EN/NO kun dækkede ~27 % af artiklen). */
function ordtal(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter(Boolean).length;
}

function antalFigcaption(html) {
  return (html.match(/<figcaption>/g) || []).length;
}

/* img-tags uden alt-tekst eller alt="" tæller som et hul (tilgængelighed). */
function imgUdenAlt(html) {
  return [...html.matchAll(/<img\b[^>]*>/g)]
    .filter(m => !/\balt="[^"]+"/.test(m[0]))
    .map(m => m[0].slice(0, 80));
}

function main() {
  if (!fs.existsSync(KILDE)) {
    console.log('Ingen tools/kurateret/ — intet at bygge.');
    return 0;
  }

  const data = {};
  const huller = [];
  const slugs = fs.readdirSync(KILDE).filter(d => fs.statSync(path.join(KILDE, d)).isDirectory()).sort();

  for (const slug of slugs) {
    const artikelSti = path.join(ARTIKLER, slug + '.html');
    if (!fs.existsSync(artikelSti)) {
      console.log(`  (advarsel: ${slug} har kurateret tekst, men ingen artikel-HTML — springes over)`);
      continue;
    }
    const artikelHtml = fs.readFileSync(artikelSti, 'utf8');
    const heroAlt = tagHero(artikelHtml, 'alt');
    const heroCap = tagHero(artikelHtml, 'cap');

    /* Den danske brødtekst er reference for billederne: da.html hvis den
       findes (så redigering sker ét sted), ellers selve artikeln. */
    const daFil = path.join(KILDE, slug, 'da.html');
    const daBody = fs.existsSync(daFil)
      ? fs.readFileSync(daFil, 'utf8')
      : ((artikelHtml.match(/<div class="article-body">([\s\S]*?)\n    <\/div>/) || [, ''])[1]);
    const daBilleder = imgKilder(daBody);
    const daFigcaption = antalFigcaption(daBody);

    data[slug] = {};
    for (const sprog of SPROG) {
      const fil = path.join(KILDE, slug, sprog + '.html');
      if (!fs.existsSync(fil)) { huller.push(`${slug}: ${sprog.toUpperCase()} mangler`); continue; }
      const body = fs.readFileSync(fil, 'utf8').trim();
      if (!body) { huller.push(`${slug}: ${sprog.toUpperCase()} er tom`); continue; }

      /* Billederne skal følge med oversættelsen: samme figurer, samme rækkefølge. */
      const billeder = imgKilder(body);
      if (billeder.join('|') !== daBilleder.join('|')) {
        const mangler = daBilleder.filter(b => !billeder.includes(b));
        const overskud = billeder.filter(b => !daBilleder.includes(b));
        huller.push(`${slug}: ${sprog.toUpperCase()} har ikke samme figurer som den danske tekst`
          + (mangler.length ? ` — mangler: ${mangler.join(', ')}` : '')
          + (overskud.length ? ` — ukendte: ${overskud.join(', ')}` : '')
          + ' (tjek rækkefølgen)');
      }
      const udenAlt = imgUdenAlt(body);
      if (udenAlt.length) huller.push(`${slug}: ${sprog.toUpperCase()} har <img> uden alt-tekst: ${udenAlt.join(' ; ')}`);
      if (antalFigcaption(body) < daFigcaption) {
        huller.push(`${slug}: ${sprog.toUpperCase()} mangler billedtekst (<figcaption>) på ${daFigcaption - antalFigcaption(body)} figur(er)`);
      }

      /* Længdekontrol: en redaktionel oversættelse følger den danske tekst.
         Under 60 % af den danske ordmængde betyder, at afsnit er faldet væk. */
      const daOrd = ordtal(daBody);
      const ord = ordtal(body);
      if (daOrd > 200 && ord < daOrd * 0.6) {
        huller.push(`${slug}: ${sprog.toUpperCase()} er kun ${ord} ord mod ${daOrd} i den danske tekst `
          + `(${Math.round(100 * ord / daOrd)} %) — afsnit mangler`);
      }

      data[slug][sprog] = { bodyHtml: body };
    }
    /* Hero-billedteksten er på dansk i HTML; oversættelsen lægges på alle sprog
       hvis der findes en <slug>/hero-<sprog>.txt, ellers vises den danske. */
    for (const sprog of SPROG) {
      if (!data[slug][sprog]) continue;
      const capFil = path.join(KILDE, slug, 'hero-' + sprog + '.txt');
      const altFil = path.join(KILDE, slug, 'heroalt-' + sprog + '.txt');
      if (fs.existsSync(capFil)) data[slug][sprog].heroCap = fs.readFileSync(capFil, 'utf8').trim();
      if (fs.existsSync(altFil)) data[slug][sprog].heroAlt = fs.readFileSync(altFil, 'utf8').trim();
      if (!data[slug][sprog].heroCap) huller.push(`${slug}: ${sprog.toUpperCase()} mangler hero-${sprog}.txt (billedtekst)`);
      if (!data[slug][sprog].heroAlt) huller.push(`${slug}: ${sprog.toUpperCase()} mangler heroalt-${sprog}.txt (alt-tekst)`);
      /* Note og knaptekst omkring den kuraterede tekst — obligatorisk */
      const noteFil = path.join(KILDE, slug, 'note-' + sprog + '.txt');
      if (fs.existsSync(noteFil)) data[slug][sprog].note = fs.readFileSync(noteFil, 'utf8').trim();
      else huller.push(`${slug}: ${sprog.toUpperCase()} mangler note-${sprog}.txt (note om redaktionel oversættelse)`);
    }
  }

  const header = `/* Nordlys & Co. — kuraterede oversættelser (bygget ${new Date().toISOString().slice(0, 10)})
 GENERERET FIL — ret ikke i hånden. Kilder: tools/kurateret/<slug>/<sprog>.html
 Genbyg med:  node tools/byg-kurateret.js

 oversaet-krop.js bruger NORDLYS_KURATERET[slug][sprog] i stedet for maskin-
 oversættelse. Mangler en artikel her, er det et HUL: den vises maskinoversat
 med note. Huller skal lukkes, før artiklen går live (se LOGBOG.md). */
(function (root, factory) {
  var data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else { root.NORDLYS_KURATERET = root.NORDLYS_KURATERET || {}; Object.keys(data).forEach(function (k) { root.NORDLYS_KURATERET[k] = data[k]; }); }
}(typeof self !== 'undefined' ? self : this, function () {
  return `;

  const footer = `;
}));
`;

  fs.writeFileSync(MAAL, header + JSON.stringify(data, null, 2) + footer, 'utf8');

  const antal = Object.keys(data).length;
  console.log(`Bygget: ${path.relative(ROOT, MAAL)}`);
  console.log(`Artikler med kurateret tekst: ${antal}`);
  for (const slug of Object.keys(data)) {
    const sprog = Object.keys(data[slug]).map(s => s.toUpperCase()).join('/');
    console.log(`  · ${slug}: ${sprog}`);
  }
  if (huller.length) {
    console.log('\nHULLER (skal lukkes før live):');
    huller.forEach(h => console.log('  - ' + h));
    return 1;
  }
  console.log('\nIngen huller i de artikler, der har kurateret tekst.');
  return 0;
}

process.exit(main());
