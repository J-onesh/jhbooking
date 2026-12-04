#!/usr/bin/env python3
"""Ægte mobil-browsertest i Headless Chrome via Chrome DevTools Protocol (100 % Python stdlib).

Tester live https://nordlysco.dk/ (eller en angivet base-URL) på både 354×784 (Android 1080px @ 3x DPR)
og 390×844 (iPhone) og stopper med exit 1, hvis nogen af de kendte mobilfejl vender tilbage:
  1. Vandret overflow (documentElement.scrollWidth > window.innerWidth) på forside, artikler eller tabeller.
  2. Header-ombrydning på mobil (.brand og .mast-actions ikke på samme vandrette række, eller masthead > 115 px).
  3. Manglende sammenklapning af .brand-slogan ved scroll (masthead > 64 px ved scrollY = 320).
  4. Synlig Cookiebot-svæveknap (#CookiebotWidget / #CybotCookiebotDialog height > 0).
  5. Død mobilmenu (#hamburger åbner ikke #mobile-menu — fanger f.eks. Rocket-Loader JS-korruption).
"""
import base64
import json
import os
import pathlib
import shutil
import socket
import struct
import subprocess
import sys
import tempfile
import time
import traceback
import urllib.request


def find_chrome():
    for candidate in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
        p = shutil.which(candidate)
        if p:
            return p
    raise RuntimeError("Ingen Chrome/Chromium-binær fundet på maskinen.")


class CDPClient:
    def __init__(self, ws_url):
        rest = ws_url.split("ws://", 1)[1]
        host_port, path = rest.split("/", 1)
        host, port = host_port.split(":")
        self.sock = socket.create_connection((host, int(port)), timeout=30)
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        req = (
            f"GET /{path} HTTP/1.1\r\n"
            f"Host: {host_port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode("utf-8"))
        buf = b""
        while b"\r\n\r\n" not in buf:
            buf += self.sock.recv(4096)
        self.extra = buf.split(b"\r\n\r\n", 1)[1]
        self.seq = 0

    def _recv_exact(self, n):
        while len(self.extra) < n:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise RuntimeError("CDP WebSocket lukket uventet")
            self.extra += chunk
        out, self.extra = self.extra[:n], self.extra[n:]
        return out

    def _recv_msg(self):
        msg = bytearray()
        while True:
            hdr = self._recv_exact(2)
            fin = (hdr[0] & 0x80) != 0
            opcode = hdr[0] & 0x0F
            masked = (hdr[1] & 0x80) != 0
            length = hdr[1] & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._recv_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._recv_exact(8))[0]
            mask_key = self._recv_exact(4) if masked else b""
            payload = self._recv_exact(length)
            if masked:
                payload = bytes(b ^ mask_key[i % 4] for i, b in enumerate(payload))
            if opcode == 0x8:
                raise RuntimeError("CDP WebSocket close-frame")
            if opcode == 0x9:
                self.sock.sendall(bytes([0x8A, 0x80]) + os.urandom(4))
                continue
            msg.extend(payload)
            if fin:
                return json.loads(msg.decode("utf-8"))

    def call(self, method, params=None):
        self.seq += 1
        cid = self.seq
        data = json.dumps({"id": cid, "method": method, "params": params or {}}).encode("utf-8")
        mask = os.urandom(4)
        hdr = bytearray([0x81])
        n = len(data)
        if n < 126:
            hdr.append(0x80 | n)
        elif n < 65536:
            hdr.append(0x80 | 126)
            hdr.extend(struct.pack("!H", n))
        else:
            hdr.append(0x80 | 127)
            hdr.extend(struct.pack("!Q", n))
        hdr.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
        self.sock.sendall(bytes(hdr) + masked)
        while True:
            resp = self._recv_msg()
            if resp.get("id") == cid:
                if "error" in resp:
                    raise RuntimeError(f"CDP fejl i {method}: {resp['error']}")
                return resp.get("result", {})

    def eval_js(self, expr):
        res = self.call("Runtime.evaluate", {"expression": expr, "returnByValue": True, "awaitPromise": True})
        if "exceptionDetails" in res:
            raise RuntimeError(f"JS exception: {res['exceptionDetails']}")
        return res.get("result", {}).get("value")

    def close(self):
        try:
            self.sock.close()
        except Exception:
            pass


