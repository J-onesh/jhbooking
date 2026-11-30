# Nordlys & Co. — Drejebog for Google AdSense, SEO & Vækst på Instagram, Facebook og LinkedIn

Denne drejebog gennemgår alt, der er sat op i `nordlysco-deploy/`, og de få praktiske trin i dine eksterne konti (Google AdSense, Google Search Console samt Instagram, Facebook og LinkedIn), der får det maksimale ud af opsætningen.

---

## 1. Ét centralt kontrolpanel: `nordlysco-deploy/assets/js/vaekst-config.js`

Alle nøgler, annonce-slots og sociale profil-links er samlet ét eneste sted, så du aldrig behøver redigere 40+ HTML-filer:

```js
// nordlysco-deploy/assets/js/vaekst-config.js
adsense: {
  enabled: true,
  client: "ca-pub-6886037267057484",
  slots: {
    topLeaderboard: "", // Valgfrit: indsæt numerisk AdSense data-ad-slot ID
    inArticle: "",      // Valgfrit: indsæt numerisk In-Article slot ID
    afterArticle: "",   // Valgfrit: indsæt numerisk Efter-artikel slot ID
    sidebar: ""
  }
},
social: {
  linkedin: "https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449",
  linkedinCompany: "",  // Indsæt evt. LinkedIn-virksomhedsside her senere
  facebook: "",         // Indsæt Facebook-side URL her, når den er oprettet
  instagram: "",        // Indsæt Instagram-profil URL her, når den er oprettet
  instagramHandle: "@nordlysco",
  bioUrl: "https://nordlysco.dk/bio.html"
},
analytics: {
  ga4MeasurementId: "",  // F.eks. "G-XXXXXXXXXX" (aktiveres kun efter samtykke)
  metaPixelId: "",       // F.eks. "123456789012345" (aktiveres kun efter samtykke)
  linkedinPartnerId: ""  // F.eks. "1234567" (aktiveres kun efter samtykke)
}
```

Når du indsætter din kommende Instagram- eller Facebook-side i `social`, dukker knapperne automatisk op i sidens footer, efter hver artikel, i Schema.org `sameAs` og på `/bio.html`.

---

## 2. Google AdSense — Hvad er løst teknisk, og hvad skal du tjekke i AdSense?

### Hvad der nu er på plads på `nordlysco.dk`
1. **`/ads.txt` oprettet**: `google.com, pub-6886037267057484, DIRECT, f08c47fec0942fa0` ligger nu i roden (`https://nordlysco.dk/ads.txt`), så Google verificerer domænet som autoriseret sælger og fjerner advarslen om manglende `ads.txt`.
2. **`.htaccess` Content-Security-Policy (CSP) åbnet for AdSense**: Tidligere blokerede serverens strenge CSP Google AdSense-, FundingChoices- og DoubleClick-domæner i læsernes browsere. De nødvendige Google-domæner er nu hvidlistet sikkert uden at slække på sidens øvrige sikkerhed.
3. **Google Consent Mode v2 i `samtykke.js`**:
   - Standard i EU/EØS er nu `denied` for `ad_storage`, `ad_user_data`, `ad_personalization` og `analytics_storage`, indtil læseren klikker **»Acceptér alle«**.
   - Klikker læseren **»Kun nødvendige«**, sendes signal om ikke-personaliserede, kontekstuelle annoncer uden profilering.
   - I sidefoden og på `privacy.html` findes nu et permanent link/knap (**»Cookievalg« / »Ændr dit cookievalg«**), som åbner samtykkepanelet igen.
4. **Diskrete annonceplaceringer + Auto Ads**:
   - Alle sider indlæser AdSense (`ca-pub-6886037267057484`).
   - På artikler oprettes tydeligt mærkede **»Annonce«**-bokse midt i artiklen (ved længere artikler) og efter artiklen — adskilt fra `.article-body`, så sprogoversætteren (DA/SV/EN/NO) aldrig overskriver dem.
   - Indtil du evt. indsætter specifikke numeriske `slot`-ID'er i `vaekst-config.js` (eller mens AdBlock er aktiv), vises en pæn redaktionel **husannonce** for *The Nordlys Dispatch*, så der aldrig opstår tomme hvide huller.

