#!/usr/bin/env python3
"""
render_audio.py — Render Nordlys & Co.-artikler som MP3-lyd med lokal TTS (Piper).

Designer til at køre på JERES egen maskine/server (se README.md). Artiklerne
indlæses fra nordlysco-deploy/articles/*.html og renderes til
nordlysco-deploy/assets/audio/<slug>.mp3, som lyd-afspiller.js finder automatisk.

Forbrug:
  python3 tools/tts/render_audio.py                 # render alle artikler med manglende/forældet lyd
  python3 tools/tts/render_audio.py --force         # render alle igen
  python3 tools/tts/render_audio.py --article <slug># render kun én artikel
  python3 tools/tts/render_audio.py --engine dummy --out-dir /tmp/tts-test   # selvtest uden motor/model

Krav (se README.md):
  pip install piper-tts lameenc
  python3 -m piper.download_voices da_DK-talesyntese-medium --data-dir tools/tts/models
"""
import argparse
import array
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import wave
from html import unescape
from html.parser import HTMLParser

try:
    import lameenc
except ImportError:
    lameenc = None

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ARTICLES_DIR = os.path.join(ROOT, "nordlysco-deploy", "articles")
DEFAULT_OUT = os.path.join(ROOT, "nordlysco-deploy", "assets", "audio")
MODEL_GLOBS = [
    os.environ.get("PIPER_MODEL", ""),
    os.path.join(ROOT, "tools", "tts", "models", "**", "da_DK-*.onnx"),
    os.path.expanduser("~/.cache/piper/**/da_DK-*.onnx"),
]

# ----------------------------------------------------------------------------
# Tekst-udtræk fra artikel-HTML (spejler .audio-work/extract.py)
# ----------------------------------------------------------------------------
VOID = {"img", "br", "hr", "input", "meta", "link", "source", "area", "base",
        "col", "embed", "track", "wbr"}
SKIP_TAGS = {"script", "style", "nav", "figure", "aside", "form", "button",
             "noscript", "template", "svg", "iframe", "select", "video",
             "audio", "canvas", "sup"}
BLOCKS = {"p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "blockquote", "div",
          "section", "article", "figcaption", "tr"}
REF_RE = re.compile(
    r"^(centrale\s+)?kilder\s+og\s+referencer$|^kilder\s+og\s+referencer$"
    r"|^referencer$|^fodnoter$|^noter$", re.I)


class BodyParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.buf = []
        self.paras = []

    def eff(self):
        cap = any(f["cap"] for f in self.stack)
        skip = any(f["skip"] for f in self.stack)
        return cap and not skip

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        cls = (dict(attrs).get("class") or "")
        pcap = self.stack[-1]["cap"] if self.stack else False
        pskip = self.stack[-1]["skip"] if self.stack else False
        # Legacy-markup: ældre artikler bruger class="body"/class="head" i
        # stedet for skablens article-body/article-head (fx operation-highjump
        # og alles-laegehus). Begge former skal give taletekst.
        legacy_body = bool(re.search(r"(^|\s)body(\s|$)", cls))
        cap = pcap or (tag in ("div", "section", "article", "main")
                       and ("article-body" in cls or legacy_body))
        skip = pskip or tag in SKIP_TAGS
        if tag in BLOCKS and self.eff():
            self.flush()
        self.stack.append({"tag": tag, "cap": cap, "skip": skip})

    def handle_startendtag(self, tag, attrs):
        if tag in VOID:
            return
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        idx = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i]["tag"] == tag:
                idx = i
                break
        if idx is None:
            return
        was_eff = self.eff()
        was_block = tag in BLOCKS and tag not in SKIP_TAGS
        del self.stack[idx:]
        if was_eff and was_block:
            self.flush()

    def handle_data(self, data):
        if self.eff():
            self.buf.append(data)

    def flush(self):
        t = " ".join("".join(self.buf).split())
        self.buf = []
        if t:
            self.paras.append(t)