def main():
    base = (sys.argv[1] if len(sys.argv) > 1 else "https://nordlysco.dk").rstrip("/")
    out_dir = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "/tmp/mobil-screenshots")
    out_dir.mkdir(parents=True, exist_ok=True)

    chrome = find_chrome()
    proc = None
    ws_url = None
    stderr_path = out_dir / "chrome-stderr.txt"
    for attempt in range(1, 4):
        port = 9221 + attempt
        prof_dir = tempfile.mkdtemp(prefix=f"nl-chrome-{attempt}-")
        err_fh = open(stderr_path, "ab")
        proc = subprocess.Popen(
            [
                chrome,
                "--headless=new",
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-dev-shm-usage",
                "--disable-gpu",
                "--no-first-run",
                "--no-default-browser-check",
                "--disable-background-networking",
                "--remote-allow-origins=*",
                f"--user-data-dir={prof_dir}",
                "--hide-scrollbars",
                f"--remote-debugging-port={port}",
                "--window-size=390,844",
                "about:blank",
            ],
            stdout=subprocess.DEVNULL,
            stderr=err_fh,
        )
        err_fh.close()
        for _ in range(80):
            if proc.poll() is not None:
                break
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list", timeout=2) as r:
                    tabs = json.loads(r.read().decode("utf-8"))
                    for t in tabs:
                        if t.get("type") == "page" and t.get("webSocketDebuggerUrl"):
                            ws_url = t["webSocketDebuggerUrl"]
                            break
                if ws_url:
                    break
            except Exception:
                time.sleep(0.25)
        if ws_url:
            break
        try:
            proc.terminate()
            proc.wait(timeout=3)
        except Exception:
            proc.kill()

    try:
        if not ws_url:
            err_tail = stderr_path.read_text(encoding="utf-8", errors="replace")[-1500:] if stderr_path.exists() else ""
            raise RuntimeError(f"Kunne ikke forbinde til Headless Chrome efter 3 forsøg. Stderr: {err_tail}")

        cdp = CDPClient(ws_url)
        cdp.call("Page.enable")
        cdp.call("Runtime.enable")

        fejl = []

        def navigate_and_measure(url, width, height, label, screenshot_name=None, test_scroll=False, test_menu=False):
            cdp.call(
                "Emulation.setDeviceMetricsOverride",
                {"width": width, "height": height, "deviceScaleFactor": 3, "mobile": True},
            )
            cdp.call(
                "Emulation.setUserAgentOverride",
                {
                    "userAgent": (
                        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 "
                        "(KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
                    )
                },
            )
            cdp.call("Page.navigate", {"url": url})
            for _ in range(40):
                state = cdp.eval_js("document.readyState")
                if state == "complete":
                    break
                time.sleep(0.25)
            time.sleep(1.4)  # lad forside-maskine.js + billeder + evt. Cookiebot falde til ro

            metrics = cdp.eval_js(
                """(() => {
                  const doc = document.documentElement;
                  const mast = document.querySelector('.masthead');
                  const brand = document.querySelector('.masthead .brand');
                  const actions = document.querySelector('.masthead .mast-actions');
                  const cbWidget = document.querySelector('#CookiebotWidget, .CookiebotWidget');
                  const cbDialog = document.querySelector('#CybotCookiebotDialog');
                  const mr = mast ? mast.getBoundingClientRect() : null;
                  const br = brand ? brand.getBoundingClientRect() : null;
                  const ar = actions ? actions.getBoundingClientRect() : null;
                  const cwr = cbWidget ? cbWidget.getBoundingClientRect() : { width: 0, height: 0 };
                  const cdr = cbDialog ? cbDialog.getBoundingClientRect() : { width: 0, height: 0 };
                  return {
                    innerWidth: window.innerWidth,
                    scrollWidth: doc.scrollWidth,
                    mastHeight: mr ? Math.round(mr.height) : 0,
                    brandTop: br ? Math.round(br.top) : 0,
                    brandBottom: br ? Math.round(br.bottom) : 0,
                    actionsTop: ar ? Math.round(ar.top) : 0,
                    actionsBottom: ar ? Math.round(ar.bottom) : 0,
                    rowDelta: (br && ar) ? Math.abs(Math.round((br.top + br.bottom)/2 - (ar.top + ar.bottom)/2)) : 0,
                    cookieWidgetH: Math.round(cwr.height),
                    cookieDialogH: Math.round(cdr.height),
                    topH1: (document.querySelector('.top-story h1, .article-head h1, .article h1') || {}).textContent?.trim()?.slice(0, 70) || ''
                  };
                })()"""
            )
            print(f"[{label}] {metrics}")

            if metrics["scrollWidth"] > metrics["innerWidth"] + 1:
                fejl.append(f"{label}: VANDRET OVERFLOW scrollWidth={metrics['scrollWidth']} > innerWidth={metrics['innerWidth']}")
            if metrics["rowDelta"] > 18:
                fejl.append(f"{label}: HEADER OMBRUDT PÅ 2 RÆKKER (rowDelta={metrics['rowDelta']}px, brandTop={metrics['brandTop']}, actionsTop={metrics['actionsTop']})")
            if metrics["mastHeight"] > 118:
                fejl.append(f"{label}: MASTHEAD FOR HØJ PÅ MOBIL ({metrics['mastHeight']}px > 118px)")
            if metrics["cookieWidgetH"] > 0 or metrics["cookieDialogH"] > 0:
                fejl.append(f"{label}: COOKIEBOT SYNLIG (widgetH={metrics['cookieWidgetH']}, dialogH={metrics['cookieDialogH']})")

            if screenshot_name:
                shot = cdp.call("Page.captureScreenshot", {"format": "png"})
                (out_dir / screenshot_name).write_bytes(base64.b64decode(shot["data"]))

            if test_scroll:
                scrolled = cdp.eval_js(
                    """(async () => {
                      window.scrollTo(0, 340);
                      window.dispatchEvent(new Event('scroll'));
                      await new Promise(r => setTimeout(r, 320));
                      const mast = document.querySelector('.masthead');
                      const pil = document.getElementById('nl-top-pil');
                      const swipe = document.getElementById('nl-swipe-banner');
                      const pr = pil ? pil.getBoundingClientRect() : null;
                      return {
                        nlScrolled: document.body.classList.contains('nl-scrolled'),
                        mastHeightScrolled: mast ? Math.round(mast.getBoundingClientRect().height) : 0,
                        pilSynlig: Boolean(pil && pil.classList.contains('synlig')),
                        pilLeft: pr ? Math.round(pr.left) : -1,
                        pilW: pr ? Math.round(pr.width) : 0,
                        swipeSynligStraks: Boolean(swipe && swipe.classList.contains('synlig')),
                        scrollWidth: document.documentElement.scrollWidth,
                        innerWidth: window.innerWidth
                      };
                    })()"""
                )
                print(f"[{label} · scrolled] {scrolled}")
                if scrolled["mastHeightScrolled"] > 64:
                    fejl.append(f"{label}: STICKY HEADER IKKE KOMPAKT VED SCROLL ({scrolled['mastHeightScrolled']}px > 64px)")
                if not scrolled["pilSynlig"] or scrolled["pilLeft"] > 40 or scrolled["pilW"] < 34:
                    fejl.append(f"{label}: POPPER-PIL I VENSTRE HJØRNE MANGLER ({scrolled})")
                if scrolled["scrollWidth"] > scrolled["innerWidth"] + 1:
                    fejl.append(f"{label}: VANDRET OVERFLOW VED SCROLL ({scrolled['scrollWidth']} > {scrolled['innerWidth']})")
                if screenshot_name:
                    shot2 = cdp.call("Page.captureScreenshot", {"format": "png"})
                    (out_dir / screenshot_name.replace(".png", "-scrolled.png")).write_bytes(base64.b64decode(shot2["data"]))
                after_fade = cdp.eval_js(
                    """(async () => {
                      const pil = document.getElementById('nl-top-pil');
                      if (pil) pil.click();
                      await new Promise(r => setTimeout(r, 650));
                      return { topAfterClick: Math.round(window.scrollY || 0) };
                    })()"""
                )
                print(f"[{label} · pil-klik] {after_fade}")
                if after_fade["topAfterClick"] > 8:
                    fejl.append(f"{label}: POPPER-PIL KØRTE IKKE SIDEN OP TIL TOPPEN (scrollY={after_fade['topAfterClick']})")

            if test_menu:
                menu_h = cdp.eval_js(
                    """(() => {
                      const b = document.getElementById('hamburger');
                      const m = document.getElementById('mobile-menu');
                      if (!b || !m) return -1;
                      b.click();
                      const h = Math.round(m.getBoundingClientRect().height);
                      b.click();
                      return h;
                    })()"""
                )
                print(f"[{label} · hamburger-menu højde] {menu_h}px")
                if menu_h < 80:
                    fejl.append(f"{label}: HAMBURGER-MENU VIRKER IKKE (height={menu_h}px)")

        # 1. Forside på 354×784 (eksakt match til brugerens 1080×2352 Android-telefon!) + 390×844 (iPhone)
        navigate_and_measure(f"{base}/?mobiltest=1", 354, 784, "forside-354x784", "mobil-forside-354x784.png", test_scroll=True, test_menu=True)
        annonce_orden = cdp.eval_js(
            """(() => {
              const tvaers = document.getElementById('nl-karrusel-tvaers');
              const topStory = document.querySelector('.top-story');
              const adMidt = document.querySelector('[data-forside-ad="midt"], #latest .ad-slot.ad-inline');
              const adLead = document.querySelector('[data-forside-ad="top"], .ad-slot.ad-leaderboard');
              const directMainAd = document.querySelector('main > .ad-slot');
              const y = el => el ? Math.round(el.getBoundingClientRect().top + window.scrollY) : -1;
              const b = el => el ? Math.round(el.getBoundingClientRect().bottom + window.scrollY) : -1;
              return {
                hasDirectMainAd: Boolean(directMainAd),
                tvaersTop: y(tvaers),
                topStoryTop: y(topStory),
                adMidtTop: y(adMidt),
                adMidtBottom: b(adMidt),
                adLeadTop: y(adLead)
              };
            })()"""
        )
        print(f"[forside-354x784 annonce-placering] {annonce_orden}")
        if (
            annonce_orden["hasDirectMainAd"]
            or annonce_orden["adMidtTop"] <= annonce_orden["topStoryTop"]
            or annonce_orden["adLeadTop"] < annonce_orden["adMidtBottom"] - 2
        ):
            fejl.append(f"Forsidens tidligere top-reklame ligger ikke under annonce nr. 2: {annonce_orden}")
        navigate_and_measure(f"{base}/?mobiltest=2", 390, 844, "forside-390x844", None, test_scroll=True, test_menu=False)

        # 2. Ny hovedhistorie (Karachi) + Dagens Solstrålehistorie (Bill Burr) på 354×784
        navigate_and_measure(
            f"{base}/articles/54-timer-under-ruinerne-karachi-2026.html",
            354,
            784,
            "karachi-354x784",
            "mobil-karachi-354x784.png",
            test_scroll=True,
            test_menu=True,
        )
        navigate_and_measure(
            f"{base}/articles/bill-burr-ai-topchef-solstraale-2026.html",
            354,
            784,
            "solstraale-354x784",
            "mobil-solstraale-354x784.png",
            test_scroll=True,
            test_menu=True,
        )

        # 3. Ældre .layout-artikel med bred 21-rækkers krigstabel på 354×784
        navigate_and_measure(
            f"{base}/articles/otte-aartier-krig-israel-1948-2026.html",
            354,
            784,
            "tabel-artikel-354x784",
            "mobil-tabel-354x784.png",
            test_scroll=False,
            test_menu=True,
        )

        # 4. Tidligere Rocket-Loader-ramt artikel med tabel på 354×784
        navigate_and_measure(
            f"{base}/articles/fra-christiansborg-til-hollywood-2026.html",
            354,
            784,
            "christiansborg-354x784",
            "mobil-christiansborg-354x784.png",
            test_scroll=False,
            test_menu=True,
        )

        # 5. Desktop 1440×900 + fuld 4-sprogs rundtur (da -> sv -> en -> no -> da) jf. LOCKBOOK / LOGBOG
        cdp.call(
            "Emulation.setDeviceMetricsOverride",
            {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False},
        )
        cdp.call("Page.navigate", {"url": f"{base}/?desktop=1"})
        for _ in range(40):
            if cdp.eval_js("document.readyState") == "complete":
                break
            time.sleep(0.25)
        time.sleep(1.2)
        desk = cdp.eval_js(
            """(async () => {
              const allSlots = [
                document.querySelector('.top-story h1 a, .top-story a'),
                ...Array.from(document.querySelectorAll('.story-strip > .card'))
              ].filter(Boolean).map(el => el.getAttribute('href') || '');
              const cph = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Copenhagen', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
              const [yy, mm, dd] = cph.split('-').map(Number);
              const expectedSolIdx = (((Math.round((Date.UTC(yy, mm - 1, dd) - Date.UTC(2026, 10, 30)) / 86400000) % 2) + 2) % 2 === 0) ? 1 : 3;
              const out = {
                innerWidth: window.innerWidth,
                scrollWidth: document.documentElement.scrollWidth,
                cards: document.querySelectorAll('.top-story, .story-strip > .card').length,
                tvaersCards: document.querySelectorAll('.nl-tvaers-kort').length,
                top4Slots: allSlots.slice(0, 4),
                expectedSolIdx,
                actualSolIdx: allSlots.findIndex(h => h.includes('solstraale')),
                langs: {}
              };
              const daOrig = (document.querySelector('.top-story h1') || {}).textContent?.trim() || '';
              out.daOrig = daOrig;
              for (const l of ['sv', 'en', 'no', 'da']) {
                const btn = document.querySelector(`.lang-btn[data-lang="${l}"]`);
                if (btn) btn.click();
                await new Promise(r => setTimeout(r, 140));
                out.langs[l] = {
                  topH1: (document.querySelector('.top-story h1') || {}).textContent?.trim() || '',
                  solCardH3: (document.querySelector('.story-strip > .card[href*="solstraale"] h3') || {}).textContent?.trim() || '',
                  tvaersTitle: (document.querySelector('.nl-tvaers-title') || {}).textContent?.trim() || '',
                  tvaersFirst: (document.querySelector('.nl-tvaers-kort h3') || {}).textContent?.trim() || ''
                };
              }
              return out;
            })()"""
        )
        print(f"[desktop-1440x900 + 4-sprog forside] {desk}")
        if desk["scrollWidth"] > desk["innerWidth"] + 1:
            fejl.append(f"desktop-1440x900: VANDRET OVERFLOW ({desk['scrollWidth']} > {desk['innerWidth']})")
        if desk["cards"] < 10 or desk["tvaersCards"] < 10:
            fejl.append(f"desktop-1440x900: FOR FÅ FORSIDEKORT (cards={desk['cards']}, tvaers={desk['tvaersCards']})")
        if desk["actualSolIdx"] != desk["expectedSolIdx"]:
            fejl.append(f"Solstrålehistorien står på indeks {desk['actualSolIdx']} (forventede indeks {desk['expectedSolIdx']} -> plads nr. {desk['expectedSolIdx'] + 1}): {desk['top4Slots']}")
        if (
            not desk["langs"]["en"]["topH1"]
            or desk["langs"]["en"]["topH1"] == desk["daOrig"]
            or "artificial CEO" not in desk["langs"]["en"]["solCardH3"]
        ):
            fejl.append(f"4-sprog EN mangler på forside/solstrålekort: {desk['langs']['en']}")
        if (
            not desk["langs"]["sv"]["topH1"]
            or desk["langs"]["sv"]["topH1"] == desk["daOrig"]
            or desk["langs"]["sv"]["topH1"] == desk["langs"]["en"]["topH1"]
            or "konstgjord vd" not in desk["langs"]["sv"]["solCardH3"]
        ):
            fejl.append(f"4-sprog SV mangler på forside/solstrålekort: {desk['langs']['sv']}")
        if desk["langs"]["da"]["topH1"] != desk["daOrig"]:
            fejl.append(f"Retur til DA gav ikke identisk dansk titel: {desk['langs']['da']['topH1']} != {desk['daOrig']}")

        # 6. Artikel 4-sprogs kurateret brødtekst-rundtur (da -> sv -> en -> no -> da) på Leder + Karachi + Solstrålehistorien
        for slug, en_needle, min_figs in [
            ("us-and-them-danmark-klogere-end-busreklamer-2026.html", "wiser than banal bus ads", 1),
            ("54-timer-under-ruinerne-karachi-2026.html", "54 hours", 2),
            ("bill-burr-ai-topchef-solstraale-2026.html", "artificial CEO", 2),
        ]:
            cdp.call("Page.navigate", {"url": f"{base}/articles/{slug}"})
            for _ in range(40):
                if cdp.eval_js("document.readyState") == "complete":
                    break
                time.sleep(0.25)
            time.sleep(1.0)
            art_i18n = cdp.eval_js(
                """(async () => {
                  const body = document.querySelector('article .article-body');
                  const cleanBodyText = el => {
                    if (!el) return '';
                    const c = el.cloneNode(true);
                    c.querySelectorAll('.ad-slot, [data-ad-kind], ins.adsbygoogle, .kaffepause, .lyd-afspiller, script, style').forEach(n => n.remove());
                    return (c.textContent || '').replace(/\\s+/g, ' ').trim();
                  };
                  const daText = cleanBodyText(body);
                  const daH1 = (document.querySelector('.article-head h1') || {}).textContent?.trim() || '';
                  const res = { daTextLen: daText.length, daH1, langs: {} };
                  for (const l of ['sv', 'en', 'no', 'da']) {
                    const btn = document.querySelector(`.lang-btn[data-lang="${l}"]`);
                    if (btn) btn.click();
                    await new Promise(r => setTimeout(r, 180));
                    const curText = cleanBodyText(body);
                    res.langs[l] = {
                      h1: (document.querySelector('.article-head h1') || {}).textContent?.trim() || '',
                      textLen: curText.length,
                      matchesDa: curText === daText,
                      figs: body ? body.querySelectorAll('figure img').length : 0
                    };
                  }
                  return res;
                })()"""
            )
            print(f"[artikel 4-sprog kurateret rundtur · {slug}] {art_i18n}")
            if en_needle not in art_i18n["langs"]["en"]["h1"] or art_i18n["langs"]["en"]["figs"] < min_figs:
                fejl.append(f"Artikel EN kurateret fejl ({slug}): {art_i18n['langs']['en']}")
            if art_i18n["langs"]["da"]["h1"] != art_i18n["daH1"] or not art_i18n["langs"]["da"]["matchesDa"]:
                fejl.append(f"Artikel retur til DA ikke tekst-identisk ({slug}): {art_i18n}")

        # 7. 3× SELVSTÆNDIG VERIFIKATION AF 1,5-SEK. SWIPE-BANNER + RØD "TIP OS"-POSTKASSE + KØBENHAVN-RELIEFBAGGRUND
        cdp.call(
            "Emulation.setDeviceMetricsOverride",
            {"width": 390, "height": 844, "deviceScaleFactor": 3, "mobile": True},
        )
        swipe_urls = [
            ("swipe-test-1-forside", f"{base}/?swipetest=1", False),
            ("swipe-test-2-efter-upload-og-session", f"{base}/articles/bill-burr-ai-topchef-solstraale-2026.html?swipetest=2", True),
            ("swipe-test-3-karachi-artikel", f"{base}/articles/54-timer-under-ruinerne-karachi-2026.html?swipetest=3", True),
        ]
        for s_label, s_url, sim_prev_swipe in swipe_urls:
            if sim_prev_swipe:
                # Simulér at brugeren tidligere har swipet OG at en ny artikel netop er lagt op
                cdp.eval_js("try { sessionStorage.setItem('nordlys:swiped-known', '1'); } catch (_) {} true;")
            cdp.call("Page.navigate", {"url": s_url})
            for _ in range(40):
                if cdp.eval_js("document.readyState") == "complete":
                    break
                time.sleep(0.05)
            # Nulstil og start en eksakt 1,5 sek. cyklus uanset netværks-loadtid, så vi måler t=0.4s, t=1.75s og t=4.3s præcist
            timing = cdp.eval_js(
                """(async () => {
                  if (typeof window.__nordlysGenstartSwipeHint === 'function') {
                    window.__nordlysGenstartSwipeHint();
                  }
                  await new Promise(r => setTimeout(r, 400));
                  const b = document.getElementById('nl-swipe-banner');
                  const foer15s = Boolean(b && b.classList.contains('synlig'));
                  await new Promise(r => setTimeout(r, 1350));
                  const efter15s = Boolean(b && b.classList.contains('synlig'));
                  const opacity15s = b ? parseFloat(getComputedStyle(b).opacity || '0') : 0;
                  const tekstDa = b ? (b.textContent || '').trim() : '';
                  await new Promise(r => setTimeout(r, 2750));
                  const efterFade = Boolean(b && !b.classList.contains('synlig'));
                  return { exists: Boolean(b), foer15s, efter15s, opacity15s, tekstDa, efterFade };
                })()"""
            )
            print(f"[{s_label}] {timing}")
            if not timing["exists"] or timing["foer15s"] or not timing["efter15s"] or timing["opacity15s"] < 0.75 or not timing["efterFade"]:
                fejl.append(f"{s_label}: 1,5-SEK. SWIPE-BANNER FEJLEDE ({timing})")

        # 8. Verificér København-relief baggrund (1:1 mobil + 16:9 desktop), gennemsigtighed og rød "TIP OS"-postkasse nederst
        mob_visuel = cdp.eval_js(
            """(async () => {
              const beforeBg = getComputedStyle(document.body, '::before');
              const bodyEl = document.querySelector('.article-body, .card');
              const bodyBg = bodyEl ? getComputedStyle(bodyEl).backgroundColor : '';
              const tipSek = document.getElementById('tip-os');
              const footer = document.querySelector('footer.footer, footer');
              if (tipSek) tipSek.scrollIntoView({ behavior: 'instant', block: 'start' });
              await new Promise(r => setTimeout(r, 450));
              const topImg = document.getElementById('nl-tipos-top-img');
              const form = document.getElementById('nl-tipos-form');
              const pk = document.querySelector('.nl-tipos-postkasse');
              const pkr = pk ? pk.getBoundingClientRect() : null;
              const fr = form ? form.getBoundingClientRect() : null;
              // Test api/tip-os.php med kort tekst (<12 tegn) -> skal svare 422 JSON (ikke 403/404!)
              let apiStatus = 0, apiHasBesked = false;
              try {
                const r = await fetch('../api/tip-os.php', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ emne: 'CI-tjek', tip: 'kort', sprog: 'da' })
                });
                apiStatus = r.status;
                const d = await r.json();
                apiHasBesked = Boolean(d && d.besked);
              } catch (_) {}
              return {
                bgPos: beforeBg.position,
                bgImg: beforeBg.backgroundImage,
                surfaceBg: bodyBg,
                hasTipOs: Boolean(tipSek),
                beforeFooter: Boolean(tipSek && footer && (tipSek.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING)),
                topImgLoaded: Boolean(topImg && topImg.complete && topImg.naturalWidth > 0),
                formInsideBox: Boolean(pkr && fr && fr.left >= pkr.left - 1 && fr.right <= pkr.right + 1),
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth,
                apiStatus,
                apiHasBesked
              };
            })()"""
        )
        print(f"[mobil-390x844 baggrund + TIP OS-postkasse] {mob_visuel}")
        shot_tip_mob = cdp.call("Page.captureScreenshot", {"format": "png"})
        (out_dir / "mobil-tip-os-postkasse-390x844.png").write_bytes(base64.b64decode(shot_tip_mob["data"]))

        if mob_visuel["bgPos"] != "fixed" or "kbh-relief-mobil-1x1" not in mob_visuel["bgImg"]:
            fejl.append(f"Mobil 1:1 København-relief baggrund mangler: {mob_visuel}")
        if "rgba(" not in mob_visuel["surfaceBg"]:
            fejl.append(f"Artikeloverflade mangler gennemsigtighed (rgba): {mob_visuel['surfaceBg']}")
        if not mob_visuel["hasTipOs"] or not mob_visuel["beforeFooter"] or not mob_visuel["topImgLoaded"] or not mob_visuel["formInsideBox"]:
            fejl.append(f"Rød TIP OS-postkasse fejlede på mobil: {mob_visuel}")
        if mob_visuel["apiStatus"] != 422 or not mob_visuel["apiHasBesked"]:
            fejl.append(f"api/tip-os.php svarede ikke 422 JSON (status={mob_visuel['apiStatus']}): {mob_visuel}")

        cdp.call(
            "Emulation.setDeviceMetricsOverride",
            {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False},
        )
        time.sleep(0.25)
        desk_bg = cdp.eval_js("getComputedStyle(document.body, '::before').backgroundImage")
        print(f"[desktop-1440x900 baggrund] {desk_bg}")
        shot_tip_desk = cdp.call("Page.captureScreenshot", {"format": "png"})
        (out_dir / "desktop-tip-os-postkasse-1440x900.png").write_bytes(base64.b64decode(shot_tip_desk["data"]))
        if "kbh-relief-computer-16x9" not in desk_bg:
            fejl.append(f"Desktop 16:9 København-relief baggrund mangler: {desk_bg}")

        # 9. Verificér ny leder ("Us and Them") + Nordlys-farvede GoFundMe-knapper på stoet.html og artikel (mobil + desktop)
        navigate_and_measure(
            f"{base}/stoet.html",
            354,
            784,
            "stoet-354x784",
            screenshot_name="mobil-stoet-354x784.png",
        )
        navigate_and_measure(
            f"{base}/articles/us-and-them-danmark-klogere-end-busreklamer-2026.html",
            390,
            844,
            "us-and-them-390x844",
            screenshot_name="mobil-us-and-them-390x844.png",
        )
        gfm_mob = cdp.eval_js(
            """(() => {
              const knapper = Array.from(document.querySelectorAll('.nl-gfm-knap'));
              const utilBtn = document.querySelector('.utility .nl-gfm-util');
              const shareBtn = document.querySelector('.share-row .nl-gfm-share');
              const bundBtn = document.querySelector('.nl-gfm-bund-stribe .nl-gfm-knap');
              const footBtn = document.querySelector('.nl-gfm-footer-wrap .nl-gfm-knap');
              const menuLink = document.querySelector('#mobile-menu .menu-gofundme');
              const harGroen = knapper.some(el => {
                const bg = getComputedStyle(el).backgroundColor || '';
                const m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
                if (!m) return false;
                const r = +m[1], g = +m[2], b = +m[3];
                return g > r + 35 && g > b + 25;
              });
              const harUsAndThemPaaKnap = knapper.some(el => /us and them/i.test(el.textContent || ''));
              const alleHarGfmNavn = knapper.length >= 4 && knapper.every(el => /gofundme/i.test(el.textContent || '') && (el.href || '').includes('gofundme.com/f/uafhngig-journalistik'));
              return {
                antal: knapper.length,
                utilVisible: Boolean(utilBtn && getComputedStyle(utilBtn).display !== 'none'),
                hasShare: Boolean(shareBtn),
                hasBund: Boolean(bundBtn),
                hasFoot: Boolean(footBtn),
                hasMenu: Boolean(menuLink),
                harGroen,
                harUsAndThemPaaKnap,
                alleHarGfmNavn
              };
            })()"""
        )
        print(f"[us-and-them-390x844 GoFundMe-knapper] {gfm_mob}")
        if (
            not gfm_mob["utilVisible"]
            or not gfm_mob["hasShare"]
            or not gfm_mob["hasBund"]
            or not gfm_mob["hasFoot"]
            or not gfm_mob["hasMenu"]
            or gfm_mob["harGroen"]
            or gfm_mob["harUsAndThemPaaKnap"]
            or not gfm_mob["alleHarGfmNavn"]
        ):
            fejl.append(f"GoFundMe-knapper fejlede på mobil: {gfm_mob}")

        cdp.call(
            "Emulation.setDeviceMetricsOverride",
            {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False},
        )
        time.sleep(0.3)
        gfm_desk = cdp.eval_js(
            """(() => {
              const mastBtn = document.querySelector('.masthead .nl-gfm-mast');
              const secBtn = document.querySelector('.section-nav .nl-gfm-secnav');
              return {
                mastVisible: Boolean(mastBtn && getComputedStyle(mastBtn).display !== 'none'),
                secVisible: Boolean(secBtn && getComputedStyle(secBtn).display !== 'none'),
                scrollWidth: document.documentElement.scrollWidth,
                innerWidth: window.innerWidth
              };
            })()"""
        )
        print(f"[us-and-them-1440x900 desktop GoFundMe-knapper] {gfm_desk}")
        shot_uat_desk = cdp.call("Page.captureScreenshot", {"format": "png"})
        (out_dir / "desktop-us-and-them-1440x900.png").write_bytes(base64.b64decode(shot_uat_desk["data"]))
        if not gfm_desk["mastVisible"] or not gfm_desk["secVisible"] or gfm_desk["scrollWidth"] > gfm_desk["innerWidth"] + 1:
            fejl.append(f"GoFundMe-knapper fejlede på desktop: {gfm_desk}")

        # 8. De nye artikler (30. nov. 2026): mobil-layout, 0 billedforvrængning og 4-sprog-paritet
        nye_udland = [
            ("cannabis-kronik", "cannabis-fra-borgen-til-gaden-thca-froe-2026.html"),
            ("fn-skat", "fn-skattekonvention-394-mia-dollar-2026.html"),
            ("dr-congo-ebola", "dr-congo-glemte-ebola-katastrofe-2026.html"),
            ("geneve-vaaben", "geneve-autonome-vaaben-draeberrobotter-2026.html"),
            ("icbc-vind", "icbc-kinesiske-statsbanker-europas-vindmarked-2026.html"),
        ]
        for kort_navn, fil_navn in nye_udland:
            navigate_and_measure(
                f"{base}/articles/{fil_navn}",
                390,
                844,
                f"{kort_navn}-390x844",
                screenshot_name=f"mobil-{kort_navn}-390x844.png",
            )
            udl_tjek = cdp.eval_js(
                """(async () => {
                  const norm = s => (s || '').replace(/\\s+/g, ' ').trim();
                  const cleanTxt = el => {
                    if (!el) return '';
                    const c = el.cloneNode(true);
                    c.querySelectorAll('.ad-slot, [data-ad-kind], ins.adsbygoogle, .kaffepause, .lyd-afspiller, script, style').forEach(n => n.remove());
                    return norm(c.textContent);
                  };
                  const h1 = document.querySelector('.article-head h1');
                  const body = document.querySelector('article .article-body');
                  const daH1 = norm(h1 ? h1.textContent : '');
                  const daTxt = cleanTxt(body);
                  const imgs = Array.from(document.querySelectorAll('article figure img'));
                  const imgOk = imgs.length === 2 && imgs.every(im => {
                    if (!im.complete || !im.naturalWidth || !im.naturalHeight) return false;
                    const r = im.getBoundingClientRect();
                    if (r.width < 200 || r.height < 80) return false;
                    const natRatio = im.naturalWidth / im.naturalHeight;
                    const renRatio = r.width / r.height;
                    return Math.abs(natRatio - renRatio) / natRatio < 0.04;
                  });
                  const sprogRes = {};
                  for (const sp of ['sv', 'en', 'no', 'da']) {
                    const btn = document.querySelector(`.lang-btn[data-lang="${sp}"]`);
                    if (btn) btn.click();
                    await new Promise(r => setTimeout(r, 120));
                    sprogRes[sp] = {
                      h1: norm(h1 ? h1.textContent : '').slice(0, 60),
                      len: cleanTxt(body).length,
                      figs: document.querySelectorAll('article figure img').length
                    };
                  }
                  const matchesDa = cleanTxt(body) === daTxt && norm(h1 ? h1.textContent : '') === daH1;
                  const diffLangs = sprogRes.sv.h1 !== sprogRes.da.h1 && sprogRes.en.h1 !== sprogRes.da.h1 && sprogRes.no.h1 !== sprogRes.sv.h1;
                  const fullBodies = ['sv', 'en', 'no'].every(sp => sprogRes[sp].len > 2200 && sprogRes[sp].figs === 2);
                  return { imgCount: imgs.length, imgOk, diffLangs, fullBodies, matchesDa, sprogRes };
                })()"""
            )
            print(f"[{kort_navn} 4-sprog & billeder] {udl_tjek}")
            if not udl_tjek["imgOk"] or not udl_tjek["diffLangs"] or not udl_tjek["fullBodies"] or not udl_tjek["matchesDa"]:
                fejl.append(f"{kort_navn} fejlede billed- eller 4-sprogskontrol: {udl_tjek}")

        cdp.close()

        (out_dir / "mobil-browsertest-rapport.txt").write_text(
            "FEJL:\n" + "\n".join(fejl) + "\n" if fejl else "OK: Alle tests bestået 100 %.\n",
            encoding="utf-8",
        )

        if fejl:
            print("\n::error::MOBIL-BROWSERTEST FEJLEDE:")
            for f in fejl:
                print(f"::error::{f}")
            sys.exit(1)

        print("\nOK: Alle 5 mobil-visninger bestod (0 px vandret overflow, 1-rækkes header, kompakt scroll-header, 0 px Cookiebot, fungerende hamburger-menu)!")
    except Exception as exc:
        tb = traceback.format_exc()
        (out_dir / "mobil-browsertest-rapport.txt").write_text(
            f"UNDTAGELSE:\n{tb}\n",
            encoding="utf-8",
        )
        print(f"::error::Mobil-browsertest kastede undtagelse: {exc}")
        raise
    finally:
        if proc is not None:
            proc.terminate()
            try:
                proc.wait(timeout=5)
            except Exception:
                proc.kill()


if __name__ == "__main__":
    main()
