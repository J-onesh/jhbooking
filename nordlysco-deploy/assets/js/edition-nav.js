/* Nordlys & Co. — swipe- og bladr-navigation mellem artikler.
   -----------------------------------------------------------------------
   · Ingen »Avis«-knap eller særskilt avisvisning — kun direkte bladr- og
     swipe-navigation til næste og forrige artikel.
   · På artikelsider: stryg mod venstre for næste artikel, mod højre for
     forrige, brug piletasterne (← / →) eller bundens forrige/næste-kort.
   · På forsiden: stryg mod venstre eller højre for at hoppe direkte ind i
     artiklerne.
   · Håndterer bfcache (tilbage-knap), åbne menuer/søgefelt/lightbox,
     vandret scroll i tabeller/karruseller, multi-touch zoom og reduceret
     bevægelse (prefers-reduced-motion).
   ----------------------------------------------------------------------- */
(function () {
  'use strict';
  if (window.__nordlysSwipeNav) return;
  window.__nordlysSwipeNav = true;

  var TEKSTER = {
    da: {
      navAria: 'Bladr mellem artikler',
      prev: '← Forrige artikel',
      next: 'Næste artikel →',
      hint: 'Stryg mod venstre for næste artikel · mod højre for forrige · eller brug piletasterne',
      frontHint: 'Stryg til højre eller venstre for at læse artiklerne →'
    },
    sv: {
      navAria: 'Bläddra mellan artiklar',
      prev: '← Föregående artikel',
      next: 'Nästa artikel →',
      hint: 'Svep åt vänster för nästa artikel · åt höger för föregående · eller använd piltangenterna',
      frontHint: 'Svep åt höger eller vänster för att läsa artiklarna →'
    },
    en: {
      navAria: 'Browse between articles',
      prev: '← Previous article',
      next: 'Next article →',
      hint: 'Swipe left for the next article · right for the previous · or use the arrow keys',
      frontHint: 'Swipe left or right to read the articles →'
    },
    no: {
      navAria: 'Bla mellom artikler',
      prev: '← Forrige artikkel',
      next: 'Neste artikkel →',
      hint: 'Sveip mot venstre for neste artikkel · mot høyre for forrige · eller bruk piltastene',
      frontHint: 'Sveip til høyre eller venstre for å lese artiklene →'
    }
  };

  function aktueltSprog() {
    var l = String(window.nordlysLang || document.documentElement.lang || 'da').slice(0, 2).toLowerCase();
    return TEKSTER[l] ? l : 'da';
  }

  function t(noegle) {
    var s = aktueltSprog();
    return (TEKSTER[s] && TEKSTER[s][noegle]) || TEKSTER.da[noegle];
  }

  /* Hent artikelliste (nyeste først) fra NORDLYS_EDITION eller NORDLYS_META */
  function hentArtikler() {
    var raa = Array.isArray(window.NORDLYS_EDITION) && window.NORDLYS_EDITION.length
      ? window.NORDLYS_EDITION
      : (Array.isArray(window.NORDLYS_META) ? window.NORDLYS_META : []);
    var set = Object.create(null);
    var liste = [];
    for (var i = 0; i < raa.length; i++) {
      var item = raa[i];
      if (!item) continue;
      var url = String(item.url || '').replace(/^https?:\/\/[^/]+\//, '').replace(/^\/+/, '');
      var title = String(item.title || item.titel || '').trim();
      if (!url || !title || url.indexOf('articles/') !== 0) continue;
      if (set[url]) continue;
      set[url] = true;
      liste.push({
        url: url,
        title: title,
        slug: url.replace(/^articles\//, '').replace(/\.html.*$/, '')
      });
    }
    return liste;
  }

  function titelFor(art) {
    if (art.slug && typeof window.nordlysArtTitel === 'function') {
      var oversat = window.nordlysArtTitel(art.slug);
      if (oversat) return oversat;
    }
    return art.title;
  }

  var path = (location.pathname || '').replace(/\/+$/, '') || '/';
  var inArticles = /\/articles\/[^/]+$/i.test(path);
  var isFront = !inArticles && (path === '/' || /\/index(?:\.html)?$/i.test(path));
  var prefix = inArticles ? '../' : '';

  function tilHref(url) {
    return prefix + String(url || '').replace(/^\/+/, '');
  }

  function lav(tag, cls, txt) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt != null) el.textContent = txt;
    return el;
  }

  function rydGamleAvisKnapper() {
    var gamle = document.querySelectorAll('.edition-launch, .nav-edition, a[href="avis.html"], a[href="../avis.html"], a[href="/avis.html"]');
    for (var i = 0; i < gamle.length; i++) {
      if (gamle[i] && gamle[i].parentNode) gamle[i].parentNode.removeChild(gamle[i]);
    }
  }

  var bladrer = false;

  function rydGardin() {
    bladrer = false;
    document.body && document.body.classList.remove('edition-arriving');
    var gardiner = document.querySelectorAll('.page-turn-curtain');
    for (var i = 0; i < gardiner.length; i++) {
      if (gardiner[i].parentNode) gardiner[i].parentNode.removeChild(gardiner[i]);
    }
  }

  window.addEventListener('pageshow', function (e) {
    if (e && e.persisted) rydGardin();
    else {
      bladrer = false;
      var gardiner = document.querySelectorAll('.page-turn-curtain');
      for (var i = 0; i < gardiner.length; i++) {
        if (gardiner[i].parentNode) gardiner[i].parentNode.removeChild(gardiner[i]);
      }
    }
  });

  function reduceretBevaegelse() {
    try {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      return false;
    }
  }

  function erFormFelt(el) {
    if (!el || !el.closest) return false;
    return Boolean(el.closest('input, textarea, select, [contenteditable="true"]'));
  }

  function harAabenOverlay() {
    if (document.body && document.body.classList.contains('lb-aaben')) return true;
    return Boolean(document.querySelector(
      '.search-overlay.open, .mobile-menu.open, dialog[open], #lb.open, .lb.open, .lightbox.open, .lb-overlay.open, .gaza-lb.open'
    ));
  }

  function kanScrolleVandret(el) {
    var node = el && el.nodeType === 1 ? el : (el && el.parentElement);
    while (node && node !== document.body && node !== document.documentElement) {
      if (node.scrollWidth > node.clientWidth + 6) {
        try {
          var ox = window.getComputedStyle(node).overflowX;
          if (ox === 'auto' || ox === 'scroll') return true;
        } catch (_) {}
      }
      node = node.parentElement;
    }
    return false;
  }

  function skalIgnorereSwipeStart(el) {
    if (!el) return false;
    var node = el.nodeType === 1 ? el : el.parentElement;
    if (!node || !node.closest) return false;
    if (erFormFelt(node)) return true;
    if (node.closest('button, summary, audio, video, iframe, pre, code, table, .ticker, .share-row, .lang-switch, .section-nav, .mobile-menu, .search-overlay, .nl-tvaers-wrap, .nl-tipos-sektion')) {
      return true;
    }
    if (kanScrolleVandret(node)) return true;
    return false;
  }

  function harTekstMarkering() {
    try {
      var sel = window.getSelection && window.getSelection();
      return Boolean(sel && !sel.isCollapsed && String(sel).trim().length > 0);
    } catch (_) {
      return false;
    }
  }

  function bladrTil(destHref, retning) {
    if (bladrer || !destHref) return;
    bladrer = true;

    try {
      sessionStorage.setItem('nordlys:turned', retning);
      sessionStorage.removeItem('nordlys:swiped-known');
      document.dispatchEvent(new CustomEvent('nordlys:swiped'));
    } catch (_) {}

    if (reduceretBevaegelse()) {
      location.href = destHref;
      return;
    }

    var gardin = lav('div', 'page-turn-curtain ' + (retning === 'prev' ? 'prev' : 'next'));
    gardin.setAttribute('aria-hidden', 'true');
    document.body.appendChild(gardin);

    window.setTimeout(function () {
      location.href = destHref;
    }, 340);

    window.setTimeout(rydGardin, 2200);
  }

  function bindTouchSwipe(onSwipe) {
    var start = null;

    document.addEventListener('touchstart', function (e) {
      if (bladrer || harAabenOverlay()) { start = null; return; }
      if (!e.touches || e.touches.length !== 1) { start = null; return; }
      if (skalIgnorereSwipeStart(e.target)) { start = null; return; }
      var touch = e.touches[0];
      var vw = window.innerWidth || document.documentElement.clientWidth || 0;
      if (touch.clientX < 20 || (vw > 0 && touch.clientX > vw - 20)) {
        start = null;
        return;
      }
      start = {
        x: touch.clientX,
        y: touch.clientY,
        maxDy: 0,
        multi: false,
        t: Date.now()
      };
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
      if (!start) return;
      if (e.touches && e.touches.length > 1) {
        start.multi = true;
        return;
      }
      var touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
      if (!touch) return;
      var dy = Math.abs(touch.clientY - start.y);
      if (dy > start.maxDy) start.maxDy = dy;
    }, { passive: true });

    document.addEventListener('touchcancel', function () {
      start = null;
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
      if (!start) return;
      var s = start;
      start = null;
      if (s.multi || bladrer || harAabenOverlay() || harTekstMarkering()) return;
      var touch = e.changedTouches && e.changedTouches[0];
      if (!touch) return;

      var dx = touch.clientX - s.x;
      var dy = touch.clientY - s.y;
      var dt = Date.now() - s.t;

      if (dt > 900) return;
      if (Math.abs(dx) < 72) return;
      if (s.maxDy > 64) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.5) return;

      onSwipe(dx < 0 ? 'next' : 'prev');
    }, { passive: true });
  }

  function visAnkomstAnimation() {
    try {
      var turned = sessionStorage.getItem('nordlys:turned');
      if (turned) {
        sessionStorage.removeItem('nordlys:turned');
        if (!reduceretBevaegelse()) {
          document.body.classList.add('edition-arriving');
          window.setTimeout(function () {
            document.body.classList.remove('edition-arriving');
          }, 480);
        }
      }
    } catch (_) {}
  }

  function monterArtikelBladr(artikler) {
    if (!inArticles || artikler.length < 2) return;
    if (document.querySelector('.edition-article-pager')) return;

    var fil = decodeURIComponent((path.split('/').pop() || '')).toLowerCase();
    var idx = -1;
    for (var i = 0; i < artikler.length; i++) {
      if (artikler[i].url.split('/').pop().toLowerCase() === fil) {
        idx = i;
        break;
      }
    }
    if (idx < 0) idx = 0;

    var prevArt = artikler[(idx - 1 + artikler.length) % artikler.length];
    var nextArt = artikler[(idx + 1) % artikler.length];
    var prevHref = tilHref(prevArt.url);
    var nextHref = tilHref(nextArt.url);

    var pager = lav('nav', 'edition-article-pager container');
    pager.setAttribute('aria-label', t('navAria'));

    var aPrev = lav('a', 'pager-prev');
    aPrev.href = prevHref;
    aPrev.setAttribute('rel', 'prev');
    var prevSmall = lav('small', '', t('prev'));
    var prevStrong = lav('strong', '', titelFor(prevArt));
    aPrev.appendChild(prevSmall);
    aPrev.appendChild(prevStrong);

    var aNext = lav('a', 'pager-next');
    aNext.href = nextHref;
    aNext.setAttribute('rel', 'next');
    var nextSmall = lav('small', '', t('next'));
    var nextStrong = lav('strong', '', titelFor(nextArt));
    aNext.appendChild(nextSmall);
    aNext.appendChild(nextStrong);

    aPrev.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      bladrTil(prevHref, 'prev');
    });
    aNext.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      bladrTil(nextHref, 'next');
    });

    pager.appendChild(aPrev);
    pager.appendChild(aNext);

    var hint = lav('p', 'edition-swipe-hint container', t('hint'));

    var anker = document.querySelector('main') || document.querySelector('article');
    var footer = document.querySelector('footer');
    if (anker && anker.parentNode) {
      anker.parentNode.insertBefore(pager, anker.nextSibling);
      anker.parentNode.insertBefore(hint, pager.nextSibling);
    } else if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(pager, footer);
      footer.parentNode.insertBefore(hint, footer);
    } else {
      document.body.appendChild(pager);
      document.body.appendChild(hint);
    }

    bindTouchSwipe(function (retning) {
      bladrTil(retning === 'next' ? nextHref : prevHref, retning);
    });

    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || bladrer || harAabenOverlay() || erFormFelt(e.target)) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        bladrTil(nextHref, 'next');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        bladrTil(prevHref, 'prev');
      }
    });

    document.addEventListener('nordlys:lang', function () {
      pager.setAttribute('aria-label', t('navAria'));
      prevSmall.textContent = t('prev');
      nextSmall.textContent = t('next');
      prevStrong.textContent = titelFor(prevArt);
      nextStrong.textContent = titelFor(nextArt);
      hint.textContent = t('hint');
    });

    visAnkomstAnimation();
    document.documentElement.setAttribute('data-swipe-nav', 'article');
  }

  function monterForsideSwipe(artikler) {
    if (!isFront) return;

    function aktuelForsideDest(retning) {
      var topLink = document.querySelector('.top-story h1 a[href*="articles/"], .top-story a[href*="articles/"]');
      var stripLink = document.querySelector('.story-strip a.card[href*="articles/"], .story-strip a[href*="articles/"]');
      var opdateret = hentArtikler();
      var kilde = opdateret.length ? opdateret : artikler;
      var foerste = (topLink && topLink.getAttribute('href')) || (kilde[0] && tilHref(kilde[0].url)) || '';
      var anden = (stripLink && stripLink.getAttribute('href')) || (kilde[1] && tilHref(kilde[1].url)) || foerste;
      return retning === 'next' ? foerste : anden;
    }

    bindTouchSwipe(function (retning) {
      var dest = aktuelForsideDest(retning);
      if (dest) bladrTil(dest, retning);
    });

    var strip = document.querySelector('.story-strip');
    if (strip && strip.parentNode && !document.querySelector('.front-swipe-hint')) {
      var hint = lav('p', 'edition-swipe-hint front-swipe-hint', t('frontHint'));
      strip.parentNode.insertBefore(hint, strip.nextSibling);
      document.addEventListener('nordlys:lang', function () {
        hint.textContent = t('frontHint');
      });
    }

    visAnkomstAnimation();
    document.documentElement.setAttribute('data-swipe-nav', 'front');
  }

  function init() {
    rydGamleAvisKnapper();
    var artikler = hentArtikler();
    if (inArticles) monterArtikelBladr(artikler);
    else if (isFront) monterForsideSwipe(artikler);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
