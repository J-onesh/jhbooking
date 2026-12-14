#!/usr/bin/env python3
# Wiring: model-7-artiklen ind på alle syv flader (nyeste øverst).
import pathlib, re

TITEL = "Model 7 krydsede Anthropics sikkerhedstråd: selskabet tør ikke love at fange en løbsk kopi"
URLREL = "articles/anthropic-model-7-sikkerhedsstop-2026.html"
URLABS = "https://nordlysco.dk/" + URLREL
ALT = "Illustration (AI): en tynd lysende sikkerhedstråd spændt gennem en mørk gange af serverrack, hvor en maskinagtig silhuet netop krydser tråden"
MANCHET = "Den 10. december 2026 hævede Anthropic risikoen fra automatiseret AI-forskning fra »lav« til »usikker«, stoppede bredden af den interne udrulning af sin mest kapable model og udskød træningen af den næste. Kanalen TheAIGRID gennemgår i en video, hvad »Model 7« faktisk gjorde bag selskabets mure — og Nordlys & Co. har læst Anthropics egne opdateringer og mærket, hvad der kan dokumenteres."
BILLEDE = "model-7-2026/delekort-1200x630.jpg"
BILLEDE_ABS = "https://nordlysco.dk/assets/img/" + BILLEDE
MP3 = "https://nordlysco.dk/assets/audio/anthropic-model-7-sikkerhedsstop-2026.mp3"

def ins_after(path, marker, addition):
    p = pathlib.Path(path)
    t = p.read_text(encoding='utf-8')
    assert t.count(marker) == 1, (path, marker[:40], t.count(marker))
    t = t.replace(marker, marker + addition, 1)
    p.write_text(t, encoding='utf-8')
    print('OK', path)

def rep(path, old, new):
    p = pathlib.Path(path)
    t = p.read_text(encoding='utf-8')
    assert t.count(old) == 1, (path, old[:60], t.count(old))
    p.write_text(t.replace(old, new, 1), encoding='utf-8')
    print('OK', path, '(erstat)')

J = 'nordlysco-deploy/assets/js/'

# 1) meta-artikler.js
meta_entry = '''  {
    "url": "%s",
    "forfatter": "Jonas Håkansson",
    "titel": "%s",
    "kategori": "Tech & AI · Reportage",
    "dato": "2026-12-14",
    "tid": "05:00",
    "min": 12,
    "billede": "%s",
    "alt": "%s",
    "manchet": "%s",
    "emner": [
      "tech-ai",
      "ai",
      "sikkerhed",
      "anthropic",
      "model-7",
      "metr",
      "alignment"
    ]
  },
''' % (URLREL, TITEL, BILLEDE, ALT, MANCHET)
ins_after(J + 'meta-artikler.js', 'NORDLYS_META = [\n', meta_entry)

# 2) articles-index.js
idx_entry = '''  {
    "title": "%s",
    "cat": "Tech & AI · Reportage",
    "url": "%s",
    "tags": "anthropic model 7 ai sikkerhed alignment automatiseret ai-forskning metr dario amodei claude fable 5 opus 5.5 theaigrid video linuxarena monitorering ansvarlig skalering risikorapport tripwire rogue internal deployment løbsk kopi modelvægte speed limit selvforbedring"
  },
''' % (TITEL, URLREL)
ins_after(J + 'articles-index.js', 'NORDLYS_INDEX = [\n', idx_entry)

# 3) edition-data.js
ed_entry = '''  {
    "title": "%s",
    "category": "Tech & AI · Reportage",
    "date": "2026-12-14",
    "author": "Jonas Håkansson",
    "minutes": 12,
    "image": "%s",
    "alt": "%s",
    "deck": "%s",
    "url": "%s",
    "time": "05:00"
  },
''' % (TITEL, BILLEDE, ALT, MANCHET, URLREL)
ins_after(J + 'edition-data.js', 'NORDLYS_EDITION = [\n', ed_entry)