def _clean_inline(x):
    if not x:
        return ""
    return " ".join(unescape(re.sub(r"<[^>]+>", "", x)).split())


def extract_reading_text(html_path):
    """HTML -> (titel, dek, samlet taletekst)."""
    s = open(html_path, encoding="utf-8").read()
    # Kildelinjen er metadata, ikke taletekst
    s = re.sub(r'(?s)<p class="kilder">.*?</p>', " ", s)
    # <code>: parantes-citater med sagsnumre ud; emails til taleform (domæne)
    s = re.sub(r'\(\s*<code>[^<]*</code>\s*\)', "", s)
    s = re.sub(r'<code>([^<]*@[^<]*)</code>', lambda m: m.group(1).split("@", 1)[1], s)
    s = re.sub(r'<code>([^<]*)</code>', r"\1", s)

    bp = BodyParser()
    bp.feed(s)
    bp.flush()
    paras = []
    for p in bp.paras:
        if REF_RE.match(p.strip()):
            break
        paras.append(p)

    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    dek = re.search(r'<p class="article-dek">(.*?)</p>', s, re.S)
    title = _clean_inline(h1.group(1) if h1 else "")
    lead = _clean_inline(dek.group(1) if dek else "")

    tidy = lambda t: re.sub(r"\s+([,.;:!?])", r"\1", t)
    parts = [title, lead] + paras
    text = tidy(" ".join(p for p in (tidy(x) for x in parts) if p))
    return title, lead, text


# ----------------------------------------------------------------------------
# TTY-motorer
# ----------------------------------------------------------------------------
def find_piper_model():
    for pat in MODEL_GLOBS:
        if not pat:
            continue
        if os.path.isfile(pat):
            return pat
        import glob
        hits = sorted(glob.glob(pat, recursive=True))
        if hits:
            return hits[0]
    return None


def synth_piper(text, wav_path, model):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        f.write(text)
        txt_path = f.name
    try:
        cmd = [sys.executable, "-m", "piper", "-m", model, "-i", txt_path, "-f", wav_path]
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=3600)
        if r.returncode != 0 or not os.path.exists(wav_path) or os.path.getsize(wav_path) == 0:
            raise RuntimeError(f"piper fejlede (rc={r.returncode}): {r.stderr[-400:]}")
    finally:
        os.unlink(txt_path)


def synth_dummy(text, wav_path, sr=24000):
    """Self-test: ren tone, varighed ~0,08 s/tegn — verificerer hele røret uden motor."""
    dur = max(2.0, len(text) / 12.5)
    n = int(sr * dur)
    amp = 8000
    a = array.array("h", (int(amp * math.sin(2 * math.pi * 220 * i / sr)) for i in range(n)))
    w = wave.open(wav_path, "wb")
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes(a.tobytes())
    w.close()


