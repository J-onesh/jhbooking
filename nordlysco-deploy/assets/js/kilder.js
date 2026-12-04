/* Nordlys & Co. — fotograf og licens under forsidekortene.
   Fotografen skal navngives ved CC BY / CC BY-SA. Se assets/img/KILDER.md. */
(function () {
  'use strict';
  var KILDER = {
    'assets/img/cannabis-2026/kvinde-ryger-i-bilen.jpg': 'Illustration / fotomontage: Nordlys & Co.',
    'assets/img/cannabis-2026/pusher-street-opgravet-2024.jpg': 'Foto: Penguin · CC BY-SA 4.0',
    'assets/img/udland-nov-2026/fn-generalforsamling-new-york.jpg': 'Foto: DinoSoupCanada · CC BY-SA 4.0',
    'assets/img/udland-nov-2026/monusco-ebola-forsyninger-beni-drc.jpg': 'Foto: MONUSCO / Mamadou Alain Coulibaly · CC BY-SA 2.0',
    'assets/img/udland-nov-2026/palais-des-nations-fn-geneve.jpg': 'Foto: Yann Forget · CC BY-SA 3.0',
    'assets/img/udland-nov-2026/havvindmoeller-nordsoeen-thorntonbank.jpg': 'Foto: Hans Hillewaert · CC BY-SA 4.0',
    'assets/img/us-and-them-2026/movia-bus-vesterbrogade.jpg': 'Foto: Leif Jørgensen · CC BY-SA 4.0',
    'assets/img/bill-burr-2026/bill-burr-mikrofon.jpg': 'Foto: Gage Skidmore · CC BY-SA 2.0',
    'assets/img/karachi-redning-2026/shahrah-e-faisal-karachi.jpg': 'Foto: کراچی (srsly) · CC BY-SA 2.0',
    'assets/img/nepal-tunnel-2026/vandkrafttunnel-rasuwa-nepal.jpg': 'Foto: Nirmal Dulal · CC BY-SA 3.0',
    'assets/img/gaza-whistleblowere-2026/jabalia-destruction.jpg': 'Arkivfoto: Wikimedia Commons · CC BY-SA 4.0',
    'assets/img/historie-2026/hero.jpg': 'Arkivfoto: Zoltan Kluger / GPO · public domain',
    'assets/img/tupac-2026/strip.jpg': 'Foto: Wikimedia Commons · CC BY-SA',
    'assets/img/magtens-maend/christiansborg-skygge.jpg': 'Illustration / foto: Nordlys & Co.',
    'assets/img/gaeldssanering-2026/delekort-1200x630.jpg': 'Grafik: Nordlys & Co.',
    'assets/img/hertil-2026/imperiets-storhedstid-og-nedfald.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/amoc-2026/havstroem.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/peter-thiel-palantir/dansk-politi.jpg': 'Foto: Dickelbers · CC BY-SA 4.0',
    'assets/img/iran-dc-2026/washington-capitol-dusk.jpg': 'Foto: Martin Falbisoner · CC BY-SA 3.0',
    'assets/img/lpff-2026/rio-cinema-dalston.jpg': 'Foto: Andrew Woodyatt · CC BY-SA 4.0',
    'assets/img/simon-squibb-2026/simon-squibb-max-amini-wild-truth.jpg': 'Billede: Max Amini / YouTube',
    'assets/img/gaza-2026/1600/vestbredden-mughayyir-brandt-hus.jpg': 'Arkivfoto: Wikimedia Commons · CC0',
    'assets/img/gaza-2026/1600/gaza-rafah-luftfoto.jpg': 'Arkivfoto: Ashraf Amra · CC BY-SA 3.0',
    'assets/img/voldsoffer-debat/domhuset-nytorv-med-lov.jpg': 'Foto: Daderot · CC0',
    'assets/img/konspiration/hero-uap-gimbal.jpg': 'Stillbillede: U.S. Department of Defense · public domain',
    'assets/img/trump-produkter/trump-tower-indgang.jpg': 'Foto: Quintin Soloviev · CC BY 4.0',
    'assets/img/derby-2026/fanmarch-politi-oesterbrogade.jpg': 'Stillbillede: Bjørn Nielsen (bpn-foto.dk)',
    'assets/img/protokol/politi-ved-demonstration.jpg': 'Foto: BillyDK · CC BY-SA 3.0',
    'assets/img/domstol/christiansborg-slotsholmen.jpg': 'Foto: Colin · CC BY-SA 4.0',
    'assets/img/domstol/hoejesteret-slotsholmen.jpg': 'Foto: xiquinhosilva · CC BY 2.0',
    'assets/img/ai-debat/serverhall-naer.jpg': 'Foto: PiDatacenters · CC BY-SA 4.0',
    'assets/img/ai-debat/serverhall-gang.jpg': 'Foto: PiDatacenters · CC BY-SA 4.0',
    'assets/img/ai-debat/hero-serverhall.jpg': 'Foto: PiDatacenters · CC BY-SA 4.0',
    'assets/img/jordens-skjulte-vande.jpg': 'Foto: The Metropolitan Museum of Art · public domain',
    'assets/img/credits/pol_p2_1.jpg': 'Foto: Christian Ursilva · CC BY-SA 4.0',
    'assets/img/credits/prs_p1_0.jpg': 'Foto: Tilma2000 · CC BY 4.0',
    'assets/img/crop-circles/julia-set-stonehenge-1996.png': 'Foto: The Why Files',
    'assets/img/pyramide-resonans.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/eu-ai-act-bruessels.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/offshore-wind-denmark.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/gta6-2026/vice-city-neon.jpg': 'Illustration: Nordlys & Co.',
    'assets/img/alles-laegehus-2026/lagedaekning.jpg': 'Illustration: Nordlys & Co.'
  };

  function opdaterKilder() {
    var strip = document.querySelector('.story-strip');
    if (!strip || !strip.parentNode) return;

    var brugt = Object.keys(KILDER).filter(function (k) {
      return document.querySelector('img[src="' + k + '"]');
    }).map(function (k) { return KILDER[k]; })
      .filter(function (v, i, a) { return a.indexOf(v) === i && v.indexOf('Nordlys & Co.') < 0; });

    var eksisterende = strip.parentNode.querySelector('p.kilde');
    if (!brugt.length) {
      if (eksisterende) eksisterende.parentNode.removeChild(eksisterende);
      return;
    }

    var tekst = 'Forsidefotos: ' + brugt.join(' · ') + '. Øvrige illustrationer: Nordlys & Co.';
    if (eksisterende) {
      eksisterende.textContent = tekst;
    } else {
      var el = document.createElement('p');
      el.className = 'kilde';
      el.textContent = tekst;
      var efter = strip.nextElementSibling && strip.nextElementSibling.classList.contains('front-swipe-hint')
        ? strip.nextElementSibling.nextSibling
        : strip.nextSibling;
      strip.parentNode.insertBefore(el, efter);
    }
  }

  opdaterKilder();
  document.addEventListener('nordlys:hoved', opdaterKilder);
})();