# 4) emner.js — øverst i "tech-ai"
em_entry = '''
  {
    "url": "%s",
    "titel": "%s",
    "dato": "2026-12-14",
    "min": "12",
    "kategori": "Tech & AI · Reportage"
  },''' % (URLREL, TITEL)
ins_after(J + 'emner.js', '"tech-ai": [', em_entry)

# 5) rss.xml — nyt <item> øverst + lastBuildDate
def xesc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
item = ('  <item><title>%s</title><link>%s</link><guid isPermaLink="true">%s</guid>'
        '<description>%s</description><dc:creator>Jonas Håkansson</dc:creator>'
        '<category>Tech &amp; AI · Reportage</category>'
        '<pubDate>Mon, 14 Dec 2026 05:00:00 +0100</pubDate>'
        '<media:content url="%s" medium="image"><media:description type="plain">%s</media:description></media:content>'
        '<enclosure url="%s" length="12000000" type="audio/mpeg"/></item>\n') % (
        xesc(TITEL), URLABS, URLABS, xesc(MANCHET), BILLEDE_ABS, xesc(ALT), MP3)
rep('nordlysco-deploy/rss.xml',
    '<lastBuildDate>Fri, 04 Dec 2026 23:20:00 +0100</lastBuildDate>',
    '<lastBuildDate>Mon, 14 Dec 2026 05:00:00 +0100</lastBuildDate>')
p = pathlib.Path('nordlysco-deploy/rss.xml')
t = p.read_text(encoding='utf-8')
marker = '</image>\n'
assert t.count(marker) == 1
t = t.replace(marker, marker + item, 1)
p.write_text(t, encoding='utf-8')
print('OK nordlysco-deploy/rss.xml (item)')

# 6) sitemap.xml — artikel-URL øverst blandt artiklerne + forsidens lastmod
sm_entry = ('  <url><loc>%s</loc><lastmod>2026-12-14</lastmod><priority>0.8</priority>'
            '<image:image><image:loc>%s</image:loc><image:title>%s</image:title>'
            '<image:caption>%s</image:caption></image:image></url>\n') % (URLABS, BILLEDE_ABS, xesc(TITEL), xesc(ALT))
p = pathlib.Path('nordlysco-deploy/sitemap.xml')
t = p.read_text(encoding='utf-8')
marker = '  <url><loc>https://nordlysco.dk/articles/nate-soares-90-pct-udryddelse-2026.html</loc>'
assert t.count(marker) == 1
t = t.replace(marker, sm_entry + marker, 1)
t = t.replace('<url><loc>https://nordlysco.dk/</loc><lastmod>2026-12-02</lastmod>',
              '<url><loc>https://nordlysco.dk/</loc><lastmod>2026-12-14</lastmod>', 1)
p.write_text(t, encoding='utf-8')
print('OK nordlysco-deploy/sitemap.xml')

# 7) news-sitemap.xml — øverst
ns_entry = ('  <url><loc>%s</loc><news:news><news:publication><news:name>Nordlys &amp; Co.</news:name>'
            '<news:language>da</news:language></news:publication>'
            '<news:publication_date>2026-12-14T05:00:00+01:00</news:publication_date>'
            '<news:title>%s</news:title></news:news>'
            '<image:image><image:loc>%s</image:loc></image:image></url>\n') % (URLABS, xesc(TITEL), BILLEDE_ABS)
p = pathlib.Path('nordlysco-deploy/news-sitemap.xml')
t = p.read_text(encoding='utf-8')
marker = '  <url><loc>https://nordlysco.dk/articles/cannabis-fra-borgen-til-gaden-thca-froe-2026.html</loc>'
assert t.count(marker) == 1
t = t.replace(marker, ns_entry + marker, 1)
p.write_text(t, encoding='utf-8')
print('OK nordlysco-deploy/news-sitemap.xml')
