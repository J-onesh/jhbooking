/* Nordlys & Co. — Central konfiguration for AdSense, SEO, Analyse & Sociale Medier (30. nov. 2026)
   ------------------------------------------------------------------------------------------------
   Ret kun i denne fil, når du opretter nye annonceenheder, måle-ID'er eller sociale profiler.
   Alle artikler, forsiden, emnesiderne og /bio.html henter automatisk indstillingerne herfra. */
window.NORDLYS_VAEKST = {
  siteUrl: "https://nordlysco.dk",
  siteName: "Nordlys & Co.",
  bioUrl: "https://nordlysco.dk/bio.html",

  /* Google AdSense (ca-pub-6886037267057484)
     · autoAds: true lader Google vise Auto Ads, hvis det er slået til i AdSense-panelet.
     · slots: Indsæt det 10-cifrede data-ad-slot fra Google AdSense (f.eks. "1234567890"),
       når du opretter faste annonceenheder under Annoncer -> Efter annonceenhed.
       Står et felt tomt (""), anmoder boksen om en responsiv AdSense-enhed og viser en
       rolig, mærket Nordlys-husannonce, indtil Google leverer en annonce på pladsen. */
  adsense: {
    enabled: true,
    client: "ca-pub-6886037267057484",
    autoAds: true,
    slots: {
      leaderboard: "",
      inArticle: "",
      afterArticle: ""
    }
  },

  /* Samtykkestyret statistik & kampagnemåling (aktiveres ALDRIG før brugeren trykker »OK«)
     · ga4MeasurementId: f.eks. "G-XXXXXXXXXX" fra Google Analytics 4
     · metaPixelId:      f.eks. "123456789012345" fra Meta Events Manager (Facebook & Instagram)
     · linkedinPartnerId: f.eks. "1234567" fra LinkedIn Campaign Manager */
  analytics: {
    ga4MeasurementId: "",
    metaPixelId: "",
    linkedinPartnerId: ""
  },

  /* Sociale profiler & støtte — vises automatisk i header, footer, efter artikler, på stoet.html, /bio.html og i Schema.org sameAs. */
  gofundme: "https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder",
  social: {
    linkedin: "https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449",
    linkedinLabel: "Jonas Håkansson · LinkedIn",
    instagram: "",
    instagramLabel: "Nordlys & Co. · Instagram",
    facebook: "",
    facebookLabel: "Nordlys & Co. · Facebook",
    x: ""
  }
};
