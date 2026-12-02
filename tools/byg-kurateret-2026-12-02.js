#!/usr/bin/env node
/* Nordlys & Co. — bygger assets/js/kurateret-2026-12-02.js fra
   tools/kurateret/<slug>/{en,sv,no}.html + hero-*, heroalt-*, note-*.
   Tjekker samtidig, at hver sprogversion har SAMME struktur som den danske
   krop i nordlysco-deploy/articles/<slug>.html (samme antal h2, h3, p, li,
   ul, figure og figcaption). Fejler tjekket, er der et HUL — og bygningen
   stopper med fejl, så intet hul kan gå live. */
'use strict';

const fs = require('fs');
const path = require('path');

const SLUGS = ['jacob-haugaard-portraet-2026', 'mormonsagen-tro-haab-og-voldtaegt-2026', 'jesper-hansen-superliga-rekord-2026', 'alle-fortjener-en-god-jul-horsens-2026'];
const SPROG = ['sv', 'en', 'no'];
const ROOT = path.join(__dirname, '..');

function tael(html) {
  const t = { h2: 0, h3: 0, p: 0, li: 0, ul: 0, figure: 0, figcaption: 0 };
  t.h2 = (html.match(/<h2[\s>]/g) || []).length;
  t.h3 = (html.match(/<h3[\s>]/g) || []).length;
  t.p = (html.match(/<p[\s>]/g) || []).length;
  t.li = (html.match(/<li[\s>]/g) || []).length;
  t.ul = (html.match(/<ul[\s>]/g) || []).length;
  t.figure = (html.match(/<figure[\s>]/g) || []).length;
  t.figcaption = (html.match(/<figcaption[\s>]/g) || []).length;
  return t;
}

function sammeStruktur(a, b) {
  const ka = Object.keys(a), kb = Object.keys(b);
  return ka.length === kb.length && ka.every(k => a[k] === b[k]);
}

function laes(f) {
  return fs.readFileSync(f, 'utf8').trim();
}

const data = {};
let fejl = 0;

for (const slug of SLUGS) {
  const artikelFil = path.join(ROOT, 'nordlysco-deploy/articles', slug + '.html');
  const mappe = path.join(__dirname, 'kurateret', slug);
  if (!fs.existsSync(artikelFil)) { console.error('FEJL: artikelfil mangler: ' + artikelFil); fejl++; continue; }
  if (!fs.existsSync(mappe)) { console.error('FEJL: mappe mangler: ' + mappe); fejl++; continue; }

  // Find den danske krop i artiklen (mellem <div class="article-body"> og dens slut)
  const art = fs.readFileSync(artikelFil, 'utf8');
  const m = art.match(/<div class="article-body">([\s\S]*?)<\/div>\s*<\/article>/);
  if (!m) { console.error('FEJL: fandt ikke article-body i ' + slug); fejl++; continue; }
  const daKrop = m[1];
  const daT = tael(daKrop);

  data[slug] = {};
  for (const s of SPROG) {
    const fil = path.join(mappe, s + '.html');
    if (!fs.existsSync(fil)) { console.error('FEJL: ' + fil + ' mangler'); fejl++; continue; }
    const krop = laes(fil);
    const t = tael(krop);
    if (!sammeStruktur(daT, t)) {
      console.error('FEJL (HUL): struktur i ' + s + '.html matcher ikke den danske krop:');
      console.error('  da: ' + JSON.stringify(daT));
      console.error('  ' + s + ': ' + JSON.stringify(t));
      fejl++;
      continue;
    }
    const heroCap = laes(path.join(mappe, 'hero-' + s + '.txt'));
    const heroAlt = laes(path.join(mappe, 'heroalt-' + s + '.txt'));
    const note = laes(path.join(mappe, 'note-' + s + '.txt'));
    data[slug][s] = { bodyHtml: krop, heroCap: heroCap, heroAlt: heroAlt, note: note };
    console.log('OK ' + slug + '/' + s + ': struktur matcher (h2=' + t.h2 + ', p=' + t.p + ', li=' + t.li + ', ul=' + t.ul + ', figure=' + t.figure + ')');
  }
}

if (fejl > 0) {
  console.error(fejl + ' fejl — bygger IKKE. Luk hullerne først.');
  process.exit(1);
}

const udFil = path.join(ROOT, 'nordlysco-deploy/assets/js/kurateret-2026-12-02.js');
const skind =
  '/* Nordlys & Co. — kuraterede oversættelser (bygget 2026-12-02)\n' +
  ' GENERERET FIL — ret ikke i hånden. Kilder: tools/kurateret/' + SLUGS.join(', ') + '\n' +
  ' Genbyg med: node tools/byg-kurateret-2026-12-02.js\n\n' +
  ' oversaet-krop.js bruger NORDLYS_KURATERET[slug][sprog] i stedet for maskin-\n' +
  ' oversættelse. Mangler en artikel her, er det et HUL: den vises maskinoversat\n' +
  ' med note. Huller skal lukkes, før artiklen går live (se LOGBOG). */\n' +
  '(function (root, factory) {\n' +
  '  var data = factory();\n' +
  '  if (typeof module === "object" && module.exports) module.exports = data;\n' +
  '  else { root.NORDLYS_KURATERET = root.NORDLYS_KURATERET || {}; Object.keys(data).forEach(function (k) { root.NORDLYS_KURATERET[k] = data[k]; }); }\n' +
  '}(typeof self !== "undefined" ? self : this, function () {\n' +
  '  return ';

const krop = JSON.stringify(data, null, 2)
  .split('\n')
  .map(l => '  ' + l)
  .join('\n');

fs.writeFileSync(udFil, skind + krop + ';\n}));\n', 'utf8');
console.log('Bygget: ' + udFil + ' (' + fs.statSync(udFil).size + ' bytes)');