# ----------------------------------------------------------------------------
# WAV -> MP3
# ----------------------------------------------------------------------------
def to_mono16(frames, ch, sw):
    if sw == 2:
        a = array.array("h"); a.frombytes(frames)
        if ch == 1:
            return a.tobytes()
        if ch == 2:
            return array.array("h", [(a[i] + a[i + 1]) // 2 for i in range(0, len(a) - 1, 2)]).tobytes()
    if sw == 1:
        vals = [(b - 128) * 256 for b in frames]
        if ch == 1:
            return array.array("h", vals).tobytes()
        return array.array("h", [(vals[i] + vals[i + 1]) // 2 for i in range(0, len(vals) - 1, 2)]).tobytes()
    if sw == 4:
        a = array.array("i"); a.frombytes(frames)
        vals = [x >> 16 for x in a]
        if ch == 1:
            return array.array("h", vals).tobytes()
        return array.array("h", [(vals[i] + vals[i + 1]) // 2 for i in range(0, len(vals) - 1, 2)]).tobytes()
    if sw == 3:
        out = array.array("h")
        for i in range(0, len(frames) - 2, 3):
            v = int.from_bytes(frames[i:i + 3], "little", signed=True) >> 16
            out.append(max(-32768, min(32767, v)))
        b = out.tobytes()
        if ch == 1:
            return b
        a = array.array("h"); a.frombytes(b)
        return array.array("h", [(a[i] + a[i + 1]) // 2 for i in range(0, len(a) - 1, 2)]).tobytes()
    raise RuntimeError(f"Uunderstøttet sample-width: {sw}")


def wav_to_mp3(wav_path, mp3_path, bitrate=64):
    if lameenc is None:
        raise RuntimeError("lameenc mangler: pip install lameenc")
    w = wave.open(wav_path, "rb")
    ch, sw, sr, nf = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
    frames = w.readframes(nf)
    w.close()
    pcm = to_mono16(frames, ch, sw)
    enc = lameenc.Encoder()
    enc.set_bit_rate(bitrate)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(2)
    data = enc.encode(pcm) + enc.flush()
    with open(mp3_path, "wb") as f:
        f.write(data)
    return len(data), len(pcm) / (sr * 2)


# ----------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description="Render artikler som MP3 (Piper TTS)")
    ap.add_argument("--engine", choices=["piper", "dummy"], default="piper")
    ap.add_argument("--article", help="kun denne slug (filnavn uden .html)")
    ap.add_argument("--force", action="store_true", help="genrender også nyere lydfiler")
    ap.add_argument("--out-dir", default=DEFAULT_OUT)
    ap.add_argument("--bitrate", type=int, default=64, help="MP3-bitrate (kbps, mono)")
    args = ap.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    htmls = sorted(
        f for f in os.listdir(ARTICLES_DIR) if f.endswith(".html")
        and (not args.article or f == args.article + ".html")
    )
    if not htmls:
        print("Ingen artikler fundet i", ARTICLES_DIR)
        return 1

    model = None
    if args.engine == "piper":
        model = find_piper_model()
        if not model:
            print("FEJL: Fant ingen dansk Piper-model (da_DK-*.onnx).\n"
                  "Løs det sådan her (én gang):\n"
                  "  pip install piper-tts lameenc\n"
                  "  python3 -m piper.download_voices da_DK-talesyntese-medium "
                  "--data-dir tools/tts/models\n"
                  "Se tools/tts/README.md for manuel download + checksumverifikation.")
            return 2

    ok = skip = fail = 0
    for fn in htmls:
        slug = fn[:-5]
        html_path = os.path.join(ARTICLES_DIR, fn)
        mp3_path = os.path.join(args.out_dir, slug + ".mp3")
        if (not args.force and os.path.exists(mp3_path)
                and os.path.getmtime(mp3_path) >= os.path.getmtime(html_path)):
            print(f"SKIP  {slug} (lydfilen er nyere end artiklen — brug --force for at genrender)")
            continue
        title, lead, text = extract_reading_text(html_path)
        if len(text) < 200:
            print(f"SKIP  {slug}: kun {len(text)} tegn udtrukket — ingen lydfil til denne artikel")
            print(f"       ({title!r})")
            print(f"::warning::{slug}: kun {len(text)} tegn udtrukket — springes over (ingen MP3)")
            skip += 1
            continue
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as t:
            wav_path = t.name
        try:
            if args.engine == "piper":
                synth_piper(text, wav_path, model)
            else:
                synth_dummy(text, wav_path)
            size, dur = wav_to_mp3(wav_path, mp3_path, args.bitrate)
            print(f"OK    {slug}: {len(text)} tegn -> {dur/60:.1f} min, {size/1e6:.1f} MB -> {os.path.relpath(mp3_path, ROOT)}")
            ok += 1
        except Exception as e:
            print(f"FEJL  {slug}: {e}")
            print(f"::warning::{slug}: render fejlede — {e}")
            fail += 1
        finally:
            if os.path.exists(wav_path):
                os.unlink(wav_path)
    print(f"RENDER-OPSUMMERING: OK={ok} SKIP={skip} FEJL={fail} (af {len(htmls)} artikler)")
    if ok == 0:
        print("::error::Ingen MP3-filer blev renderet i dette kørsel.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())