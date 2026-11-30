/* Nordlys & Co. — samtykke til cookies + Google Consent Mode v2 (opdateret 30. nov. 2026).
   -----------------------------------------------------------------------------------------
   · Google Consent Mode v2 initialiseres straks med 'denied' som udgangspunkt i EU/EØS,
     så Google AdSense og evt. GA4 overholder EU User Consent Policy og GDPR.
   · Når brugeren vælger »OK« ('alle'), opdateres både Consent Mode v2 ('granted') og
     Cookiebot.submitCustomConsent(true, true, true), og samtykkestyrede målescripts må køre.
   · Når brugeren vælger »Kun nødvendige«, forbliver markedsføring og statistik 'denied'
     (AdSense må kun anmode om kontekstuelle, ikke-personaliserede annoncer).
   · Brugeren kan til enhver tid ændre sit valg via »Cookievalg« i footeren eller på
     privatlivssiden (window.nordlysAabnSamtykke()).
   ----------------------------------------------------------------------------------------- */
(function () {
  'use strict';

  var NOEGLE = 'nordlys-samtykke';

  /* 1. Google Consent Mode v2 — skal ligge i dataLayer så tidligt som muligt */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var gemt = null;
  try { gemt = localStorage.getItem(NOEGLE); } catch (e) {}
  var harSamtykke = gemt === 'alle';

  gtag('consent', 'default', {
    ad_storage: harSamtykke ? 'granted' : 'denied',
    ad_user_data: harSamtykke ? 'granted' : 'denied',
    ad_personalization: harSamtykke ? 'granted' : 'denied',
    analytics_storage: harSamtykke ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', !harSamtykke);
  gtag('set', 'url_passthrough', false);

  /* Skjul Cookiebots standard-overlay + svævende knap (må ikke fjernes fra DOM pga. offsetHeight-animation) */
  (function () {
    var st = document.createElement('style');
    st.textContent = '#cookiebanner,#CookiebotWidget,.CookiebotWidget,#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}';
    document.head.appendChild(st);
  })();

  function opdaterSamtykke(alle) {
    try {
      gtag('consent', 'update', {
        ad_storage: alle ? 'granted' : 'denied',
        ad_user_data: alle ? 'granted' : 'denied',
        ad_personalization: alle ? 'granted' : 'denied',
        analytics_storage: alle ? 'granted' : 'denied'
      });
      gtag('set', 'ads_data_redaction', !alle);
    } catch (e) {}
    try {
      if (window.Cookiebot && typeof window.Cookiebot.submitCustomConsent === 'function') {
        window.Cookiebot.submitCustomConsent(true, !!alle, !!alle);
      }
    } catch (e) {}
    try {
      document.dispatchEvent(new CustomEvent('nordlys:consent', { detail: { granted: !!alle } }));
    } catch (e) {}
  }

  /* Cookiebots objekt er asynkront — synkronisér også når Cookiebot melder sig klar */
  window.addEventListener('CookiebotOnDialogInit', function () {
    var v = null;
    try { v = localStorage.getItem(NOEGLE); } catch (e) {}
    if (v) opdaterSamtykke(v === 'alle');
  });

  /* Teksterne findes på alle fire sprog og dækker både statistik og annoncer (EU Consent Policy). */
  var TEKST = {
    da: {
      p1: 'Vi bruger cookies.',
      p2: ' Til at huske dit valg, måle hvilke historier der læses, og vise relevante annoncer (Google AdSense). Siger du kun nødvendige, fravælges sporing og tilpassede annoncer. ',
      link: 'Privatliv & partnere',
      nej: 'Kun nødvendige',
      alle: 'Acceptér alle'
    },
    sv: {
      p1: 'Vi använder kakor.',
      p2: ' För att minnas ditt val, mäta vilka artiklar som läses och visa relevanta annonser (Google AdSense). Väljer du endast nödvändiga väljs spårning och anpassade annonser bort. ',
      link: 'Integritet & partner',
      nej: 'Endast nödvändiga',
      alle: 'Acceptera alla'
    },
    en: {
      p1: 'We use cookies.',
      p2: ' To remember your choice, measure readership and show relevant ads (Google AdSense). Choosing necessary only opts out of tracking and personalised ads. ',
      link: 'Privacy & partners',
      nej: 'Necessary only',
      alle: 'Accept all'
    },
    no: {
      p1: 'Vi bruker informasjonskapsler.',
      p2: ' For å huske valget ditt, måle hvilke saker som leses og vise relevante annonser (Google AdSense). Velger du kun nødvendige, velges sporing og tilpassede annonser bort. ',
      link: 'Personvern & partnere',
      nej: 'Kun nødvendige',
      alle: 'Godta alle'
    }
  };
  function tekst() { return TEKST[window.nordlysLang || 'da'] || TEKST.da; }

  function visBjaelke() {
    var eksisterende = document.getElementById('samtykke');
    if (eksisterende) eksisterende.remove();

    var privHref = location.pathname.indexOf('/articles/') !== -1 ? '../privacy.html' : 'privacy.html';
    var bj = document.createElement('div');
    bj.id = 'samtykke';
    bj.setAttribute('role', 'dialog');
    bj.setAttribute('aria-label', 'Cookies');
    bj.setAttribute('data-no-i18n', '1');

    function tegn() {
      var t = tekst();
      bj.innerHTML =
        '<p><strong>' + t.p1 + '</strong>' + t.p2 +
        '<a href="' + privHref + '">' + t.link + '</a></p>' +
        '<div class="samtykke-knapper">' +
          '<button type="button" data-valg="nej">' + t.nej + '</button>' +
          '<button type="button" class="primaer" data-valg="alle">' + t.alle + '</button>' +
        '</div>';
    }
    tegn();
    document.addEventListener('nordlys:lang', function () { if (bj.isConnected) tegn(); });

    bj.addEventListener('click', function (e) {
      var knap = e.target.closest('[data-valg]');
      if (!knap) return;
      var alle = knap.getAttribute('data-valg') === 'alle';
      try { localStorage.setItem(NOEGLE, alle ? 'alle' : 'noedvendige'); } catch (err) {}
      opdaterSamtykke(alle);
      bj.remove();
    });

    (document.body || document.documentElement).appendChild(bj);
  }

  /* Gør det muligt at genåbne cookievalget når som helst (lovkrav i EU/DK + AdSense) */
  window.nordlysAabnSamtykke = function () {
    visBjaelke();
  };
  window.nordlysHarSamtykke = function () {
    try { return localStorage.getItem(NOEGLE) === 'alle'; } catch (e) { return false; }
  };

  if (gemt) {
    opdaterSamtykke(harSamtykke);
    return;
  }

  visBjaelke();
})();
