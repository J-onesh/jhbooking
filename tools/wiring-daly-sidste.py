#!/usr/bin/env python3
# Wiring del 3 (sidste): rss.xml, news-sitemap.xml, sitemap.xml,
# verify-liste i deploy-nordlysco.yml og globale ?v=-bumps for de ændrede JS-filer.
# BS = chr(92) bruges til YAML'ens linjeafslutninger (se logbogens lektion).

import glob
import re

T = 'Golfens Wild Thing blev aldrig tæmmet: Portræt af John Daly og karrieren som persona'
SLUG = 'john-daly-portraet-2026'
DEK = ('Niende reserve, natkørsel fra Memphis og en pokal fejret i en McDonald’s-limo. John Daly '
       'vandt to majors på fire år, tabte omkring 50 millioner dollar på spil og blev afvist af '
       'golfens etablissement — og af ingen andre end sig selv. Portrættet af den figur, der '
       'blev større end sit cv.')
ALT = 'AI-genereret delekort: sølvbæger, driver og golfbold'
URL = 'https://nordlysco.dk/articles/' + SLUG + '.html'
IMGURL = 'https://nordlysco.dk/assets/img/' + SLUG + '/delekort-1200x630.jpg'
BS = chr(92)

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
    '<dc:creator>Jonas Håkansson</dc:creator><category>Kultur · Portræt</category>'
    '<pubDate>Tue, 15 Dec 2026 19:00:00 +0100</pubDate>'
    '<media:content url="' + IMGURL + '" medium="image"><media:description type="plain">' + ALT + '</media:description></media:content>'
    '<enclosure url="https://nordlysco.dk/assets/audio/' + SLUG + '.mp3" length="0" type="audio/mpeg"/></item>\n'
)
insert_before('nordlysco-deploy/rss.xml',
              '  <item><title>Et skjult våben mod hustruen?', rss_item)

# ---------------------------------------------------------------- news-sitemap.xml
news_item = (
    '  <url><loc>' + URL + '</loc><news:news><news:publication>'
    '<news:name>Nordlys &amp; Co.</news:name><news:language>da</news:language></news:publication>'
    '<news:publication_date>2026-12-15T19:00:00+01:00</news:publication_date>'
    '<news:title>' + T + '</news:title></news:news>'
    '<image:image><image:loc>' + IMGURL + '</image:loc></image:image></url>\n'
)
insert_before('nordlysco-deploy/news-sitemap.xml',
              '  <url><loc>https://nordlysco.dk/articles/joe-kent-havana-syndrom-hustru-2026.html</loc>',
              news_item)

# ---------------------------------------------------------------- sitemap.xml
sitemap_item = (
    '  <url><loc>' + URL + '</loc><lastmod>2026-12-15</lastmod><priority>0.8</priority>'
    '<image:image><image:loc>' + IMGURL + '</image:loc>'
    '<image:title>' + T + '</image:title>'
    '<image:caption>' + ALT + '</image:caption></image:image></url>\n'
)
insert_before('nordlysco-deploy/sitemap.xml',
              '  <url><loc>https://nordlysco.dk/articles/joe-kent-havana-syndrom-hustru-2026.html</loc>',
              sitemap_item)

# ---------------------------------------------------------------- verify-liste
p = '.github/workflows/deploy-nordlysco.yml'
s = open(p, encoding='utf-8').read()
EOL = ' ' + BS
old_urls = [
    '            "https://nordlysco.dk/articles/joe-kent-havana-syndrom-hustru-2026.html"',
    '            "https://nordlysco.dk/assets/img/joe-kent-havana-syndrom-hustru-2026/delekort-1200x630.jpg"',
    '            "https://nordlysco.dk/assets/img/joe-kent-havana-syndrom-hustru-2026/kent-familie-heather.jpg"',
    '            "https://nordlysco.dk/assets/img/joe-kent-havana-syndrom-hustru-2026/joe-kent-x-video.jpg"',
    '            "https://nordlysco.dk/assets/audio/joe-kent-havana-syndrom-hustru-2026.mp3"',
    '            "https://nordlysco.dk/assets/js/sprog-mirakler-2026.js"',
    '            "https://nordlysco.dk/assets/js/edition-data.js"',
    '            "https://nordlysco.dk/assets/js/meta-artikler.js"',
    '            "https://nordlysco.dk/assets/js/articles-index.js"',
    '            "https://nordlysco.dk/rss.xml"',
    '            "https://nordlysco.dk/news-sitemap.xml"',
    '            "https://nordlysco.dk/sitemap.xml"',
    '            "https://nordlysco.dk/"; do',
]
new_urls = [
    '            "https://nordlysco.dk/articles/' + SLUG + '.html"',
    '            "https://nordlysco.dk/emne-kultur.html"',
    '            "https://nordlysco.dk/assets/img/' + SLUG + '/delekort-1200x630.jpg"',
    '            "https://nordlysco.dk/assets/img/' + SLUG + '/hero-wanamaker-1991.jpg"',
    '            "https://nordlysco.dk/assets/audio/' + SLUG + '.mp3"',
    '            "https://nordlysco.dk/assets/js/sprog-mirakler-2026.js"',
    '            "https://nordlysco.dk/assets/js/emner.js"',
    '            "https://nordlysco.dk/assets/js/edition-data.js"',
    '            "https://nordlysco.dk/assets/js/meta-artikler.js"',
    '            "https://nordlysco.dk/assets/js/articles-index.js"',
    '            "https://nordlysco.dk/rss.xml"',
    '            "https://nordlysco.dk/news-sitemap.xml"',
    '            "https://nordlysco.dk/sitemap.xml"',
    '            "https://nordlysco.dk/"; do',
]
old_block = (EOL + '\n').join(old_urls)
new_block = (EOL + '\n').join(new_urls)
assert s.count(old_block) == 1, 'verify-blok ikke fundet 1:1'
s = s.replace(old_block, new_block)
open(p, 'w', encoding='utf-8').write(s)
print('OPDATERET:', p, '(verify-liste: 14 URLs)')

# ---------------------------------------------------------------- globale ?v=-bumps
JS = ['sprog-mirakler-2026.js', 'emner.js', 'meta-artikler.js', 'edition-data.js', 'articles-index.js']
pat = re.compile(r'(sprog-mirakler-2026|emner|meta-artikler|edition-data|articles-index)\.js\?v=[A-Za-z0-9]+')
n = 0
for f in glob.glob('nordlysco-deploy/**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    s2 = pat.sub(lambda m: m.group(1) + '.js?v=20261215b', s)
    if s2 != s:
        open(f, 'w', encoding='utf-8').write(s2)
        n += 1
print('?v=-bump i', n, 'HTML-filer')
print('WIRING DEL 3 FÆRDIG')
