#!/usr/bin/env python3
# Wiring del 2 (sidste): rss.xml, news-sitemap.xml, sitemap.xml,
# verify-liste i deploy-nordlysco.yml (linjevis — ingen YAML-backslash-join,
# som gav fejl i en tidligere cyklus) og globale ?v=20261215g-bumps.

import glob
import re

T = 'Hvorfor bliver rige mennesker onde? Musk ler midt i krigen, og Zuckerberg er det perfekte eksempel'
SLUG = 'hvorfor-bliver-rige-mennesker-onde-2026'
DEK = ('Den 28. februar 2026 faldt raketterne over Teheran, gengældelsen ramte israelske byer — og '
       'manden bag X fejrede, at platformen aldrig havde haft flere brugere. Det er ikke tilfældigt. '
       'Forskningen om rigdom og adfærd har i årevis forudsagt den slags fritfald, og Mark Zuckerberg '
       'er det skarpeste eksempel på, hvor systematisk det sker.')
KAT = 'Kronik · Samfund & Teknologi'
ALT = 'AI-genereret delekort: gyldne vægtskåle med en mikrofon i den ene og en lille overvågningsdrone i den anden'
URL = 'https://nordlysco.dk/articles/' + SLUG + '.html'
IMGURL = 'https://nordlysco.dk/assets/img/' + SLUG + '/delekort-1200x630.jpg'


def insert_before(path, anchor, block):
    s = open(path, encoding='utf-8').read()
    if block in s:
        print('ALLEREDE INDSAT:', path)
        return
    assert s.count(anchor) == 1, 'anchor ikke unik i ' + path
    s = s.replace(anchor, block + anchor)
    open(path, 'w', encoding='utf-8').write(s)
    print('OPDATERET:', path)


# ---------------------------------------------------------------- rss.xml
rss_item = (
    '  <item><title>' + T + '</title><link>' + URL + '</link>'
    '<guid isPermaLink="true">' + URL + '</guid>'
    '<description>' + DEK + '</description>'
    '<dc:creator>Jonas Håkansson</dc:creator><category>' + KAT + '</category>'
    '<pubDate>Tue, 15 Dec 2026 22:00:00 +0100</pubDate>'
    '<media:content url="' + IMGURL + '" medium="image"><media:description type="plain">' + ALT + '</media:description></media:content>'
    '<enclosure url="https://nordlysco.dk/assets/audio/' + SLUG + '.mp3" length="0" type="audio/mpeg"/></item>\n'
)
insert_before('nordlysco-deploy/rss.xml',
              '  <item><title>Golfens Wild Thing blev aldrig tæmmet:', rss_item)

# ---------------------------------------------------------------- news-sitemap.xml
news_item = (
    '  <url><loc>' + URL + '</loc><news:news><news:publication>'
    '<news:name>Nordlys &amp; Co.</news:name><news:language>da</news:language></news:publication>'
    '<news:publication_date>2026-12-15T22:00:00+01:00</news:publication_date>'
    '<news:title>' + T + '</news:title></news:news>'
    '<image:image><image:loc>' + IMGURL + '</image:loc></image:image></url>\n'
)
insert_before('nordlysco-deploy/news-sitemap.xml',
              '  <url><loc>https://nordlysco.dk/articles/john-daly-portraet-2026.html</loc>',
              news_item)

# ---------------------------------------------------------------- sitemap.xml
sitemap_item = (
    '  <url><loc>' + URL + '</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority>'
    '<image:image><image:loc>' + IMGURL + '</image:loc>'
    '<image:title>' + T + '</image:title>'
    '<image:caption>' + ALT + '</image:caption></image:image></url>\n'
)
insert_before('nordlysco-deploy/sitemap.xml',
              '  <url><loc>https://nordlysco.dk/articles/john-daly-portraet-2026.html</loc>',
              sitemap_item)

# ---------------------------------------------------------------- verify-liste (linjevis)
p = '.github/workflows/deploy-nordlysco.yml'
s = open(p, encoding='utf-8').read()
repl = [
    ('https://nordlysco.dk/articles/john-daly-portraet-2026.html',
     'https://nordlysco.dk/articles/' + SLUG + '.html'),
    ('https://nordlysco.dk/emne-kultur.html',
     'https://nordlysco.dk/emne-kronik-debat.html'),
    ('https://nordlysco.dk/assets/img/john-daly-portraet-2026/delekort-1200x630.jpg',
     'https://nordlysco.dk/assets/img/' + SLUG + '/delekort-1200x630.jpg'),
    ('https://nordlysco.dk/assets/img/john-daly-portraet-2026/hero-wanamaker-1991.jpg',
     'https://nordlysco.dk/assets/img/' + SLUG + '/hero-musk-netanyahu-live-2023.jpg'),
    ('https://nordlysco.dk/assets/audio/john-daly-portraet-2026.mp3',
     'https://nordlysco.dk/assets/audio/' + SLUG + '.mp3'),
]
for old, new in repl:
    assert s.count(old) == 1, 'verify-URL ikke unik: ' + old
    s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)
print('OPDATERET:', p, '(verify-liste: 14 URLs)')

# ---------------------------------------------------------------- globale ?v=-bumps
pat = re.compile(r'(sprog-mirakler-2026|emner|meta-artikler|edition-data|articles-index)\.js\?v=[A-Za-z0-9]+')
n = 0
for f in glob.glob('nordlysco-deploy/**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    s2 = pat.sub(lambda m: m.group(1) + '.js?v=20261215g', s)
    if s2 != s:
        open(f, 'w', encoding='utf-8').write(s2)
        n += 1
print('?v=20261215g-bump i', n, 'HTML-filer')
print('WIRING DEL 2 FÆRDIG')
