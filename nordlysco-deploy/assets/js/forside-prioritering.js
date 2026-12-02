/* Nordlys & Co. — forsiden: kronologisk nyhedsstrøm + daglig Solstrålehistorie-rotation (nr. 2 <-> nr. 4).
   -----------------------------------------------------------------------
   FORSIDEN VISER DE 10 NYESTE HISTORIER AUTOMATISK:

       Plads 1      Hovedhistorie (.top-story) med fuldt forsidefoto, manchet og byline
       Plads 2–10   Nyhedsstrøm (.story-strip) sorteret nyeste først, hvor seneste
                    Solstrålehistorie (solstraale: true) automatisk roterer dagligt:
                    Dag 1 (2026-11-30 + lige døgn-afstande) = plads nr. 2 (indeks 1)
                    Dag 2 (ulige døgn-afstande)             = plads nr. 4 (indeks 3)
   ----------------------------------------------------------------------- */
(function () {
  'use strict';

  var META = window.NORDLYS_META;
  if (!Array.isArray(META) || !META.length) return;

  var MAKS = 10;

  function nyesteFoerst(x, y) {
    var dx = String(x.dato || '') + 'T' + String(x.tid || '00:00');
    var dy = String(y.dato || '') + 'T' + String(y.tid || '00:00');
    if (dx !== dy) return dy < dx ? -1 : 1;
    return (x._idx || 0) - (y._idx || 0);
  }

  function erSolstraale(a) {
    if (!a) return false;
    if (a.solstraale === true || a.solstraale === 1) return true;
    return /solstr[åa]lehistorie/i.test(String(a.kategori || ''));
  }

  /* Dag 1 (2026-11-30, Europe/Copenhagen) = indeks 1 (nr. 2), Dag 2 = indeks 3 (nr. 4), kontinuerligt skift */
  function solstraaleMaalIndeks() {
    var cphDato = '';
    try {
      cphDato = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Copenhagen',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
    } catch (_) {}
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cphDato);
    var utcMidnat = m
      ? Date.UTC(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10))
      : Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate());
    var anker = Date.UTC(2026, 10, 30);
    var dageSidenStart = Math.round((utcMidnat - anker) / 86400000);
    return (((dageSidenStart % 2) + 2) % 2 === 0) ? 1 : 3;
  }

  function placerSolstraale(liste) {
    var idx = -1;
    for (var i = 0; i < liste.length; i++) {
      if (erSolstraale(liste[i])) { idx = i; break; }
    }
    if (idx === -1) return liste;
    var maal = solstraaleMaalIndeks();
    if (liste.length <= maal || idx === maal) return liste;
    var kopi = liste.slice();
    var sol = kopi.splice(idx, 1)[0];
    kopi.splice(maal, 0, sol);
    return kopi;
  }

  function vaelgRaekkefoelge(meta) {
    var sorteret = meta.map(function (a, idx) {
      var kopi = {};
      for (var k in a) {
        if (Object.prototype.hasOwnProperty.call(a, k)) kopi[k] = a[k];
      }
      kopi._idx = idx;
      return kopi;
    }).sort(nyesteFoerst);

    var dedup = [];
    var brugtUrl = Object.create(null);
    var brugtBillede = Object.create(null);

    for (var i = 0; i < sorteret.length; i++) {
      var cand = sorteret[i];
      if (!cand || !cand.url || !cand.titel) continue;
      if (brugtUrl[cand.url]) continue;
      if (cand.billede && brugtBillede[cand.billede]) continue;
      brugtUrl[cand.url] = true;
      if (cand.billede) brugtBillede[cand.billede] = true;
      dedup.push(cand);
    }
    return placerSolstraale(dedup).slice(0, MAKS);
  }

  var topEl = document.querySelector('.top-story');
  var stripEl = document.querySelector('.story-strip');
  if (!topEl || !stripEl) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function imgSrc(a) {
    var b = String(a.billede || '').replace(/^\/+/, '');
    if (!b) return '';
    return b.indexOf('assets/img/') === 0 ? b : 'assets/img/' + b;
  }

  function datoKort(iso) {
    var m = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    var d = new Date(String(iso || '') + 'T12:00:00');
    if (isNaN(d)) return '';
    return d.getDate() + '. ' + m[d.getMonth()] + ' ' + d.getFullYear();
  }

  function datoLang(iso) {
    var m = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august',
             'september', 'oktober', 'november', 'december'];
    var d = new Date(String(iso || '') + 'T12:00:00');
    if (isNaN(d)) return '';
    return d.getDate() + '. ' + m[d.getMonth()] + ' ' + d.getFullYear();
  }

  function foersteSaetning(s) {
    if (typeof window.nordlysFoersteSaetning === 'function') {
      return window.nordlysFoersteSaetning(s);
    }
    var txt = String(s || '').trim();
    if (!txt) return '';
    var m = txt.match(/^(.+?(?<!\bkl|\bca|\bnr|\bdr|\bhr|\bst|\bjan|\bfeb|\bmar|\bapr|\bjun|\bjul|\baug|\bsep|\bokt|\bnov|\bdec|\bd)[.!?])\s+(?=[A-ZÆØÅ»"0-9])/);
    var res = m ? m[1] : txt;
    return /[.!?»"]$/.test(res) ? res : res + '.';
  }

  function kortHTML(a, plads) {
    var billede = imgSrc(a);
    var forfatter = a.forfatter || 'Jonas Håkansson';
    var metaDele = [];
    var dk = datoKort(a.dato);
    if (dk) metaDele.push(dk);
    if (a.min) metaDele.push(a.min + ' min');

    return '<a class="card" href="' + esc(a.url) + '"' + (erSolstraale(a) ? ' data-solstraale="1"' : '') + '>' +
      (billede
        ? '<div class="card-thumb">' +
            '<span class="slot-num">' + plads + '</span>' +
            '<img src="' + esc(billede) + '" alt="' + esc(a.alt || a.titel) + '" loading="lazy" decoding="async">' +
          '</div>'
        : '') +
      '<div class="card-body">' +
        '<span class="kicker">' + esc(a.kategori || 'Nyhed') + '</span>' +
        '<h3>' + esc(a.titel) + '</h3>' +
        (a.manchet ? '<p>' + esc(foersteSaetning(a.manchet)) + '</p>' : '') +
        '<div class="card-meta"><span class="by">' + esc(forfatter) + (metaDele.length ? ' · ' : '') + '</span>' + esc(metaDele.join(' · ')) + '</div>' +
      '</div></a>';
  }

  function tegn(valgte) {
    var top = valgte[0];
    if (!top) return;

    var topBillede = imgSrc(top);
    var topForfatter = top.forfatter || 'Jonas Håkansson';
    var topDato = datoLang(top.dato);

    topEl.innerHTML =
      (topBillede
        ? '<a class="top-story-media" href="' + esc(top.url) + '" tabindex="-1">' +
            '<img src="' + esc(topBillede) + '" alt="' + esc(top.alt || top.titel) + '" fetchpriority="high" decoding="async">' +
          '</a>'
        : '') +
      '<div class="top-story-content">' +
        '<span class="kicker">' + esc(top.kategori || 'Nyhed') + '</span>' +
        '<h1><a href="' + esc(top.url) + '">' + esc(top.titel) + '</a></h1>' +
        (top.manchet ? '<p>' + esc(top.manchet) + '</p>' : '') +
        '<div class="byline">Af <strong>' + esc(topForfatter) + '</strong>' +
          (top.forfatterNote ? ' · <span>' + esc(top.forfatterNote) + '</span>' : '') +
          (top.kategori ? ' · ' + esc(top.kategori) : '') +
          (topDato ? ' · ' + esc(topDato) : '') +
          (top.min ? ' · ' + esc(top.min) + ' min læsning' : '') +
        '</div>' +
      '</div>';

    stripEl.innerHTML = valgte.slice(1, MAKS).map(function (a, i) {
      return kortHTML(a, i + 2);
    }).join('');

    window.NORDLYS_HOVED = { url: top.url, titel: top.titel };
    try {
      document.dispatchEvent(new CustomEvent('nordlys:hoved', { detail: window.NORDLYS_HOVED }));
    } catch (_) {}

    try {
      if (window.nordlysLang && window.nordlysLang !== 'da' && typeof window.nordlysApplyIndhold === 'function') {
        window.nordlysApplyIndhold(window.nordlysLang);
      }
    } catch (_) {}

    try {
      localStorage.removeItem('nordlys_pin_rot_v1');
      localStorage.removeItem('nordlys-forside-v1');
    } catch (_) {}
  }

  var aktuelle = vaelgRaekkefoelge(META);
  tegn(aktuelle);

  window.NORDLYS_FORSIDE = function () {
    return vaelgRaekkefoelge(META).map(function (a, i) {
      return {
        plads: i + 1,
        url: a.url,
        titel: a.titel,
        dato: a.dato,
        tid: a.tid || '00:00',
        solstraale: erSolstraale(a),
        billede: a.billede
      };
    });
  };
})();
