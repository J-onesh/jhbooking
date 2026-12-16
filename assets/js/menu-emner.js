/* Nordlys & Co. — emne-menuer (dropdowns i sektionsnavigationen + grupper i mobilmenuen)
   Drives af assets/js/emner.js. Nyt emne i emner.js = ny dropdown, automatisk.
   Indlæses af main.js på alle sider, så der ikke skal rettes i 23 artikel-filer.
   15.11.2026: følger nu sprogskifteren (titel, emne-navn, dato og "Se alle"-linje). */
(function () {
  'use strict';
  if (window.__nordlysEmneMenu) return;
  window.__nordlysEmneMenu = true;

  var EMNER = window.NORDLYS_EMNER || [];
  var STOF  = window.NORDLYS_EMNE_STOF || {};
  if (!EMNER.length) return;

  var deep = /\/articles\//.test(location.pathname) || /\/emne\//.test(location.pathname);
  var base = deep ? '../' : '';
  var emneUrl = function (slug) { return base + 'emne-' + slug + '.html'; };
  var artUrl  = function (u) { return base + u; };

  var path = location.pathname.replace(base, '');
  function aktivEmne() {
    var m = path.match(/emne-([a-z0-9-]+)\.html$/);
    if (m) return m[1];
    var fil = path.split('/').pop();
    for (var i = 0; i < EMNER.length; i++) {
      var rows = STOF[EMNER[i].slug] || [];
      for (var j = 0; j < rows.length; j++) {
        if (rows[j].url.split('/').pop() === fil) return EMNER[i].slug;
      }
    }
    return null;
  }

  function datoDa(iso) {
    var m = ['jan.', 'feb.', 'mar.', 'apr.', 'maj', 'jun.', 'jul.', 'aug.', 'sep.', 'okt.', 'nov.', 'dec.'];
    var p = String(iso || '').split('-');
    if (p.length < 3) return '';
    return parseInt(p[2], 10) + '. ' + m[parseInt(p[1], 10) - 1];
  }

  /* ---------------- sprog ---------------- */
  var ALLE = {
    da: function (n, navn) { return 'Se alle ' + n + (n === 1 ? ' artikel' : ' artikler') + ' i ' + navn + ' \u2192'; },
    sv: function (n, navn) { return 'Se alla ' + n + (n === 1 ? ' artikel' : ' artiklar') + ' i ' + navn + ' \u2192'; },
    en: function (n, navn) { return 'See all ' + n + (n === 1 ? ' article' : ' articles') + ' in ' + navn + ' \u2192'; },
    no: function (n, navn) { return 'Se alle ' + n + (n === 1 ? ' artikkel' : ' artikler') + ' i ' + navn + ' \u2192'; }
  };
  var ALLE_KORT = {
    da: function (navn) { return 'Se alle i ' + navn + ' \u2192'; },
    sv: function (navn) { return 'Se alla i ' + navn + ' \u2192'; },
    en: function (navn) { return 'See all in ' + navn + ' \u2192'; },
    no: function (navn) { return 'Se alle i ' + navn + ' \u2192'; }
  };
  var VIS_ART = {
    da: 'Vis artikler om', sv: 'Visa artiklar om', en: 'Show articles about', no: 'Vis saker om'
  };

  function sprog() { return window.nordlysLang || 'da'; }
  function fras(t) {
    var v = window.nordlysFrase ? window.nordlysFrase(t) : '';
    return v || t;
  }
  function emneNavn(e) { return fras(e.navn); }
  function slugAf(u) { return String(u || '').split('/').pop().replace(/\.html$/, ''); }
  function titelAf(r) {
    var I = window.NORDLYS_INDHOLD && window.NORDLYS_INDHOLD[sprog()];
    var o = I && I[slugAf(r.url)];
    return (o && o.t) || r.titel;
  }
  function datoAf(iso) {
    var d = datoDa(iso);
    return window.nordlysSprog ? window.nordlysSprog.dato(d) : d;
  }
  function alleTekst(n, navn) { return (ALLE[sprog()] || ALLE.da)(n, navn); }
  function alleKort(navn) { return (ALLE_KORT[sprog()] || ALLE_KORT.da)(navn); }
  function visArtikler(navn) { return (VIS_ART[sprog()] || VIS_ART.da) + ' ' + navn; }

  /* registry, så vi kan opdatere teksterne ved sprogskift uden at bygge om */
  var REG = [];

  /* ---------------- desktop: dropdown pr. emne ---------------- */
  var ÅBEN = null;

  function lukAlle() {
    document.querySelectorAll('.nav-dd-panel.abent').forEach(function (p) {
      p.classList.remove('abent');
      var k = p.parentNode.querySelector('.nav-dd-knap');
      if (k) k.setAttribute('aria-expanded', 'false');
    });
    ÅBEN = null;
  }

  function placer(panel, trigger) {
    var r = trigger.getBoundingClientRect();
    panel.style.top = (r.bottom + 2) + 'px';
    panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - panel.offsetWidth - 12)) + 'px';
  }

  function byggDropdown(e, aktiv) {
    var rows = (STOF[e.slug] || []).slice(0, 6);
    var total = (STOF[e.slug] || []).length;

    var wrap = document.createElement('div');
    wrap.className = 'nav-dd';
    wrap.setAttribute('data-emne', e.slug);

    var hoved = document.createElement('a');
    hoved.className = 'nav-dd-hoved' + (aktiv ? ' active' : '');
    hoved.href = emneUrl(e.slug);
    hoved.textContent = emneNavn(e);

    var knap = document.createElement('button');
    knap.type = 'button';
    knap.className = 'nav-dd-knap';
    knap.setAttribute('aria-expanded', 'false');
    knap.setAttribute('aria-label', visArtikler(emneNavn(e)));
    knap.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';

    var panel = document.createElement('div');
    panel.className = 'nav-dd-panel';
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', emneNavn(e));

    var html = '<p class="dd-kort">' + fras(e.kort) + '</p>';
    rows.forEach(function (r) {
      html += '<a class="dd-post" href="' + artUrl(r.url) + '" data-slug="' + slugAf(r.url) + '">' +
              '<span class="dd-dato">' + datoAf(r.dato) + ' \u00b7 ' + r.min + ' min</span>' +
              '<span class="dd-titel">' + titelAf(r).replace(/</g, '&lt;') + '</span></a>';
    });
    html += '<a class="dd-alla" href="' + emneUrl(e.slug) + '">' + alleTekst(total, emneNavn(e)) + '</a>';
    panel.innerHTML = html;

    function åbn() {
      if (ÅBEN === panel) return;
      lukAlle();
      panel.classList.add('abent');
      knap.setAttribute('aria-expanded', 'true');
      placer(panel, hoved);
      ÅBEN = panel;
    }
    function luk() { if (ÅBEN === panel) lukAlle(); }

    knap.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (ÅBEN === panel) lukAlle(); else åbn();
    });
    var lukTimer = null;
    function planlagtLuk() { clearTimeout(lukTimer); lukTimer = setTimeout(function () { luk(); }, 180); }
    wrap.addEventListener('mouseenter', function () { clearTimeout(lukTimer); if (window.innerWidth >= 900) åbn(); });
    wrap.addEventListener('mouseleave', function () { if (window.innerWidth >= 900) planlagtLuk(); });
    panel.addEventListener('mouseenter', function () { clearTimeout(lukTimer); });
    panel.addEventListener('mouseleave', function () { if (window.innerWidth >= 900) planlagtLuk(); });
    wrap.addEventListener('focusin', function () { åbn(); });
    wrap.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { lukAlle(); hoved.focus(); } });

    wrap.appendChild(hoved);
    wrap.appendChild(knap);
    wrap.appendChild(panel);
    document.body.appendChild(panel);   /* ud af overflow-x:auto, så panelet ikke klippes */
    REG.push({ emne: e, wrap: wrap, hoved: hoved, knap: knap, panel: panel, total: total });
    return wrap;
  }

  function erSektionslink(a) {
    var h = a.getAttribute('href') || '';
    return /#(samfund|business|climate)$/.test(h) || /kronik-to-aartier-i-skyggen\.html$/.test(h);
  }

  function byggDesktop() {
    var nav = document.querySelector('.section-nav .container');
    if (!nav) return;

    /* fjern den overflødige støt-knap (den prominente i mobilmenuen bliver) */
    nav.querySelectorAll('a.nav-stoet').forEach(function (a) { a.remove(); });

    var behold = [];
    Array.prototype.slice.call(nav.children).forEach(function (a) {
      if (erSektionslink(a)) a.remove();
      else behold.push(a);
    });
    nav.innerHTML = '';
    var aktiv = aktivEmne();
    EMNER.forEach(function (e) { nav.appendChild(byggDropdown(e, aktiv === e.slug)); });
    behold.forEach(function (a) { nav.appendChild(a); });
  }

  /* ---------------- mobil: emne-grupper ---------------- */
  var MOBIL = [];

  function byggMobil() {
    var menu = document.getElementById('mobile-menu');
    if (!menu) return;

    /* fjern dublet-støt: behold den fremhævede (.menu-stoet) */
    var støt = Array.prototype.slice.call(menu.querySelectorAll('a[href$="stoet.html"]'));
    if (støt.length > 1) {
      støt.forEach(function (a) { if (!a.classList.contains('menu-stoet')) a.remove(); });
    }

    var behold = [];
    Array.prototype.slice.call(menu.children).forEach(function (a) {
      if (a.tagName === 'A' && erSektionslink(a)) a.remove();
      else behold.push(a);
    });

    var frag = document.createDocumentFragment();
    var aktiv = aktivEmne();
    EMNER.forEach(function (e) {
      var rows = STOF[e.slug] || [];
      var g = document.createElement('div');
      g.className = 'mm-gruppe';
      g.setAttribute('data-emne', e.slug);
      var k = document.createElement('button');
      k.type = 'button';
      k.className = 'mm-gruppe-knap';
      k.setAttribute('aria-expanded', 'false');
      k.innerHTML = '<span>' + emneNavn(e) + (aktiv === e.slug ? ' <em>(nu)</em>' : '') + '</span>' +
                    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
      var liste = document.createElement('div');
      liste.className = 'mm-gruppe-liste';
      liste.hidden = true;
      var h = '';
      rows.forEach(function (r) {
        h += '<a href="' + artUrl(r.url) + '" data-slug="' + slugAf(r.url) + '">' + titelAf(r).replace(/</g, '&lt;') + '</a>';
      });
      h += '<a class="mm-alle" href="' + emneUrl(e.slug) + '">' + alleKort(emneNavn(e)) + '</a>';
      liste.innerHTML = h;
      k.addEventListener('click', function () {
        var open = k.getAttribute('aria-expanded') === 'true';
        k.setAttribute('aria-expanded', open ? 'false' : 'true');
        liste.hidden = open;
        g.classList.toggle('open', !open);
      });
      g.appendChild(k); g.appendChild(liste);
      frag.appendChild(g);
      MOBIL.push({ emne: e, gruppe: g, knap: k, liste: liste, aktiv: aktiv === e.slug });
    });
    menu.insertBefore(frag, menu.firstChild);
    behold.forEach(function (a) { menu.appendChild(a); });
  }

  /* ---------------- sprogskift uden at bygge om ---------------- */
  function opdaterSprog() {
    REG.forEach(function (r) {
      var navn = emneNavn(r.emne);
      if (r.hoved) r.hoved.textContent = navn;
      if (r.knap) r.knap.setAttribute('aria-label', visArtikler(navn));
      if (!r.panel) return;
      r.panel.setAttribute('aria-label', navn);
      var kort = r.panel.querySelector('.dd-kort');
      if (kort) kort.textContent = fras(r.emne.kort);
      var alla = r.panel.querySelector('.dd-alla');
      if (alla) alla.textContent = alleTekst(r.total, navn);
      var rows = (STOF[r.emne.slug] || []).slice(0, 6);
      var poster = r.panel.querySelectorAll('.dd-post');
      for (var i = 0; i < poster.length && i < rows.length; i++) {
        var t = poster[i].querySelector('.dd-titel');
        if (t) t.textContent = titelAf(rows[i]);
        var d = poster[i].querySelector('.dd-dato');
        if (d) d.textContent = datoAf(rows[i].dato) + ' \u00b7 ' + rows[i].min + ' min';
      }
    });
    MOBIL.forEach(function (m) {
      var navn = emneNavn(m.emne);
      var span = m.knap && m.knap.querySelector('span');
      if (span) span.innerHTML = navn + (m.aktiv ? ' <em>' + fras('(nu)') + '</em>' : '');
      var alla = m.liste && m.liste.querySelector('.mm-alle');
      if (alla) alla.textContent = alleKort(navn);
      var rows = STOF[m.emne.slug] || [];
      var links = m.liste ? m.liste.querySelectorAll('a[data-slug]') : [];
      for (var j = 0; j < links.length && j < rows.length; j++) links[j].textContent = titelAf(rows[j]);
    });
  }

  function init() {
    if (!document.querySelector('.section-nav') && !document.getElementById('mobile-menu')) return;
    byggDesktop();
    byggMobil();
    opdaterSprog();
    document.addEventListener('nordlys:lang', function () { setTimeout(opdaterSprog, 40); });
    document.addEventListener('click', function (ev) {
      if (!ev.target.closest('.nav-dd')) lukAlle();
    });
    window.addEventListener('resize', lukAlle);
    window.addEventListener('scroll', lukAlle, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
