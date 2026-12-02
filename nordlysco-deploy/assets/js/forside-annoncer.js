/* Nordlys & Co. — Separat styrefil KUN til forsidens annoncer.
   ---------------------------------------------------------------------------
   Her skifter du forsidens tre annoncepladser på få sekunder — helt uden at
   redigere i index.html.

   tilstand:
     "adsense" -> Viser Google AdSense automatisk (og bruger kortet nedenfor som
                  pæn reserve, hvis AdBlock er aktiv eller slotId endnu er tom).
     "egen"    -> Viser altid din egen / direkte solgte annonce nedenfor.
   --------------------------------------------------------------------------- */
window.NORDLYS_FORSIDE_ANNONCER = {
  top: {
    tilstand: "adsense",
    slotId: "", /* Indsæt evt. numerisk Google AdSense slot-ID her */
    maerkat: "Annonce · Nordlys & Co.",
    overskrift: "The Nordlys Dispatch — fem skarpe historier kl. 07:30",
    tekst: "Gratis morgenbrief om politik, geopolitik, samfund og økonomi. Uden betalingsmur.",
    billede: "assets/img/annoncer/nordlys-ai-topbanner.jpg",
    knapTekst: "Tilmeld gratis →",
    link: "newsletter.html"
  },
  midt: {
    tilstand: "adsense",
    slotId: "", /* Indsæt evt. numerisk Google AdSense slot-ID her */
    maerkat: "Annonce · Partnerplads",
    overskrift: "Vil du ramme beslutningstagere i hele Norden?",
    tekst: "Tydeligt mærkede placeringer på forside og i morgenbriefet. Ingen skjult sporing.",
    knapTekst: "Se mediakit →",
    link: "advertise.html"
  },
  side: {
    tilstand: "adsense",
    slotId: "", /* Indsæt evt. numerisk Google AdSense slot-ID her */
    maerkat: "Annonce · Nordlys & Co.",
    overskrift: "Følg redaktionens seneste udgivelser ét sted",
    tekst: "Alle nyeste artikler, direkte genveje til Instagram, Facebook og LinkedIn samt dagens avis.",
    billede: "assets/img/annoncer/nordlys-ai-sidebar.jpg",
    knapTekst: "Åbn overblikket →",
    link: "bio.html"
  }
};