### Dine 3 hurtige tjek i Google AdSense-panelet
1. Log ind på **Google AdSense → Sites** og tjek at `nordlysco.dk` står som **Ready** og `ads.txt` som **Authorized** (der går typisk 24–48 timer efter deploy, før Google genindlæser `ads.txt`).
2. Gå til **Ads → By site → `nordlysco.dk`**:
   - Slå **Auto ads** til (du kan skrue *Ad load* ned på ca. 35–45 %, så avisudtrykket forbliver roligt og troværdigt).
   - Ønsker du faste annonceenheder i de indbyggede bokse, opretter du under **Ads → By ad unit** én *Display ad* (`topLeaderboard`), én *In-article ad* (`inArticle`) og én *Display/Multiplex ad* (`afterArticle`) og indsætter de tre tal-ID'er i `vaekst-config.js`.
3. Under **Privacy & messaging → European regulations (GDPR)**: Google kræver i EU enten deres egen gratis IAB TCF v2.2-besked (Google FundingChoices — er allerede tilladt i `.htaccess`!) eller en certificeret CMP. Vi anbefaler at slå Googles egen gratis **GDPR-message** til direkte inde i AdSense-konsollen (1 klik, ingen kodeændring nødvendig).

---

## 3. SEO, Google News & Google Discover

