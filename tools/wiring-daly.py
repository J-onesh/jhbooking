#!/usr/bin/env python3
# Wiring del 1: emne-kultur.html, index.html (nav + sektion), emner.js,
# articles-index.js, edition-data.js, meta-artikler.js.
# Kør efter: git show origin/site-snapshot:emne-historie.html > /tmp/emne-historie.html

import re

T = 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'
SLUG = 'john-daly-portraet-2026'
DEK = ('Niende reserve, natkørsel fra Memphis og en pokal fejret i en McDonald’s-limo. John Daly '
       'vandt to majors på fire år, tabte omkring 50 millioner dollar på spil og blev afvist af '
       'golfens etablissement — og af ingen andre end sig selv. Portrættet af den figur, der '
       'blev større end sit cv.')
KAT = 'Kultur · Portræt'

def write(path, s):
    open(path, 'w', encoding='utf-8').write(s)
    print('SKREVET:', path, len(s))

# ---------------------------------------------------------------- emne-kultur.html
shell = open('/tmp/emne-historie.html', encoding='utf-8').read()
s = shell
s = s.replace('<title>Historie &amp; Mysterier — Nordlys &amp; Co.</title>',
              '<title>Kultur — Nordlys &amp; Co.</title>')
s = s.replace('content="Myter, mysterier og historiens skjulte lag."',
              'content="Portrætter, kulturhistorie og underholdningens bagland."')
s = s.replace('href="https://nordlysco.dk/emne-historie.html"',
              'href="https://nordlysco.dk/emne-kultur.html"')
s = s.replace('<span>Historie &amp; Mysterier</span>', '<span>Kultur</span>')
s = s.replace('<h1>Historie &amp; Mysterier</h1>', '<h1>Kultur</h1>')
s = s.replace('<p class="emne-kort">Myter, mysterier og historiens skjulte lag.</p>',
              '<p class="emne-kort">Portrætter, kulturhistorie og underholdningens bagland.</p>')
s = s.replace('<p class="emne-tal">8 artikler · nyeste først</p>',
              '<p class="emne-tal">2 artikler · nyeste først</p>')

# Haugaards manchet + alt hentes fra hans artikel
hk = open('nordlysco-deploy/articles/jacob-haugaard-portraet-2026.html', encoding='utf-8').read()
m = re.search(r'<meta name="description" content="([^"]+)"', hk)
haugaard_dek = m.group(1)
haugaard_alt = 'Jacob Haugaard i gul jakkesæt med Mickey Mouse-motiv og hvid panamahat ved mikrofonen på Grøn Koncert i 2008'

cards = (
    '<article class="card"><a class="card-thumb" href="articles/john-daly-portraet-2026.html" aria-hidden="true" tabindex="-1">'
    '<img src="assets/img/john-daly-portraet-2026/delekort-1200x630.jpg" alt="AI-genereret delekort: sølvbæger, driver og golfbold" loading="lazy" width="1200" height="630"></a>'
    '<div class="card-body"><div class="card-meta"><span>Kultur · Portræt</span><span>15. dec. 2026</span><span>12 min</span></div>'
    '<h3><a href="articles/john-daly-portraet-2026.html">' + T + '</a></h3>'
    '<p>' + DEK + '</p></div></article>'
    '<article class="card"><a class="card-thumb" href="articles/jacob-haugaard-portraet-2026.html" aria-hidden="true" tabindex="-1">'
    '<img src="assets/img/jacob-haugaard-2026/jacob-haugaard-delekort-1200x630.jpg" alt="' + haugaard_alt + '" loading="lazy" width="1200" height="630"></a>'
    '<div class="card-body"><div class="card-meta"><span>Kultur · Portræt</span><span>2. dec. 2026</span><span>14 min</span></div>'
    '<h3><a href="articles/jacob-haugaard-portraet-2026.html">Englen bag tossen: Portræt af Jacob Haugaard</a></h3>'
    '<p>' + haugaard_dek + '</p></div></article>'
)
s = re.sub(r'(?s)<div class="emne-liste">.*?\n  </div>',
           '<div class="emne-liste">\n' + cards + '\n  </div>', s, count=1)
# Footer-sektioner + script-versioner for de filer, der ændres nu
s = s.replace('<h4 data-i18n="footer-sections">Sektioner</h4>',
              '<h4 data-i18n="footer-sections">Sektioner</h4>\n        <a href="index.html#kultur">Kultur</a>')
for js in ['emner.js', 'meta-artikler.js', 'edition-data.js']:
    s = s.replace(js + '?v=20261123g', js + '?v=20261215b')
write('nordlysco-deploy/emne-kultur.html', s)

# ---------------------------------------------------------------- index.html
p = 'nordlysco-deploy/index.html'
s = open(p, encoding='utf-8').read()
nav_anchor = '<a href="index.html#climate" class="" data-i18n="nav-climate">Klima &amp; Energi</a>'
assert s.count(nav_anchor) == 1
s = s.replace(nav_anchor, nav_anchor + '\n      <a href="index.html#kultur">Kultur</a>')
sec_anchor = '    <div class="section-header" id="historie">'
assert s.count(sec_anchor) == 1
block = (
    '    <div class="section-header" id="kultur"><h2>Kultur</h2><a href="emne-kultur.html">Læs artiklerne →</a></div>\n'
    '    <div class="list-row">\n'
    '      <div class="list-item"><div class="list-num">→</div><div><span>Kultur · Portræt · 15. dec 2026</span><h4><a href="articles/john-daly-portraet-2026.html" style="color:inherit">' + T + '</a></h4></div></div>\n'
    '      <div class="list-item"><div class="list-num">→</div><div><span>Kultur · Portræt · 2. dec 2026</span><h4><a href="articles/jacob-haugaard-portraet-2026.html" style="color:inherit">Englen bag tossen: Portræt af Jacob Haugaard</a></h4></div></div>\n'
    '    </div>\n\n'
)
s = s.replace(sec_anchor, block + sec_anchor)
write(p, s)

