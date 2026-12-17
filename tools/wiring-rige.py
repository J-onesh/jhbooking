#!/usr/bin/env python3
# Wiring del 1: emne-kronik-debat.html (ny side, superset af den live),
# index.html (#samfund-liste + nummerering), emner.js (STOF kronik-debat),
# articles-index.js, edition-data.js, meta-artikler.js + global frisk ticker.
# Lektioner fra Daly-cyklen indarbejdet: splice ved entydige ankre (ingen
# non-greedy regex), count-asserts med <article class="card">.

import re

T = 'Hvorfor bliver rige mennesker onde? Musk ler midt i krigen, og Zuckerberg er det perfekte eksempel'
SLUG = 'hvorfor-bliver-rige-mennesker-onde-2026'
DEK = ('Den 28. februar 2026 faldt raketterne over Teheran, gengældelsen ramte israelske byer — og '
       'manden bag X fejrede, at platformen aldrig havde haft flere brugere. Det er ikke tilfældigt. '
       'Forskningen om rigdom og adfærd har i årevis forudsagt den slags fritfald, og Mark Zuckerberg '
       'er det skarpeste eksempel på, hvor systematisk det sker.')
KAT = 'Kronik · Samfund & Teknologi'
ALT = 'AI-genereret delekort: gyldne vægtskåle med en mikrofon i den ene og en lille overvågningsdrone i den anden'