### Hvad der nu arbejder for organisk trafik
- **Alle 40 artikler og 21 sektioner/sider er indekseret** i `sitemap.xml` (61 URL'er i alt — inkl. Google Image Sitemap `<image:image>` med billedtitler på samtlige artikler).
- **Dedikeret Google News Sitemap (`https://nordlysco.dk/news-sitemap.xml`)** med alle publicerede artikler, dansk sprogkode og nøgleord.
- **Opgraderet RSS-feed (`https://nordlysco.dk/rss.xml`)** med alle 40 artikler, kategorier og fulde `1200×630` `<media:content>`-billeder (kræves af Google Publisher Center og SoMe-automatisering).
- **Google Discover-parathed**: `max-image-preview:large` + ægte `1200×630` Open Graph-billeder med `og:image:width` og `og:image:height` + `Cross-Origin-Resource-Policy: cross-origin` på billeder, så Google, Facebook og LinkedIn altid kan hente miniaturebilleder uden blokering.
- **Schema.org strukturerede data**:
  - `WebSite` med `SearchAction` (`https://nordlysco.dk/?q={search_term_string}`) — understøttet direkte i `main.js`.
  - `NewsMediaOrganization` + `Person` (`Jonas Håkansson`) med `sameAs` til LinkedIn, redaktionelle standarder (`publishingPrinciples`) og kolofon (`masthead`) — styrker Googles E-E-A-T-vurdering markant for nyhedsmedier.
  - Automatisk `BreadcrumbList` på samtlige artikler (`Forside → Kategori → Artikel`).
- **Opdateret statisk HTML på forsiden (`index.html`)**: De 10 nyeste artikler ligger nu direkte i den rå HTML før JavaScript kører, så søgerobotter straks crawler de seneste udgivelser.

### Dine 2 trin i Google Search Console
1. Åbn **Google Search Console** for `https://nordlysco.dk/` → **Sitemaps** og indsend begge:
   - `https://nordlysco.dk/sitemap.xml`
   - `https://nordlysco.dk/news-sitemap.xml`
2. Opret gerne en gratis profil i **Google Publisher Center** (`publishercenter.google.com`), tilføj `nordlysco.dk` og peg sektionen ind på `https://nordlysco.dk/rss.xml`.

### Når du udgiver en ny artikel fremover
Kør disse to kommandoer i repoet før deploy — så opdateres `sitemap.xml`, `news-sitemap.xml`, `rss.xml` og forsidens statiske top-10 helt automatisk ud fra `meta-artikler.js`:
```bash
node tools/byg-seo-feeds.js
node tools/opdater-rodsider.js
```

---

## 4. Instagram, Facebook & LinkedIn — Sådan konverterer du følgere til læsere på `nordlysco.dk`

### A. Sæt `https://nordlysco.dk/bio.html` ind på dine profiler i dag
Instagram tillader ikke klikbare links i almindelige billedtekster. Derfor har vi bygget **`https://nordlysco.dk/bio.html`**:
- Siden trækker **helt automatisk** de 8 nyeste artikler fra `meta-artikler.js` med forsidebillede, kategori og læsetid — du skal aldrig opdatere dit link-i-bio manuelt.
- Siden rummer desuden direkte tilmelding til *The Nordlys Dispatch* og knap til din LinkedIn-profil, og fungerer på dansk, svensk, engelsk og norsk.
- **Gør dette nu:** Indsæt `https://nordlysco.dk/bio.html` som website/bio-link på din Instagram-profil, Facebook-side og under kontaktoplysninger/udvalgte links på din LinkedIn-profil.

### B. Brug det indbyggede SoMe-studie (`tools/some-studie.html`)
Åbn filen `tools/some-studie.html` i din browser på computeren:
1. Vælg en hvilken som helst af dine 40 artikler i rullemenuen.
2. Download færdige højopløselige billedkort i **1080 × 1350 px (4:5 portræt — fylder mest på mobilskærmen i Instagram, Facebook og LinkedIn)** samt **1080 × 1920 px (9:16 til Instagram/Facebook Story)** i tre avis-farvetemaer.
3. Skift faneblad mellem **LinkedIn**, **Facebook** og **Instagram** og klik **»Kopiér opslagstekst«** — komplet med debatspørgsmål, hashtags og automatiske UTM-links (`?utm_source=linkedin&utm_medium=social&utm_campaign=redaktion`), så du kan se præcis hvilke opslag der skaffer flest læsere.

### C. Nye delefunktioner på selve websitet (allerede aktive på alle 40 artikler)
- **Udvidet delebjælke**: Læsere har nu én-kliks deling til **LinkedIn**, **Facebook**, **Instagram / Story**, **Del** (åbner telefonens indbyggede iOS/Android-delemenu til Instagram DM, Messenger, WhatsApp og SMS), **X**, **E-mail** og **Kopiér link** — alle med automatisk UTM-sporing.
- **Markér-og-del citater**: Når en læser markerer et skarpt citat (25–320 tegn) i en artikel på `nordlysco.dk`, dukker en lille redaktionel deleboble op med **»Del citat på LinkedIn«** og **»Kopiér citat«** inkl. artikellink.
- **Konverteringskort under hver artikel**: Lige efter brødteksten møder læseren et kort, der inviterer til at dele artiklen med sit netværk, tilmelde sig nyhedsbrevet og følge Jonas Håkansson på LinkedIn.

### D. Anbefalet ugentlig rytme (15 minutter pr. artikel)
1. **LinkedIn (største driver af kvalificerede danske/nordiske læsere)**:
   - Del fra din personlige profil (`Jonas Håkansson`) — personlige profiler får 3–5× højere organisk rækkevidde end virksomhedssider.
   - Brug den skarpe to-linjers åbner fra `tools/some-studie.html` og afslut altid med et konkret spørgsmål til kommentarsporet. Svar på de første kommentarer inden for den første time.
2. **Facebook**:
   - Indsæt artikellinket med UTM — alle artikler og de to nye udgivelser har skarpe `1200×630` delekort (`summary_large_image`), som Facebook viser som store klikbare billedkort.
   - Hvis Facebook nogensinde cacher et gammelt billede, opfrisker du det på 5 sekunder i **Meta Sharing Debugger** (`developers.facebook.com/tools/debug/`) eller **LinkedIn Post Inspector** (`linkedin.com/post-inspector/`).
3. **Instagram (Feed + Story-kombinationen der giver klik)**:
   - Læg **1080 × 1350 (4:5)** kortet fra `tools/some-studie.html` i Feed med teksten *»Læs hele artiklen via link i bio → nordlysco.dk/bio.html«*.
   - Del straks opslaget til din **Instagram Story** (eller brug **1080 × 1920** Story-kortet) og sæt Instagrams **»Link«-sticker** direkte til artiklens UTM-adresse (`?utm_source=instagram_story&utm_medium=social`). Det er Story-linkstickeren + `/bio.html`, der flytter følgere fra Instagram direkte ind på `nordlysco.dk`.
4. **Automatiser via RSS**:
   - Fordi `https://nordlysco.dk/rss.xml` nu indeholder fulde `1200×630`-billeder (`<media:content>`), kan du koble RSS-feedet direkte til en gratis konto hos **Buffer** eller **Metricool**, så nye artikler automatisk lægger sig klar som kladder til LinkedIn, Facebook og Instagram.
