#!/usr/bin/env python3
"""Maskinel kontrol af Nordlys & Co.s redaktionelle stilguide og artikelstruktur.

Kontrollerer en eller flere artikel-HTML-filer mod husets avisstandard:
  - Ordantal i brødteksten (<p> i .article-body):
      * 'solstraale' : 200–300 ord, 1–2 mellemrubrikker
      * 'kort'       : 200–350 ord, 1–2 mellemrubrikker, rubrik <= 10 ord
      * 'baggrund'   : 500–800 ord, mellemrubrik ca. hver 120–150 ord (3–7 stk.), rubrik <= 12 ord
  - Underrubrik (.article-dek): 2–3 sætninger, maks. 45 ord
  - Mellemrubrikker (<h2> i .article-body, ekskl. "Kilder"): maks. 5 ord pr. mellemrubrik
  - Brødtekstafsnit (<p> i .article-body, ekskl. .kilder): maks. 60 ord pr. afsnit

Brug:
  python3 tools/stilguide-tjek.py [--type auto|kort|baggrund|solstraale] fil1.html [fil2.html ...]
"""
import argparse
import pathlib
import re
import sys
from html import unescape


def strip_tags(html_frag: str) -> str:
    txt = re.sub(r"<[^>]+>", " ", html_frag)
    return re.sub(r"\s+", " ", unescape(txt)).strip()


def words(txt: str):
    return [w for w in re.split(r"\s+", txt.strip()) if re.search(r"\w", w)]


def check_file(path: pathlib.Path, forced_type: str) -> list[str]:
    html = path.read_text(encoding="utf-8", errors="replace")
    issues = []

    h1_m = re.search(r"<h1[^>]*>([\s\S]*?)</h1>", html, re.I)
    dek_m = re.search(r'<p[^>]*class="[^"]*\b(?:article-dek|dek)\b[^"]*"[^>]*>([\s\S]*?)</p>', html, re.I)
    body_m = re.search(r'<div[^>]*class="[^"]*\barticle-body\b[^"]*"[^>]*>([\s\S]*?)</article>', html, re.I)

    if not h1_m or not body_m:
        return [f"{path.name}: Kunne ikke finde <h1> eller .article-body"]

    h1_txt = strip_tags(h1_m.group(1))
    dek_txt = strip_tags(dek_m.group(1)) if dek_m else ""
    body_html = body_m.group(1)
    # Fjern faktabokse, figurer og kilde-sektion ved ordoptælling af selve brødteksten
    clean_body = re.sub(r"<aside\b[\s\S]*?</aside>", "", body_html, flags=re.I)
    clean_body = re.sub(r"<figure\b[\s\S]*?</figure>", "", clean_body, flags=re.I)
    clean_body = re.sub(r"<h2>\s*Kilder[\s\S]*$", "", clean_body, flags=re.I)

    paras = []
    for pm in re.finditer(r"<p(?P<attr>[^>]*)>(?P<inner>[\s\S]*?)</p>", clean_body, re.I):
        if "kilder" in (pm.group("attr") or ""):
            continue
        ptxt = strip_tags(pm.group("inner"))
        if ptxt:
            paras.append(ptxt)

    h2s = []
    for hm in re.finditer(r"<h2[^>]*>([\s\S]*?)</h2>", clean_body, re.I):
        htxt = strip_tags(hm.group(1))
        if htxt and not re.match(r"^kilder\b", htxt, re.I):
            h2s.append(htxt)

    total_words = sum(len(words(p)) for p in paras)
    is_sol = forced_type == "solstraale" or bool(re.search(r'name=["\']nordlys:solstraale["\']', html, re.I))
    if forced_type in ("kort", "baggrund", "solstraale"):
        kind = forced_type
    elif is_sol:
        kind = "solstraale"
    else:
        kind = "kort" if total_words <= 420 else "baggrund"

    # 1. Ordantal
    if kind == "solstraale" and not (200 <= total_words <= 300):
        issues.append(f"Ordantal={total_words} (solstrålehistorie skal være 200–300 ord)")
    elif kind == "kort" and not (200 <= total_words <= 350):
        issues.append(f"Ordantal={total_words} (kort nyheds-/sensationsartikel skal være 200–350 ord)")
    elif kind == "baggrund" and not (500 <= total_words <= 800):
        issues.append(f"Ordantal={total_words} (baggrund/leder skal være 500–800 ord)")

    # 2. Rubrik
    h1_wc = len(words(h1_txt))
    max_h1 = 10 if kind in ("kort", "solstraale") else 12
    if h1_wc > max_h1:
        issues.append(f"Rubrik har {h1_wc} ord (maks. {max_h1} ord): »{h1_txt}«")

    # 3. Underrubrik (manchet)
    if not dek_txt:
        issues.append("Mangler underrubrik (.article-dek)")
    else:
        dek_wc = len(words(dek_txt))
        dek_clean = re.sub(r"\b(\d+|kl|ca|dr|mio|mia|nr|bl\.a|f\.eks)\.\s+", r"\1 ", dek_txt.strip(), flags=re.I)
        dek_sents = [s for s in re.split(r"[.!?]+(?:\s+|$)", dek_clean) if s.strip()]
        if dek_wc > 45:
            issues.append(f"Underrubrik har {dek_wc} ord (maks. 45 ord)")
        if not (2 <= len(dek_sents) <= 3):
            issues.append(f"Underrubrik har {len(dek_sents)} sætninger (skal være 2–3 sætninger)")

    # 4. Mellemrubrikker
    if kind in ("kort", "solstraale") and not (1 <= len(h2s) <= 2):
        issues.append(f"Antal mellemrubrikker={len(h2s)} (korte artikler skal have 1–2 mellemrubrikker)")
    elif kind == "baggrund":
        min_h2 = max(3, total_words // 175)
        max_h2 = max(7, (total_words // 105) + 1)
        if not (min_h2 <= len(h2s) <= max_h2):
            issues.append(f"Antal mellemrubrikker={len(h2s)} for {total_words} ord (forventet ca. hver 120–150 ord: {min_h2}–{max_h2})")
    for h in h2s:
        hwc = len(words(h))
        if hwc > 5:
            issues.append(f"Mellemrubrik har {hwc} ord (maks. 5 ord): »{h}«")

    # 5. Afsnitslængde
    for idx, p in enumerate(paras, 1):
        pwc = len(words(p))
        if pwc > 60:
            issues.append(f"Afsnit #{idx} har {pwc} ord (maks. 60 ord): »{p[:65]}…«")

    print(
        f"[{path.name}] type={kind} | ord={total_words} | rubrik={h1_wc} ord ({len(h1_txt)} tegn) | "
        f"manchet={len(words(dek_txt))} ord | mellemrubrikker={len(h2s)} | maks-afsnit={max((len(words(p)) for p in paras), default=0)} ord"
    )
    return issues


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--type", default="auto", choices=["auto", "kort", "baggrund", "solstraale"])
    ap.add_argument("files", nargs="+")
    args = ap.parse_args()

    all_issues = []
    for f in args.files:
        p = pathlib.Path(f)
        errs = check_file(p, args.type)
        for e in errs:
            all_issues.append(f"{p.name}: {e}")

    if all_issues:
        print("\nSTILGUIDE-AFVIGELSER:")
        for e in all_issues:
            print("  -", e)
        sys.exit(1)
    print("\nOK: Alle kontrollerede filer overholder den redaktionelle stilguide 100 %.")


if __name__ == "__main__":
    main()