TICKER = [
    (SLUG, T),
    ('john-daly-portraet-2026', 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'),
    ('joe-kent-havana-syndrom-hustru-2026', 'Et skjult våben mod hustruen? Havana-syndromet er tilbage i Washington'),
    ('g20-florida-chips-putin-2026', 'Motorer som generatorer og chips fra regnemaskiner: Ruslands krigsøkonomi under G20'),
    ('anthropic-model-7-sikkerhedsstop-2026', 'Model 7 krydsede Anthropics sikkerhedstråd: selskabet tør ikke love at fange en løbsk kopi'),
]


def write(path, s):
    open(path, 'w', encoding='utf-8').write(s)
    print('SKREVET:', path, len(s))


def card(url, thumb, alt, kicker, date, mins, title, dek, w=1200, h=630):
    if thumb:
        thumb_html = ('<a class="card-thumb" href="articles/%s.html" aria-hidden="true" tabindex="-1">'
                      '<img src="assets/img/%s" alt="%s" loading="lazy" width="%d" height="%d"></a>'
                      % (url, thumb, alt, w, h))
    else:
        thumb_html = ''
    return ('<article class="card">' + thumb_html +
            '<div class="card-body"><div class="card-meta"><span>%s</span><span>%s</span><span>%s</span></div>'
            '<h3><a href="articles/%s.html">%s</a></h3><p>%s</p></div></article>'
            % (kicker, date, mins, url, title, dek))


# ---------------------------------------------------------------- emne-kronik-debat.html
# Skal = emne-kultur.html (samme chrome); indhold skiftes til Kronik & Debat.
shell = open('nordlysco-deploy/emne-kultur.html', encoding='utf-8').read()
s = shell
s = s.replace('<title>Kultur — Nordlys &amp; Co.</title>',
              '<title>Kronik &amp; Debat — Nordlys &amp; Co.</title>')
s = s.replace('content="Portrætter, kulturhistorie og underholdningens bagland."',
              'content="Kronikker, debatindlæg og ledere."')
s = s.replace('href="https://nordlysco.dk/emne-kultur.html"',
              'href="https://nordlysco.dk/emne-kronik-debat.html"')
s = s.replace('<span>Kultur</span>', '<span>Kronik &amp; Debat</span>')
s = s.replace('<h1>Kultur</h1>', '<h1>Kronik &amp; Debat</h1>')
s = s.replace('<p class="emne-kort">Portrætter, kulturhistorie og underholdningens bagland.</p>',
              '<p class="emne-kort">Kronikker, debatindlæg og ledere.</p>')
s = s.replace('<p class="emne-tal">2 artikler · nyeste først</p>',
              '<p class="emne-tal">6 artikler · nyeste først</p>')

cards = '\n'.join([
    card(SLUG, SLUG + '/delekort-1200x630.jpg', ALT,
         'Kronik · Samfund &amp; Teknologi', '15. dec. 2026', '20 min', T, DEK),
    card('us-and-them-danmark-klogere-end-busreklamer-2026',
         'us-and-them-2026/movia-bus-vesterbrogade.jpg',
         'Københavnsk Movia-linje 7A på Vesterbrogade mellem etageejendomme og cyklister',
         'Leder · Samfund &amp; Demokrati', '30. nov. 2026', '4 min',
         '»Us and Them«: Danmark er klogere end banale busreklamer',
         'Fra os-og-dem-retorik til partier, der tapetserer bybusser med løftet om at holde af dyr, undervurderer Christiansborg ofte vælgerne.'),
    card('hertil-og-ikke-laengere',
         'hertil-2026/imperiets-storhedstid-og-nedfald.jpg',
         'Imperiets storhedstid og nedfald — Persien, Rom, Det Britiske Imperium og USA',
         'Samfund &amp; Retsstat · Interviewserie', '26. nov. 2026', '12 min',
         'Hertil og ikke længere',
         'Hvad er det, vi stræber efter, når vi bryder menneskerettighederne for at opretholde en lov?'),
    card('debat-voldsoffer-erstatningssystemet-svigter',
         'voldsoffer-debat/domhuset-nytorv-med-lov.jpg',
         'Domhuset på Nytorv i København med indskriften MED LOV SKAL MAN LAND BYGGE over søjlegangen',
         'Debatindlæg · Samfund &amp; Retsstat', '13. nov. 2026', '5 min',
         'Når volden ødelægger arbejdsevnen, men staten fralægger sig ansvaret: Erstatningssystemet svigter voldsofre',
         'Den ene del af systemet har tilkendt mig førtidspension på grund af alvorlige hovedskader og kognitive senfølger efter grov vold.'),
    card('editorial-disclose-machines', 'newsroom-night-desk.jpg', 'Redaktionsbord om natten',
         'Leder', '6. nov. 2026', '7 min',
         'Leder: Nyheder bør oplyse om deres maskiner',
         'Hvis en model har hjulpet med at skrive den, fortjener læserne at vide det.'),
    card('kronik-to-aartier-i-skyggen', 'protokol/politi-ved-demonstration.jpg',
         'Politi ved en demonstration i Kolding, 2015',
         'Kronik · Samfund', '27. sep. 2026', '14 min',
         'Kronik: To årtier i skyggen af statens magt',
         'Fra masseanholdelserne under COP15 til Højesterets dom om nøgenvisitation i 2025: Politiets beføjelser er vokset støt, mens kontrollen med dem er haltet bagefter.'),
])

# Splice ved entydige ankre (Daly-lektionen: non-greedy regex lod gamle kort stå)
i0 = s.index('<div class="emne-liste">')
i1 = s.index('<p class="emne-fod">')
s = s[:i0] + '<div class="emne-liste">\n' + cards + '\n  </div>\n  ' + s[i1:]
assert len(re.findall(r'<article class="card">', s)) == 6, 'forkert kortantal'
# Footer-sektioner: kronik-link hvis ikke allerede der
if 'index.html#samfund">Kronik' not in s:
    s = s.replace('<h4 data-i18n="footer-sections">Sektioner</h4>',
                  '<h4 data-i18n="footer-sections">Sektioner</h4>\n        <a href="index.html#samfund">Kronik &amp; Debat</a>')
write('nordlysco-deploy/emne-kronik-debat.html', s)

# ---------------------------------------------------------------- index.html
p = 'nordlysco-deploy/index.html'
s = open(p, encoding='utf-8').read()
b0 = s.index('<div class="section-header" id="samfund">')
b1 = s.index('<div class="section-header" id="business">')
block = s[b0:b1]
# Nummerering skubbes (06→07 ... 01→02) kun inden for #samfund-blokken
for old, new in [('06', '07'), ('05', '06'), ('04', '05'), ('03', '04'), ('02', '03'), ('01', '02')]:
    anchor = '<div class="list-num">%s</div>' % old
    assert block.count(anchor) == 1, 'list-num %s ikke unik i samfund-blok' % old
    block = block.replace(anchor, '<div class="list-num">%s</div>' % new)
first = ('      <div class="list-item"><div class="list-num">01</div><div><span>Kronik · 15. dec 2026</span>'
         '<h4><a href="articles/%s.html" style="color:inherit">%s</a></h4></div></div>\n' % (SLUG, T))
row = block.index('<div class="list-row">') + len('<div class="list-row">')
block = block[:row] + '\n' + first + block[row:].lstrip('\n')
s = s[:b0] + block + s[b1:]
write(p, s)

# ---------------------------------------------------------------- emner.js (STOF)
p = 'nordlysco-deploy/assets/js/emner.js'
s = open(p, encoding='utf-8').read()
anchor = '  "kronik-debat": ['
assert s.count(anchor) == 1, 'STOF-kronik-debat ikke fundet'
entry = (
    '  "kronik-debat": [\n'
    '  {\n'
    '    "url": "articles/' + SLUG + '.html",\n'
    '    "titel": "' + T + '",\n'
    '    "dato": "2026-12-15",\n'
    '    "min": "20",\n'
    '    "kategori": "' + KAT + '"\n'
    '  },\n'
)
s = s.replace(anchor, entry)
write(p, s)

# ---------------------------------------------------------------- articles-index.js
p = 'nordlysco-deploy/assets/js/articles-index.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "title": "Golfens Wild Thing blev aldrig tæmmet:'
assert s.count(anchor) == 1, 'articles-index anchor'
entry = (
    '  {\n'
    '    "title": "' + T + '",\n'
    '    "cat": "' + KAT + '",\n'
    '    "url": "articles/' + SLUG + '.html",\n'
    '    "tags": "rigdom ondskab musk zuckerberg milliardærer empati rigdomspsykologi keltner piff kraus monopoly-eksperimentet vagusnerven anduril palantir lattice vaabenindustri deep state svingdor x meta instagram stemmeaktier aktionaerer ubs billionaire ambitions iran-krigen 2026 teheran netanyahu rogan hummus starlink hormuz midtvejsvalget kronik samfund teknologi"\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)

# ---------------------------------------------------------------- edition-data.js
p = 'nordlysco-deploy/assets/js/edition-data.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "title": "Golfens Wild Thing blev aldrig tæmmet:'
assert s.count(anchor) == 1, 'edition-data anchor'
entry = (
    '  {\n'
    '    "title": "' + T + '",\n'
    '    "category": "' + KAT + '",\n'
    '    "date": "2026-12-15",\n'
    '    "author": "Jonas Håkansson",\n'
    '    "minutes": 20,\n'
    '    "image": "' + SLUG + '/delekort-1200x630.jpg",\n'
    '    "alt": "' + ALT + '",\n'
    '    "deck": "' + DEK + '",\n'
    '    "url": "articles/' + SLUG + '.html",\n'
    '    "time": "22:00"\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)

# ---------------------------------------------------------------- meta-artikler.js
p = 'nordlysco-deploy/assets/js/meta-artikler.js'
s = open(p, encoding='utf-8').read()
anchor = '  {\n    "url": "articles/john-daly-portraet-2026.html",'
assert s.count(anchor) == 1, 'meta-artikler anchor'
entry = (
    '  {\n'
    '    "url": "articles/' + SLUG + '.html",\n'
    '    "forfatter": "Jonas Håkansson",\n'
    '    "titel": "' + T + '",\n'
    '    "kategori": "' + KAT + '",\n'
    '    "dato": "2026-12-15",\n'
    '    "tid": "22:00",\n'
    '    "min": 20,\n'
    '    "billede": "' + SLUG + '/delekort-1200x630.jpg",\n'
    '    "alt": "' + ALT + '",\n'
    '    "manchet": "' + DEK + '",\n'
    '    "emner": [\n'
    '      "kronik-debat",\n'
    '      "tech-ai",\n'
    '      "samfund",\n'
    '      "rigdom",\n'
    '      "magt",\n'
    '      "musk",\n'
    '      "zuckerberg",\n'
    '      "vaabenindustri",\n'
    '      "psykologi",\n'
    '      "iran"\n'
    '    ]\n'
    '  },\n'
)
s = s.replace(anchor, entry + anchor)
write(p, s)

# ---------------------------------------------------------------- global frisk ticker
pat = re.compile(r'(<div class="ticker-viewport"><div class="ticker-track" id="ticker-track">)(.*?)(</div></div>)', re.S)
n = 0
import glob
for f in glob.glob('nordlysco-deploy/**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    if 'ticker-track' not in s:
        continue
    prefix = '../' if '/articles/' in f or f.startswith('articles/') else ''

    def rebuild(m):
        lines = [m.group(1)]
        for slug, title in TICKER:
            lines.append('\n      <a href="%sarticles/%s.html">%s — Jonas Håkansson</a>' % (prefix, slug, title))
        lines.append('\n    ' + m.group(3))
        return ''.join(lines)

    s2, k = pat.subn(rebuild, s)
    if k and s2 != s:
        open(f, 'w', encoding='utf-8').write(s2)
        n += 1
print('FRISK TICKER i', n, 'HTML-filer')
print('WIRING DEL 1 FÆRDIG')
