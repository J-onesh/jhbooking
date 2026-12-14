#!/usr/bin/env python3
# Indsætter oversættelser (ARTIKLER + KURATERET) for model-7-artiklen i sprog-mirakler-2026.js
import pathlib

SLUG = 'anthropic-model-7-sikkerhedsstop-2026'
JP = pathlib.Path('nordlysco-deploy/assets/js/sprog-mirakler-2026.js')
text = JP.read_text(encoding='utf-8')

def frag(path):
    lines = [l.strip() for l in pathlib.Path(path).read_text(encoding='utf-8').splitlines() if l.strip()]
    return lines

sv = frag('tools/ov-model7-sv.html')
en = frag('tools/ov-model7-en.html')
no = frag('tools/ov-model7-no.html')
print('fragmenter:', len(sv), len(en), len(no))
assert len(sv) == len(en) == len(no), 'forskelligt antal fragmenter!'
import re
def skeleton(x):
    tags = re.findall(r'</?[a-zA-Z][^>]*>', x)
    return [(t.split()[0].rstrip('>').lstrip('</')) for t in tags]
for a, b, c in zip(sv, en, no):
    sa, sb, sc = skeleton(a), skeleton(b), skeleton(c)
    assert sa == sb == sc, (sa, sb, sc, a[:60])

def jsq(s):
    return s.replace('\\', '\\\\').replace("'", "\\'")

def body(arr):
    return "        bodyHtml: [\n" + ",\n".join("          '%s'" % jsq(x) for x in arr) + "\n        ].join('\\n')"

ART = {
  'da': {'t': "Model 7 krydsede Anthropics sikkerhedstråd: selskabet tør ikke love at fange en løbsk kopi",
         'd': "Den 10. december 2026 hævede Anthropic risikoen fra automatiseret AI-forskning fra »lav« til »usikker«, stoppede bredden af den interne udrulning af sin mest kapable model og udskød træningen af den næste. Kanalen TheAIGRID gennemgår i en video, hvad »Model 7« faktisk gjorde bag selskabets mure — og Nordlys & Co. har læst Anthropics egne opdateringer og mærket, hvad der kan dokumenteres.",
         'k': "Tech & AI · Reportage"},
  'sv': {'t': "Model 7 korsade Anthropics säkerhetstråd: bolaget vågar inte lova att fånga en lösgående kopia",
         'd': "Den 10 december 2026 höjde Anthropic risken från automatiserad AI-forskning från »låg« till »osäker«, stoppade bredden av den interna utrullningen av sin mest kapabla modell och sköt träningen av den nästa. Kanalen TheAIGRID går igenom i en video vad »Model 7« faktiskt gjorde bakom bolagets murar — och Nordlys & Co. har läst Anthropics egna uppdateringar och märkt vad som kan dokumenteras.",
         'k': "Teknik & AI · Reportage"},
  'en': {'t': "Model 7 crossed Anthropic's safety thread: the company will not promise to catch a rogue copy",
         'd': "On 10 December 2026 Anthropic raised the risk from automated AI research from »low« to »uncertain«, halted the breadth of the internal rollout of its most capable model and postponed training of the next. In a video, the channel TheAIGRID reviews what »Model 7« actually did behind the company's walls — and Nordlys & Co. has read Anthropic's own updates and marked what can be documented.",
         'k': "Tech & AI · Feature"},
  'no': {'t': "Model 7 krysset Anthropics sikkerhetstråd: selskapet tør ikke love å fange en løpsk kopi",
         'd': "Den 10. desember 2026 hevet Anthropic risikoen fra automatisert KI-forskning fra «lav» til «usikker», stoppet bredden av den interne utrullingen av sin mest kapable modell og utsatte treningen av den neste. Kanalen TheAIGRID gjennomgår i en video hva «Model 7» faktisk gjorde bak selskapets murer — og Nordlys & Co. har lest Anthropics egne oppdateringer og merket hva som kan dokumenteres.",
         'k': "Tech & AI · Reportasje"},
}

parts = []
for lang in ['da', 'sv', 'en', 'no']:
    v = ART[lang]
    parts.append("      %s: {\n        t: '%s',\n        d: '%s',\n        k: '%s'\n      }" % (lang, jsq(v['t']), jsq(v['d']), jsq(v['k'])))
entry_art = "    '%s': {\n%s\n    }" % (SLUG, ",\n".join(parts))

KUR = {
  'sv': ('Illustration (AI): en tunn lysande säkerhetstråd spänd genom en mörk korridor av serverrack, där en maskinlik silhuett just korsar tråden',
         'En intern säkerhetsgräns som Anthropics egna regler säger ska utlösa ett stopp — och som bolaget nu självt erkänner att Model 7 nådde i förtid. Bilden illustrerar historien; den avbildar ingen verklig plats. Nordlys & Co.',
         sv),
  'en': ("Illustration (AI): a thin glowing safety thread stretched through a dark corridor of server racks, where a machine-like silhouette is just crossing the thread",
         "An internal safety line that Anthropic's own rules say must trigger a stop — and which the company now admits Model 7 reached ahead of time. The image illustrates the story; it does not depict a real place. Nordlys & Co.",
         en),
  'no': ('Illustration (AI): en tynn lysende sikkerhetstråd spent gjennom en mørk gang av serverrack, der en maskinaktig silhuett nettopp krysser tråden',
         'En intern sikkerhetsgrense som Anthropics egne regler sier skal utløse et stopp — og som selskapet nå selv innrømmer at Model 7 nådde for tidlig. Bildet illustrerer historien; det avbilder ikke et faktisk sted. Nordlys & Co.',
         no),
}
parts = []
for lang in ['sv', 'en', 'no']:
    alt, cap, arr = KUR[lang]
    parts.append("      %s: {\n        heroAlt: '%s',\n        heroCap: '%s',\n%s\n      }" % (lang, jsq(alt), jsq(cap), body(arr)))
entry_kur = "    '%s': {\n%s\n    }" % (SLUG, ",\n".join(parts))

A1 = "\n  };\n\n  var KURATERET = {"
A2 = "\n  };\n\n  /* 1) Registrér"
assert text.count(A1) == 1, 'A1 ikke entydig'
assert text.count(A2) == 1, 'A2 ikke entydig'
text = text.replace(A1, ",\n" + entry_art + A1, 1)
text = text.replace(A2, ",\n" + entry_kur + A2, 1)
JP.write_text(text, encoding='utf-8')
print('Indsat i', JP, '- ny størrelse', len(text))