# ---------------------------------------------------------------- emner.js
p = 'nordlysco-deploy/assets/js/emner.js'
s = open(p, encoding='utf-8').read()
# 1) NORDLYS_EMNER: kultur efter historie
a = '    "slug": "historie",\n    "navn": "Historie & Mysterier",\n    "kort": "Myter, mysterier og historiens skjulte lag."\n  },'
assert s.count(a) == 1
s = s.replace(a, a + '\n  {\n    "slug": "kultur",\n    "navn": "Kultur",\n    "kort": "Portrætter, kulturhistorie og underholdningens bagland."\n  },')
# 2) Haugaard-flytning: fjern fra tech-ai
h = ('    {\n      "url": "articles/jacob-haugaard-portraet-2026.html",\n      "titel": "Englen bag tossen: Portræt af Jacob Haugaard",\n'
     '      "dato": "2026-12-02",\n      "min": "14",\n      "kategori": "Kultur · Portræt"\n    },')
assert s.count(h) == 1
s = s.replace(h + '\n', '')
s = s.replace(h, '')
# 3) NORDLYS_EMNE_STOF: nyt kultur-array før tech-ai
stof_anchor = '  "tech-ai": ['
assert s.count(stof_anchor) == 1
kultur_arr = (
    '  "kultur": [\n'
    '    {\n'
    '      "url": "articles/john-daly-portraet-2026.html",\n'
    '      "titel": "' + T + '",\n'
    '      "dato": "2026-12-15",\n'
    '      "min": "12",\n'
    '      "kategori": "Kultur · Portræt"\n'
    '    },\n'
    '    {\n'
    '      "url": "articles/jacob-haugaard-portraet-2026.html",\n'
    '      "titel": "Englen bag tossen: Portræt af Jacob Haugaard",\n'
    '      "dato": "2026-12-02",\n'
    '      "min": "14",\n'
    '      "kategori": "Kultur · Portræt"\n'
    '    }\n'
    '  ],\n'
)
s = s.replace(stof_anchor, kultur_arr + stof_anchor)
write(p, s)

# ---------------------------------------------------------------- articles-index.js
p = 'nordlysco-deploy/assets/js/articles-index.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "title": "Et skjult våben mod hustruen?'
assert s.count(anchor) == 1
entry = (
    '  {\n'
    '    "title": "' + T + '",\n'
    '    "cat": "Kultur · Portræt",\n'
    '    "url": "articles/john-daly-portraet-2026.html",\n'
    '    "tags": "john daly golf wild thing long john grip it and rip it persona portræt pga championship 1991 crooked stick the open 1995 st andrews costantino rocca wanamaker claret jug loudmouth diet coke cigaretter mullet spil gambling afvænning pga tour champions insperity sanford international 19 slag sean hannity anna cladakis fuzzi zoeller tiger woods arkansas dardanelle"\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)

# ---------------------------------------------------------------- edition-data.js
p = 'nordlysco-deploy/assets/js/edition-data.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "title": "Et skjult våben mod hustruen?'
assert s.count(anchor) == 1
entry = (
    '  {\n'
    '    "title": "' + T + '",\n'
    '    "category": "Kultur · Portræt",\n'
    '    "date": "2026-12-15",\n'
    '    "author": "Jonas Håkansson",\n'
    '    "minutes": 12,\n'
    '    "image": "john-daly-portraet-2026/delekort-1200x630.jpg",\n'
    '    "alt": "AI-genereret delekort: sølvbæger, driver og golfbold",\n'
    '    "deck": "' + DEK + '",\n'
    '    "url": "articles/john-daly-portraet-2026.html",\n'
    '    "time": "19:00"\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)

# ---------------------------------------------------------------- meta-artikler.js
p = 'nordlysco-deploy/assets/js/meta-artikler.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "url": "articles/joe-kent-havana-syndrom-hustru-2026.html",'
assert s.count(anchor) == 1
entry = (
    '  {\n'
    '    "url": "articles/john-daly-portraet-2026.html",\n'
    '    "forfatter": "Jonas Håkansson",\n'
    '    "titel": "' + T + '",\n'
    '    "kategori": "Kultur · Portræt",\n'
    '    "dato": "2026-12-15",\n'
    '    "tid": "19:00",\n'
    '    "min": 12,\n'
    '    "billede": "john-daly-portraet-2026/delekort-1200x630.jpg",\n'
    '    "alt": "AI-genereret delekort: sølvbæger, driver og golfbold",\n'
    '    "manchet": "' + DEK + '",\n'
    '    "emner": [\n'
    '      "kultur",\n'
    '      "sport",\n'
    '      "golf",\n'
    '      "john-daly",\n'
    '      "portræt",\n'
    '      "persona",\n'
    '      "pga-championship",\n'
    '      "the-open",\n'
    '      "pga-tour-champions",\n'
    '      "usa",\n'
    '      "spil",\n'
    '      "loudmouth"\n'
    '    ]\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)
print('WIRING DEL 1 FÆRDIG')
