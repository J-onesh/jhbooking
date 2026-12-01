/* Nordlys & Co. — SEO, Google AdSense & SoMe-vækstmodul (30. nov. 2026)
   ----------------------------------------------------------------------
   Indlæses automatisk på alle sider og artikler via main.js.
   Sørger for:
     1. Samtykkestyret indlæsning af GA4, Meta Pixel og LinkedIn Insight Tag
     2. Schema.org JSON-LD berigelse (NewsMediaOrganization, Person sameAs, BreadcrumbList)
     3. Diskrete, mærkede annoncepladser (Google AdSense + Nordlys-husannonce som reserve)
     4. Opgraderede deleknapper (Instagram, LinkedIn, Facebook, X, Mobil-deling) med UTM-sporing
     5. Markér-og-del citat i artikler (direkte til LinkedIn, Facebook og Instagram)
     6. Konverteringskort efter artikler (Del + Følg på LinkedIn/SoMe + Gratis nyhedsbrev)
     7. »Følg redaktionen« og »Cookievalg« i footeren på alle 4 sprog (DA / SV / EN / NO)
   ---------------------------------------------------------------------- */
(function () {
  "use strict";
  if (window.__nordlysVaekstReady) return;
  window.__nordlysVaekstReady = true;

  var CFG = window.NORDLYS_VAEKST || {};
  var ADS = CFG.adsense || { enabled: true, client: "ca-pub-6886037267057484", autoAds: true, slots: {} };
  var ANA = CFG.analytics || {};
  var SOC = CFG.social || { linkedin: "https://www.linkedin.com/in/jonas-h%C3%A5kansson-790a0a449" };
  var GFM_URL = CFG.gofundme || "https://www.gofundme.com/f/uafhngig-journalistik-fra-krydsrefererede-kilder";
  var DEEP = location.pathname.indexOf("/articles/") !== -1;
  var BASE = DEEP ? "../" : "";

  /* ---------- 1. Oversættelser på alle fire sprog (DA / SV / EN / NO) ---------- */
  var T = {
    da: {
      adLabel: "Annonce",
      adHouseLabel: "Annonce · Nordlys & Co.",
      adInTitle: "Nå nordiske beslutningstagere uden støj",
      adInSub: "38.000 månedlige læsere · 71 pct. ledere, stiftere og rådgivere · Tydeligt mærkede formater.",
      adInCta: "Se muligheder →",
      adEndTitle: "The Nordlys Dispatch — gratis morgenbrief kl. 07:30",
      adEndSub: "De fem vigtigste nordiske historier om samfund, retsstat, AI og erhverv direkte i din indbakke.",
      adEndCta: "Abonnér gratis →",
      shareKicker: "Del & følg uafhængig journalistik",
      shareHeading: "Gør historien synlig — del den med dit netværk",
      shareLead: "Uafhængig journalistik vokser gennem læsere, der deler artikler på LinkedIn, Facebook og Instagram.",
      btnLinkedin: "Del på LinkedIn",
      btnFacebook: "Del på Facebook",
      btnInstagram: "Del til Instagram",
      btnNative: "Del på mobilen",
      btnCopy: "Kopiér link",
      copiedToast: "Link kopieret til udklipsholderen ✓",
      igToast: "Opslagstekst + link kopieret — sæt direkte ind på Instagram eller i Story ✓",
      followHeading: "Følg redaktionen:",
      followLinkedin: "Følg Jonas Håkansson på LinkedIn",
      followInstagram: "Følg på Instagram",
      followFacebook: "Følg på Facebook",
      followBio: "Seneste links (/bio)",
      nlTitle: "Få næste artikel direkte — gratis",
      nlSub: "Én skarp morgenbrief kl. 07:30. Ingen algoritmer, ingen spam, afmeld med ét klik.",
      nlEmailPh: "din@email.dk",
      nlConsent: "Jeg giver samtykke til at modtage nyhedsbrevet jf. privatlivspolitikken.",
      nlBtn: "Tilmeld gratis →",
      nlSending: "Sender tilmelding…",
      nlInvalid: "Indtast venligst en gyldig e-mailadresse.",
      nlNeedConsent: "Sæt venligst flueben ved samtykke først.",
      nlOk: "Tak! Tjek din indbakke for at bekræfte tilmeldingen.",
      nlErr: "Tilmeldingen kunne ikke gennemføres lige nu. Prøv igen om lidt.",
      quoteLabel: "Del citat:",
      quoteCopied: "Citat + link kopieret — klar til Instagram, LinkedIn eller Facebook ✓",
      cookiePrefs: "Cookievalg",
      footerFollow: "Følg med",
      igShareAria: "Del til Instagram / kopiér opslag",
      nativeShareAria: "Del via telefonens apps",
      gfmLead: "Vil du støtte uafhængig journalistik fra krydsrefererede kilder?",
      gfmSub: "Støt via GoFundMe"
    },
    sv: {
      adLabel: "Annons",
      adHouseLabel: "Annons · Nordlys & Co.",
      adInTitle: "Nå nordiska beslutsfattare utan brus",
      adInSub: "38 000 månatliga läsare · 71 % ledare, grundare och rådgivare · Tydligt märkta format.",
      adInCta: "Se format →",
      adEndTitle: "The Nordlys Dispatch — kostnadsfri morgonbrief kl. 07:30",
      adEndSub: "De fem viktigaste nordiska nyheterna om samhälle, rättsstat, AI och näringsliv i din inkorg.",
      adEndCta: "Prenumerera gratis →",
      shareKicker: "Dela & följ oberoende journalistik",
      shareHeading: "Gör artikeln synlig — dela den i ditt nätverk",
      shareLead: "Oberoende journalistik växer genom läsare som delar artiklar på LinkedIn, Facebook och Instagram.",
      btnLinkedin: "Dela på LinkedIn",
      btnFacebook: "Dela på Facebook",
      btnInstagram: "Dela till Instagram",
      btnNative: "Dela i mobilen",
      btnCopy: "Kopiera länk",
      copiedToast: "Länk kopierad till urklipp ✓",
      igToast: "Inläggstext + länk kopierad — klistra in på Instagram eller i Story ✓",
      followHeading: "Följ redaktionen:",
      followLinkedin: "Följ Jonas Håkansson på LinkedIn",
      followInstagram: "Följ på Instagram",
      followFacebook: "Följ på Facebook",
      followBio: "Senaste länkarna (/bio)",
      nlTitle: "Få nästa artikel direkt — gratis",
      nlSub: "En skarp morgonbrief kl. 07:30. Inga algoritmer, ingen spam, avsluta med ett klick.",
      nlEmailPh: "din@epost.se",
      nlConsent: "Jag samtycker till att ta emot nyhetsbrevet enligt integritetspolicyn.",
      nlBtn: "Prenumerera gratis →",
      nlSending: "Skickar anmälan…",
      nlInvalid: "Ange en giltig e-postadress.",
      nlNeedConsent: "Markera rutan för samtycke först.",
      nlOk: "Tack! Kontrollera din inkorg för att bekräfta anmälan.",
      nlErr: "Anmälan kunde inte genomföras just nu. Försök igen om en stund.",
      quoteLabel: "Dela citat:",
      quoteCopied: "Citat + länk kopierat — redo för Instagram, LinkedIn eller Facebook ✓",
      cookiePrefs: "Kakval",
      footerFollow: "Följ oss",
      igShareAria: "Dela till Instagram / kopiera inlägg",
      nativeShareAria: "Dela via telefonens appar",
      gfmLead: "Vill du stötta oberoende journalistik från korsrefererade källor?",
      gfmSub: "Stöd via GoFundMe"
    },
    en: {
      adLabel: "Advertisement",
      adHouseLabel: "Advertisement · Nordlys & Co.",
      adInTitle: "Reach Nordic decision-makers without programmatic noise",
      adInSub: "38,000 monthly readers · 71% executives, founders and advisers · Clearly labelled placements.",
      adInCta: "View media kit →",
      adEndTitle: "The Nordlys Dispatch — free morning brief at 07:30 CET",
      adEndSub: "The five essential Nordic stories on society, rule of law, AI and business straight to your inbox.",
      adEndCta: "Subscribe free →",
      shareKicker: "Share & follow independent journalism",
      shareHeading: "Help this reporting travel — share with your network",
      shareLead: "Independent journalism grows when readers share stories on LinkedIn, Facebook and Instagram.",
      btnLinkedin: "Share on LinkedIn",
      btnFacebook: "Share on Facebook",
      btnInstagram: "Share to Instagram",
      btnNative: "Share via phone",
      btnCopy: "Copy link",
      copiedToast: "Link copied to clipboard ✓",
      igToast: "Caption + link copied — ready to paste on Instagram or Stories ✓",
      followHeading: "Follow the newsroom:",
      followLinkedin: "Follow Jonas Håkansson on LinkedIn",
      followInstagram: "Follow on Instagram",
      followFacebook: "Follow on Facebook",
      followBio: "Latest links (/bio)",
      nlTitle: "Get the next investigation free",
      nlSub: "One sharp morning brief at 07:30 CET. No algorithms, no spam, one-click unsubscribe.",
      nlEmailPh: "you@company.com",
      nlConsent: "I consent to receive the newsletter under the privacy policy.",
      nlBtn: "Subscribe free →",
      nlSending: "Submitting…",
      nlInvalid: "Please enter a valid e-mail address.",
      nlNeedConsent: "Please tick the consent box first.",
      nlOk: "Thank you! Please check your inbox to confirm your subscription.",
      nlErr: "Could not complete sign-up right now. Please try again shortly.",
      quoteLabel: "Share quote:",
      quoteCopied: "Quote + link copied — ready for Instagram, LinkedIn or Facebook ✓",
      cookiePrefs: "Cookie settings",
      footerFollow: "Follow",
      igShareAria: "Share to Instagram / copy caption",
      nativeShareAria: "Share via mobile apps",
      gfmLead: "Want to back independent journalism from cross-referenced sources?",
      gfmSub: "Support on GoFundMe"
    },
    no: {
      adLabel: "Annonse",
      adHouseLabel: "Annonse · Nordlys & Co.",
      adInTitle: "Nå nordiske beslutningstakere uten støy",
      adInSub: "38 000 månedlige lesere · 71 % ledere, gründere og rådgivere · Tydelig merkede formater.",
      adInCta: "Se muligheter →",
      adEndTitle: "The Nordlys Dispatch — gratis morgenbrief kl. 07:30",
      adEndSub: "De fem viktigste nordiske sakene om samfunn, rettsstat, AI og næringsliv rett i innboksen.",
      adEndCta: "Abonner gratis →",
      shareKicker: "Del & følg uavhengig journalistikk",
      shareHeading: "Gjør saken synlig — del den med nettverket ditt",
      shareLead: "Uavhengig journalistikk vokser når lesere deler artikler på LinkedIn, Facebook og Instagram.",
      btnLinkedin: "Del på LinkedIn",
      btnFacebook: "Del på Facebook",
      btnInstagram: "Del til Instagram",
      btnNative: "Del på mobilen",
      btnCopy: "Kopier lenke",
      copiedToast: "Lenke kopiert til utklippstavlen ✓",
      igToast: "Innleggstekst + lenke kopiert — klar til Instagram eller Story ✓",
      followHeading: "Følg redaksjonen:",
      followLinkedin: "Følg Jonas Håkansson på LinkedIn",
      followInstagram: "Følg på Instagram",
      followFacebook: "Følg på Facebook",
      followBio: "Siste lenker (/bio)",
      nlTitle: "Få neste artikkel direkte — gratis",
      nlSub: "Én skarp morgenbrief kl. 07:30. Ingen algoritmer, ingen søppelpost, avmeld med ett klikk.",
      nlEmailPh: "din@epost.no",
      nlConsent: "Jeg samtykker til å motta nyhetsbrevet jf. personvernerklæringen.",
      nlBtn: "Meld på gratis →",
      nlSending: "Sender påmelding…",
      nlInvalid: "Vennligst skriv inn en gyldig e-postadresse.",
      nlNeedConsent: "Kryss av for samtykke først.",
      nlOk: "Takk! Sjekk innboksen din for å bekrefte påmeldingen.",
      nlErr: "Påmeldingen kunne ikke gjennomføres nå. Prøv igjen om litt.",
      quoteLabel: "Del sitat:",
      quoteCopied: "Sitat + lenke kopiert — klar til Instagram, LinkedIn eller Facebook ✓",
      cookiePrefs: "Valg for informasjonskapsler",
      footerFollow: "Følg med",
      igShareAria: "Del til Instagram / kopier innlegg",
      nativeShareAria: "Del via telefonens apper",
      gfmLead: "Vil du støtte uavhengig journalistikk fra kryssrefererte kilder?",
      gfmSub: "Støtt på GoFundMe"
    }
  };
  function tr(key) {
    var l = window.nordlysLang || document.documentElement.lang || "da";
    var dict = T[l] || T.da;
    return dict[key] || T.da[key] || "";
  }

  /* ---------- 2. Indsæt komponent-CSS (mobil- og broadsheet-tilpasset) ---------- */
  (function injectStyles() {
    if (document.querySelector("style[data-nordlys-vaekst]")) return;
    var st = document.createElement("style");
    st.setAttribute("data-nordlys-vaekst", "1");
    st.textContent = [
      ".nl-adsense-wrap{background:var(--card,#fffefa);border:1px solid var(--line,#d8d2c6);border-radius:6px;margin:1.65rem 0;padding:1.35rem 1rem .85rem;position:relative;overflow:hidden;box-shadow:0 1px 4px rgba(24,42,66,.04)}",
      ".nl-adsense-wrap .ad-tag{position:absolute;top:.36rem;left:.6rem;font-family:var(--sans,sans-serif);font-size:.54rem;letter-spacing:.15em;text-transform:uppercase;color:#667080;background:var(--paper-2,#f4f1e9);padding:.13rem .42rem;border-radius:3px;font-weight:700}",
      ".nl-adsense-fallback{display:flex;align-items:center;justify-content:space-between;gap:1rem;text-align:left}",
      ".nl-adsense-fallback .ad-print{font-family:var(--serif,Georgia,serif);font-size:.98rem;font-weight:700;color:var(--ink,#151b22);line-height:1.28}",
      ".nl-adsense-fallback .ad-sub{font-family:var(--sans,sans-serif);font-size:.75rem;color:var(--muted,#667080);margin-top:.18rem;line-height:1.45}",
      ".nl-adsense-fallback .ad-cta{font-family:var(--sans,sans-serif);font-size:.68rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;border:1.5px solid var(--navy,#173b63);border-radius:999px;padding:.4rem .88rem;color:var(--navy,#173b63)!important;white-space:nowrap;text-decoration:none!important;flex-shrink:0}",
      ".nl-adsense-fallback .ad-cta:hover{background:var(--navy,#173b63);color:#fff!important}",
      ".nl-growth-box{margin:2.1rem 0 1.4rem;padding:1.45rem 1.5rem;background:var(--card,#fffefa);border:1px solid var(--line,#d8d2c6);border-top:3px solid var(--navy,#173b63);border-radius:6px;box-shadow:var(--shadow,0 3px 16px rgba(24,42,66,.07))}",
      ".nl-growth-kicker{font-family:var(--sans,sans-serif);font-size:.66rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--red,#c8102e);display:block;margin-bottom:.35rem}",
      ".nl-growth-box h3{font-family:var(--serif,Georgia,serif);font-size:1.25rem;line-height:1.25;color:var(--ink,#151b22);margin:0 0 .35rem}",
      ".nl-growth-lead{font-family:var(--sans,sans-serif);font-size:.86rem;color:var(--muted,#667080);margin:0 0 .95rem;line-height:1.5}",
      ".nl-share-pills{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.15rem}",
      ".nl-share-pill{display:inline-flex;align-items:center;gap:.42rem;padding:.48rem .85rem;border-radius:6px;border:1px solid var(--line,#d8d2c6);background:#fff;color:var(--ink,#151b22);font-family:var(--sans,sans-serif);font-size:.78rem;font-weight:700;cursor:pointer;transition:border-color .15s,background .15s,color .15s}",
      ".nl-share-pill:hover{border-color:var(--navy,#173b63);background:var(--crimson-soft,#edf4f9);color:var(--navy,#173b63)}",
      ".nl-share-pill.primaer{background:var(--navy,#173b63);border-color:var(--navy,#173b63);color:#fff}",
      ".nl-share-pill.primaer:hover{background:var(--navy-dark,#102e4f);color:#fff}",
      ".nl-growth-divider{border:0;border-top:1px solid var(--line-soft,#ebe7dd);margin:1.05rem 0}",
      ".nl-growth-nl{display:grid;grid-template-columns:1.1fr 1.2fr;gap:1rem;align-items:start}",
      ".nl-growth-nl h4{font-family:var(--serif,Georgia,serif);font-size:1.03rem;color:var(--ink,#151b22);margin:0 0 .25rem}",
      ".nl-growth-nl p{font-family:var(--sans,sans-serif);font-size:.79rem;color:var(--muted,#667080);margin:0;line-height:1.45}",
      ".nl-growth-form{display:flex;flex-direction:column;gap:.45rem}",
      ".nl-growth-row{display:flex;gap:.45rem}",
      ".nl-growth-row input[type=email]{flex:1;min-width:0;padding:.52rem .72rem;border:1px solid var(--line,#d8d2c6);border-radius:5px;font-family:var(--sans,sans-serif);font-size:.84rem;background:#fff;color:var(--ink,#151b22)}",
      ".nl-growth-row button{padding:.52rem .92rem;border-radius:5px;border:0;background:var(--red,#c8102e);color:#fff;font-family:var(--sans,sans-serif);font-size:.78rem;font-weight:800;cursor:pointer;white-space:nowrap}",
      ".nl-growth-row button:hover{background:#a30d24}",
      ".nl-growth-consent{display:flex;gap:.42rem;align-items:flex-start;font-family:var(--sans,sans-serif);font-size:.72rem;color:var(--muted,#667080);line-height:1.38}",
      ".nl-growth-msg{font-family:var(--sans,sans-serif);font-size:.78rem;margin:0}",
      ".nl-growth-msg.ok{color:#146c43;font-weight:600}",
      ".nl-growth-msg.err{color:#b02a37;font-weight:600}",
      ".nl-follow-strip{display:flex;flex-wrap:wrap;align-items:center;gap:.55rem;margin-top:.95rem;padding-top:.85rem;border-top:1px solid var(--line-soft,#ebe7dd);font-family:var(--sans,sans-serif);font-size:.76rem;color:var(--muted,#667080)}",
      ".nl-follow-link{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .68rem;border-radius:999px;background:var(--paper-2,#f4f1e9);border:1px solid var(--line,#d8d2c6);font-weight:700;font-size:.74rem;color:var(--navy,#173b63)!important;text-decoration:none!important}",
      ".nl-follow-link:hover{border-color:var(--navy,#173b63);background:#fff}",
      ".nl-toast{position:fixed;left:50%;bottom:1.3rem;transform:translateX(-50%);background:#151b22;color:#fff;padding:.62rem 1.05rem;border-radius:999px;font-family:var(--sans,sans-serif);font-size:.8rem;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.24);z-index:9999;max-width:calc(100vw - 1.5rem);text-align:center}",
      ".nl-quote-pop{position:absolute;z-index:9990;background:#151b22;color:#fff;padding:.35rem .5rem;border-radius:7px;display:flex;align-items:center;gap:.32rem;box-shadow:0 6px 20px rgba(0,0,0,.25);font-family:var(--sans,sans-serif);font-size:.72rem}",
      ".nl-quote-pop span{color:rgba(255,255,255,.72);padding:0 .22rem;font-weight:600}",
      ".nl-quote-pop button{background:rgba(255,255,255,.12);border:0;color:#fff;padding:.26rem .52rem;border-radius:4px;font-size:.71rem;font-weight:700;cursor:pointer}",
      ".nl-quote-pop button:hover{background:var(--red,#c8102e)}",
      ".nl-cookie-btn{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-decoration:underline;opacity:.9}",
      "@media (max-width:720px){.nl-growth-box{padding:1.15rem 1rem}.nl-growth-nl{grid-template-columns:1fr}.nl-growth-row{flex-direction:column}.nl-growth-row button{width:100%}.nl-adsense-fallback{flex-direction:column;align-items:flex-start;gap:.55rem}}",
      "@media print{.nl-adsense-wrap,.nl-growth-box,.nl-quote-pop,.nl-toast{display:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  })();

  /* ---------- 3. Hjælpefunktioner til deling + UTM-attribution ---------- */
  function canonicalBaseUrl() {
    var c = document.querySelector('link[rel="canonical"]');
    var raw = (c && c.href) || (location.origin + location.pathname);
    return raw.split("#")[0];
  }

  function urlWithUtm(source, campaign) {
    var base = canonicalBaseUrl();
    try {
      var u = new URL(base);
      u.searchParams.set("utm_source", source);
      u.searchParams.set("utm_medium", "social");
      u.searchParams.set("utm_campaign", campaign || "article_share");
      return u.toString();
    } catch (_) {
      var sep = base.indexOf("?") === -1 ? "?" : "&";
      return base + sep + "utm_source=" + encodeURIComponent(source) + "&utm_medium=social&utm_campaign=" + encodeURIComponent(campaign || "article_share");
    }
  }

  function pageTitleClean() {
    var h1 = document.querySelector("article h1, main h1");
    if (h1 && h1.textContent.trim()) return h1.textContent.trim();
    return document.title.replace(/\s*[—–|-]\s*Nordlys.*$/i, "").trim() || document.title;
  }

  function pageDekClean() {
    var d = document.querySelector(".article-dek, meta[name='description']");
    if (!d) return "";
    return (d.tagName === "META" ? d.getAttribute("content") : d.textContent || "").trim();
  }

  var toastTimer = null;
  function showToast(msg) {
    var old = document.querySelector(".nl-toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "nl-toast";
    el.setAttribute("role", "status");
    el.setAttribute("data-no-i18n", "1");
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (el.isConnected) el.remove(); }, 3400);
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        if (okMsg) showToast(okMsg);
      }).catch(function () {});
    }
  }

  function shareChannel(channel, quoteText) {
    var title = pageTitleClean();
    var dek = pageDekClean();
    var url = urlWithUtm(channel, quoteText ? "quote_share" : "article_share");
    var shareLine = quoteText
      ? "»" + quoteText + "« — " + title + " (Nordlys & Co.)"
      : title + " — Nordlys & Co.";

    if (channel === "facebook") {
      window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url) + (quoteText ? "&quote=" + encodeURIComponent("»" + quoteText + "«") : ""), "_blank", "noopener,noreferrer,width=620,height=540");
    } else if (channel === "linkedin") {
      if (quoteText) copyText("»" + quoteText + "«\n\nFra artiklen »" + title + "« på Nordlys & Co.:\n" + url, null);
      window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url), "_blank", "noopener,noreferrer,width=620,height=560");
    } else if (channel === "x") {
      window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(shareLine) + "&url=" + encodeURIComponent(url), "_blank", "noopener,noreferrer,width=560,height=440");
    } else if (channel === "instagram") {
      var igText = (quoteText ? "»" + quoteText + "«\n\n" : "") + "»" + title + "«\n" + (dek ? dek + "\n\n" : "\n") + "Læs hele artiklen på Nordlys & Co.: " + url;
      copyText(igText, tr("igToast"));
      if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "")) {
        navigator.share({ title: title, text: shareLine, url: url }).catch(function () {});
      }
    } else if (channel === "native") {
      if (navigator.share) {
        navigator.share({ title: title, text: dek || shareLine, url: url }).catch(function () {});
      } else {
        copyText(url, tr("copiedToast"));
      }
    } else if (channel === "mail") {
      location.href = "mailto:?subject=" + encodeURIComponent(shareLine) + "&body=" + encodeURIComponent((dek ? dek + "\n\n" : "") + url);
    } else if (channel === "copy") {
      copyText(quoteText ? ("»" + quoteText + "« — " + title + "\n" + url) : url, quoteText ? tr("quoteCopied") : tr("copiedToast"));
    }
  }
  window.nordlysDel = shareChannel;

  /* ---------- 4. Opgradér eksisterende .share-row i artikelhovedet ---------- */
  function upgradeArticleShareRow() {
    document.querySelectorAll(".share-row").forEach(function (row) {
      if (row.getAttribute("data-vaekst-upgraded")) return;
      row.setAttribute("data-vaekst-upgraded", "1");

      /* Indsæt Instagram-knap lige efter LinkedIn */
      var igBtn = document.createElement("button");
      igBtn.type = "button";
      igBtn.className = "share-btn";
      igBtn.setAttribute("data-share", "instagram");
      igBtn.setAttribute("data-no-i18n", "1");
      igBtn.setAttribute("aria-label", tr("igShareAria"));
      igBtn.title = tr("igShareAria");
      igBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
      var liBtn = row.querySelector('[data-share="linkedin"]');
      if (liBtn && liBtn.nextSibling) row.insertBefore(igBtn, liBtn.nextSibling);
      else row.appendChild(igBtn);

      igBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        shareChannel("instagram");
      });

      /* På enheder med Web Share API tilføjes desuden direkte mobil-delingsknap */
      if (navigator.share) {
        var natBtn = document.createElement("button");
        natBtn.type = "button";
        natBtn.className = "share-btn";
        natBtn.setAttribute("data-no-i18n", "1");
        natBtn.setAttribute("aria-label", tr("nativeShareAria"));
        natBtn.title = tr("nativeShareAria");
        natBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
        natBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          shareChannel("native");
        });
        row.appendChild(natBtn);
      }
    });
  }

  /* ---------- 5. Schema.org JSON-LD berigelse (sameAs + BreadcrumbList) ---------- */
  function enrichStructuredData() {
    var sameAsList = [];
    if (SOC.linkedin) sameAsList.push(SOC.linkedin);
    if (SOC.instagram) sameAsList.push(SOC.instagram);
    if (SOC.facebook) sameAsList.push(SOC.facebook);
    if (SOC.x) sameAsList.push(SOC.x);

    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (scr) {
      try {
        var data = JSON.parse(scr.textContent);
        if (!data || typeof data !== "object") return;
        var changed = false;

        if (data["@type"] === "NewsMediaOrganization") {
          if (sameAsList.length && !data.sameAs) { data.sameAs = sameAsList; changed = true; }
          if (!data.publishingPrinciples) { data.publishingPrinciples = "https://nordlysco.dk/standards.html"; changed = true; }
          if (!data.ethicsPolicy) { data.ethicsPolicy = "https://nordlysco.dk/standards.html"; changed = true; }
          if (!data.masthead) { data.masthead = "https://nordlysco.dk/about.html"; changed = true; }
          if (!data.founder) {
            data.founder = {
              "@type": "Person",
              "name": "Jonas Håkansson",
              "jobTitle": "Ansvarshavende redaktør",
              "url": "https://nordlysco.dk/about.html#masthead",
              "sameAs": SOC.linkedin ? [SOC.linkedin] : undefined
            };
            changed = true;
          }
        } else if (data["@type"] === "NewsArticle") {
          if (data.author && typeof data.author === "object" && !Array.isArray(data.author)) {
            if (SOC.linkedin && String(data.author.name || "").indexOf("Jonas") !== -1 && !data.author.sameAs) {
              data.author.sameAs = [SOC.linkedin];
              data.author.jobTitle = "Ansvarshavende redaktør";
              changed = true;
            }
          }
          if (data.publisher && typeof data.publisher === "object" && sameAsList.length && !data.publisher.sameAs) {
            data.publisher.sameAs = sameAsList;
            changed = true;
          }
        }
        if (changed) scr.textContent = JSON.stringify(data);
      } catch (_) {}
    });

    /* Tilføj BreadcrumbList JSON-LD på artikler og emnesider, hvis den ikke allerede findes */
    if (!document.querySelector('script[data-vaekst-breadcrumb]')) {
      var crumbNav = document.querySelector('nav[aria-label*="Brød"]');
      if (crumbNav) {
        var items = [
          { "@type": "ListItem", "position": 1, "name": "Nordlys & Co.", "item": "https://nordlysco.dk/" }
        ];
        var label = crumbNav.textContent.replace(/^.*?›\s*/, "").trim();
        if (label) {
          items.push({ "@type": "ListItem", "position": 2, "name": label, "item": canonicalBaseUrl() });
          if (DEEP) {
            items[1].item = "https://nordlysco.dk/index.html#samfund";
            items.push({ "@type": "ListItem", "position": 3, "name": pageTitleClean(), "item": canonicalBaseUrl() });
          }
          var ld = document.createElement("script");
          ld.type = "application/ld+json";
          ld.setAttribute("data-vaekst-breadcrumb", "1");
          ld.textContent = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": items
          });
          document.head.appendChild(ld);
        }
      }
    }
  }

  /* ---------- 6. Google AdSense-enheder + rolig husannonce som reserve ---------- */
  function buildAdUnit(kind) {
    if (!ADS || ADS.enabled === false) return null;
    var slotId = (ADS.slots && ADS.slots[kind]) ? String(ADS.slots[kind]).trim() : "";
    var wrap = document.createElement("aside");
    wrap.className = "nl-adsense-wrap";
    wrap.setAttribute("aria-label", tr("adLabel"));
    wrap.setAttribute("data-no-i18n", "1");
    wrap.setAttribute("data-ad-kind", kind);

    var tag = document.createElement("span");
    tag.className = "ad-tag";
    tag.textContent = slotId ? tr("adLabel") : tr("adHouseLabel");
    wrap.appendChild(tag);

    function renderFallback() {
      tag.textContent = tr("adHouseLabel");
      var fb = wrap.querySelector(".nl-adsense-fallback");
      if (!fb) {
        fb = document.createElement("div");
        fb.className = "nl-adsense-fallback";
        wrap.appendChild(fb);
      }
      var isEnd = kind === "afterArticle";
      var href = BASE + (isEnd ? "newsletter.html" : "advertise.html");
      fb.innerHTML =
        '<div>' +
          '<div class="ad-print"></div>' +
          '<div class="ad-sub"></div>' +
        '</div>' +
        '<a class="ad-cta"></a>';
      fb.querySelector(".ad-print").textContent = tr(isEnd ? "adEndTitle" : "adInTitle");
      fb.querySelector(".ad-sub").textContent = tr(isEnd ? "adEndSub" : "adInSub");
      var a = fb.querySelector(".ad-cta");
      a.href = href;
      a.textContent = tr(isEnd ? "adEndCta" : "adInCta");
    }

    if (slotId && ADS.client) {
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", ADS.client);
      ins.setAttribute("data-ad-slot", slotId);
      if (kind === "inArticle") {
        ins.setAttribute("data-ad-layout", "in-article");
        ins.setAttribute("data-ad-format", "fluid");
      } else {
        ins.setAttribute("data-ad-format", "auto");
        ins.setAttribute("data-full-width-responsive", "true");
      }
      wrap.appendChild(ins);
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (_) {
        ins.remove();
        renderFallback();
      }
      setTimeout(function () {
        var st = ins.getAttribute("data-ad-status");
        if (st === "unfilled" || (!st && ins.offsetHeight < 12)) {
          ins.style.display = "none";
          renderFallback();
        }
      }, 3200);
    } else {
      renderFallback();
    }

    return wrap;
  }

  function ensureInArticleAd() {
    var body = document.querySelector("article .article-body");
    if (!body || body.querySelector('[data-ad-kind="inArticle"]')) return;
    var h2s = body.querySelectorAll("h2");
    var ps = body.querySelectorAll("p");
    if (h2s.length < 3 && ps.length < 7) return;

    var ad = buildAdUnit("inArticle");
    if (!ad) return;
    var anchor = h2s.length >= 3 ? h2s[2] : ps[4];
    if (anchor && anchor.parentNode === body) {
      body.insertBefore(ad, anchor);
    }
  }

  function upgradePlaceholderAds() {
    /* Opgradér statiske "Denne plads er ledig"-bokse på forsiden og ældre artikler */
    document.querySelectorAll(".ad-slot.ad-inline:not(.ad-house)").forEach(function (box) {
      if (box.getAttribute("data-vaekst-ad") || box.getAttribute("data-forside-ad")) return;
      box.setAttribute("data-vaekst-ad", "1");
      var replacement = buildAdUnit("leaderboard");
      if (replacement && box.parentNode) {
        box.parentNode.replaceChild(replacement, box);
      }
    });
  }

  /* ---------- 7. Konverteringskort efter artikler (Del + Følg + Nyhedsbrev) ---------- */
  function buildGrowthBox() {
    var art = document.querySelector("article");
    var body = art && art.querySelector(".article-body");
    if (!art || !body || art.querySelector(".nl-growth-box")) return;

    var sec = document.createElement("section");
    sec.className = "nl-growth-box";
    sec.setAttribute("data-no-i18n", "1");

    function renderBox() {
      var privHref = BASE + "privacy.html";
      var bioHref = BASE + "bio.html";
      var rssHref = BASE + "rss.xml";

      sec.innerHTML =
        '<span class="nl-growth-kicker"></span>' +
        '<h3></h3>' +
        '<p class="nl-growth-lead"></p>' +
        '<div class="nl-share-pills">' +
          '<button type="button" class="nl-share-pill primaer" data-vshare="linkedin">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM4.5 9h1v12h-1zM9.5 9h.95v1.7h.05c.13-.25.46-.88 1.6-.88 1.7 0 2.4 1.1 2.4 2.9V21h-1v-5.6c0-1.6-.4-2.5-1.5-2.5-1.2 0-1.95.9-1.95 2.6V21h-1z"/></svg>' +
            '<span data-t="btnLinkedin"></span>' +
          '</button>' +
          '<button type="button" class="nl-share-pill" data-vshare="facebook">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' +
            '<span data-t="btnFacebook"></span>' +
          '</button>' +
          '<button type="button" class="nl-share-pill" data-vshare="instagram">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' +
            '<span data-t="btnInstagram"></span>' +
          '</button>' +
          (navigator.share ? '<button type="button" class="nl-share-pill" data-vshare="native"><span data-t="btnNative"></span></button>' : '') +
          '<button type="button" class="nl-share-pill" data-vshare="copy"><span data-t="btnCopy"></span></button>' +
        '</div>' +
        '<hr class="nl-growth-divider">' +
        '<div class="nl-growth-nl">' +
          '<div><h4 data-t="nlTitle"></h4><p data-t="nlSub"></p></div>' +
          '<form class="nl-growth-form" novalidate>' +
            '<input type="text" name="website_hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
            '<div class="nl-growth-row">' +
              '<input type="email" name="email" required autocomplete="email">' +
              '<button type="submit" data-t="nlBtn"></button>' +
            '</div>' +
            '<label class="nl-growth-consent"><input type="checkbox" name="consent" style="margin-top:.15rem"> <a class="nl-priv-a" style="color:inherit;text-decoration:underline"></a></label>' +
            '<p class="nl-growth-msg" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
        '<div class="nl-gfm-bund-stribe">' +
          '<span class="nl-gfm-bund-tekst" data-t="gfmLead"></span>' +
          '<a class="nl-gfm-knap" href="' + GFM_URL + '" target="_blank" rel="noopener noreferrer">' +
            '<svg class="nl-gfm-ikon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' +
            '<span class="nl-gfm-tekst">' +
              '<span class="nl-gfm-navn">GoFundMe</span>' +
              '<span class="nl-gfm-under" data-t="gfmSub"></span>' +
            '</span>' +
          '</a>' +
        '</div>' +
        '<div class="nl-follow-strip"><strong data-t="followHeading"></strong></div>';

      sec.querySelector(".nl-growth-kicker").textContent = tr("shareKicker");
      sec.querySelector("h3").textContent = tr("shareHeading");
      sec.querySelector(".nl-growth-lead").textContent = tr("shareLead");
      sec.querySelectorAll("[data-t]").forEach(function (el) {
        el.textContent = tr(el.getAttribute("data-t"));
      });
      var emInput = sec.querySelector('input[type="email"]');
      if (emInput) emInput.placeholder = tr("nlEmailPh");
      var privA = sec.querySelector(".nl-priv-a");
      if (privA) {
        privA.href = privHref;
        privA.textContent = tr("nlConsent");
      }

      var strip = sec.querySelector(".nl-follow-strip");
      function addFollow(href, label, external) {
        if (!href) return;
        var a = document.createElement("a");
        a.className = "nl-follow-link";
        a.href = href;
        if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        a.textContent = label;
        strip.appendChild(a);
      }
      addFollow(SOC.linkedin, tr("followLinkedin"), true);
      addFollow(SOC.instagram, tr("followInstagram"), true);
      addFollow(SOC.facebook, tr("followFacebook"), true);
      addFollow(bioHref, tr("followBio"), false);
      addFollow(rssHref, "RSS", false);

      sec.querySelectorAll("[data-vshare]").forEach(function (b) {
        b.addEventListener("click", function () {
          shareChannel(b.getAttribute("data-vshare"));
        });
      });

      var form = sec.querySelector(".nl-growth-form");
      var msg = sec.querySelector(".nl-growth-msg");
      var busy = false;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (busy) return;
        var hp = form.querySelector('input[name="website_hp"]');
        if (hp && hp.value) return;
        var email = (emInput.value || "").trim().slice(0, 254);
        var consent = form.querySelector('input[name="consent"]');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          msg.className = "nl-growth-msg err";
          msg.textContent = tr("nlInvalid");
          return;
        }
        if (consent && !consent.checked) {
          msg.className = "nl-growth-msg err";
          msg.textContent = tr("nlNeedConsent");
          return;
        }
        busy = true;
        msg.className = "nl-growth-msg";
        msg.textContent = tr("nlSending");
        fetch("/nyhedsbrev/tilmeld.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            navn: "",
            consent: "1",
            kilde: "artikel-bund",
            sprog: (window.nordlysLang || "da").slice(0, 2),
            website_hp: ""
          })
        }).then(function (r) {
          return r.json().catch(function () { return { ok: r.ok }; });
        }).then(function (d) {
          msg.className = "nl-growth-msg " + (d && d.ok ? "ok" : "err");
          msg.textContent = (d && d.besked) || tr(d && d.ok ? "nlOk" : "nlErr");
          if (d && d.ok) { emInput.value = ""; if (consent) consent.checked = false; }
          busy = false;
        }).catch(function () {
          msg.className = "nl-growth-msg err";
          msg.textContent = tr("nlErr");
          busy = false;
        });
      });
    }

    renderBox();
    document.addEventListener("nordlys:lang", renderBox);

    if (body.nextSibling) art.insertBefore(sec, body.nextSibling);
    else art.appendChild(sec);

    /* Efter-artikel annonceplads (diskret under konverteringskortet) */
    var afterAd = buildAdUnit("afterArticle");
    if (afterAd) {
      if (sec.nextSibling) art.insertBefore(afterAd, sec.nextSibling);
      else art.appendChild(afterAd);
    }
  }

  /* ---------- 8. Markér-og-del citat i artikler (Quote Share) ---------- */
  function initQuoteShare() {
    var body = document.querySelector("article .article-body");
    if (!body) return;
    var pop = null;
    function removePop() { if (pop && pop.isConnected) pop.remove(); pop = null; }

    document.addEventListener("mouseup", function (e) {
      if (pop && pop.contains(e.target)) return;
      setTimeout(function () {
        var sel = window.getSelection && window.getSelection();
        var txt = sel ? String(sel.toString() || "").replace(/\s+/g, " ").trim() : "";
        if (!txt || txt.length < 24 || txt.length > 280 || !sel.rangeCount) {
          removePop();
          return;
        }
        var node = sel.anchorNode;
        if (!node || !body.contains(node.nodeType === 1 ? node : node.parentNode)) {
          removePop();
          return;
        }
        removePop();
        var rect = sel.getRangeAt(0).getBoundingClientRect();
        if (!rect || (!rect.width && !rect.height)) return;

        pop = document.createElement("div");
        pop.className = "nl-quote-pop";
        pop.setAttribute("data-no-i18n", "1");
        var lbl = document.createElement("span");
        lbl.textContent = tr("quoteLabel");
        pop.appendChild(lbl);

        [
          ["linkedin", "LinkedIn"],
          ["facebook", "Facebook"],
          ["instagram", "Instagram"]
        ].forEach(function (pair) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = pair[1];
          b.addEventListener("click", function (ev) {
            ev.preventDefault();
            shareChannel(pair[0], txt);
            removePop();
          });
          pop.appendChild(b);
        });

        document.body.appendChild(pop);
        var top = Math.max(8, window.scrollY + rect.top - 44);
        var left = Math.min(window.innerWidth - pop.offsetWidth - 10, Math.max(10, window.scrollX + rect.left + (rect.width / 2) - (pop.offsetWidth / 2)));
        pop.style.top = top + "px";
        pop.style.left = left + "px";
      }, 20);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") removePop(); });
  }

  /* ---------- 9. Footer: sociale profiler + »Cookievalg« ---------- */
  function enhanceFooter() {
    var fb = document.querySelector(".footer-bottom");
    if (fb && !fb.querySelector(".nl-cookie-btn")) {
      var linksDiv = fb.children[1] || fb.lastElementChild;
      if (linksDiv) {
        var sep = document.createTextNode(" · ");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nl-cookie-btn";
        btn.setAttribute("data-no-i18n", "1");
        btn.textContent = tr("cookiePrefs");
        btn.addEventListener("click", function () {
          if (typeof window.nordlysAabnSamtykke === "function") window.nordlysAabnSamtykke();
        });
        document.addEventListener("nordlys:lang", function () { btn.textContent = tr("cookiePrefs"); });
        linksDiv.appendChild(sep);
        linksDiv.appendChild(btn);
      }
    }

    var legalCol = document.querySelector(".footer-grid > div:last-child, .footer-top > div:last-child");
    if (legalCol && !legalCol.querySelector("[data-vaekst-social]")) {
      var box = document.createElement("div");
      box.setAttribute("data-vaekst-social", "1");
      box.setAttribute("data-no-i18n", "1");
      box.style.marginTop = ".65rem";

      function renderFooterLinks() {
        box.innerHTML = "";
        if (SOC.linkedin) {
          var li = document.createElement("a");
          li.href = SOC.linkedin;
          li.target = "_blank";
          li.rel = "noopener noreferrer";
          li.textContent = SOC.linkedinLabel || "LinkedIn";
          box.appendChild(li);
        }
        if (SOC.instagram) {
          var ig = document.createElement("a");
          ig.href = SOC.instagram;
          ig.target = "_blank";
          ig.rel = "noopener noreferrer";
          ig.textContent = SOC.instagramLabel || "Instagram";
          box.appendChild(ig);
        }
        if (SOC.facebook) {
          var fa = document.createElement("a");
          fa.href = SOC.facebook;
          fa.target = "_blank";
          fa.rel = "noopener noreferrer";
          fa.textContent = SOC.facebookLabel || "Facebook";
          box.appendChild(fa);
        }
        var bio = document.createElement("a");
        bio.href = BASE + "bio.html";
        bio.textContent = tr("followBio");
        box.appendChild(bio);
      }
      renderFooterLinks();
      document.addEventListener("nordlys:lang", renderFooterLinks);
      legalCol.appendChild(box);
    }
  }

  /* ---------- 10. Samtykkestyret indlæsning af GA4, Meta Pixel & LinkedIn ---------- */
  var pixelsLoaded = false;
  function loadConsentScriptsIfAllowed() {
    if (pixelsLoaded) return;
    var ok = typeof window.nordlysHarSamtykke === "function" && window.nordlysHarSamtykke();
    if (!ok) return;
    pixelsLoaded = true;

    /* Google Analytics 4 (kun hvis ID er sat i vaekst-config.js) */
    var gaId = String(ANA.ga4MeasurementId || "").trim();
    if (/^G-[A-Z0-9]+$/i.test(gaId)) {
      var gs = document.createElement("script");
      gs.async = true;
      gs.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
      document.head.appendChild(gs);
      window.dataLayer = window.dataLayer || [];
      var g = window.gtag || function () { window.dataLayer.push(arguments); };
      g("js", new Date());
      g("config", gaId, { anonymize_ip: true });
    }

    /* Meta Pixel (Facebook & Instagram — kun hvis ID er sat) */
    var mpId = String(ANA.metaPixelId || "").trim();
    if (/^\d{8,20}$/.test(mpId) && !window.fbq) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,"script","https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", mpId);
      window.fbq("track", "PageView");
    }

    /* LinkedIn Insight Tag (kun hvis Partner ID er sat) */
    var liId = String(ANA.linkedinPartnerId || "").trim();
    if (/^\d{4,15}$/.test(liId) && !window._linkedin_data_partner_ids) {
      window._linkedin_partner_id = liId;
      window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
      window._linkedin_data_partner_ids.push(liId);
      var ls = document.createElement("script");
      ls.async = true;
      ls.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
      document.head.appendChild(ls);
    }
  }

  /* ---------- Initialisering ---------- */
  function init() {
    enrichStructuredData();
    upgradeArticleShareRow();
    upgradePlaceholderAds();
    ensureInArticleAd();
    buildGrowthBox();
    initQuoteShare();
    enhanceFooter();
    loadConsentScriptsIfAllowed();

    document.addEventListener("nordlys:lang", function () {
      /* Hvis kurateret oversættelse udskifter .article-body, sikres in-article-pladsen igen */
      setTimeout(function () {
        ensureInArticleAd();
        document.querySelectorAll(".nl-adsense-wrap").forEach(function (w) {
          var kind = w.getAttribute("data-ad-kind");
          var slotId = (ADS.slots && ADS.slots[kind]) ? String(ADS.slots[kind]).trim() : "";
          var tg = w.querySelector(".ad-tag");
          if (tg) tg.textContent = (slotId && !w.querySelector(".nl-adsense-fallback")) ? tr("adLabel") : tr("adHouseLabel");
          var fb = w.querySelector(".nl-adsense-fallback");
          if (fb) {
            var isEnd = kind === "afterArticle";
            var p = fb.querySelector(".ad-print");
            var s = fb.querySelector(".ad-sub");
            var c = fb.querySelector(".ad-cta");
            if (p) p.textContent = tr(isEnd ? "adEndTitle" : "adInTitle");
            if (s) s.textContent = tr(isEnd ? "adEndSub" : "adInSub");
            if (c) c.textContent = tr(isEnd ? "adEndCta" : "adInCta");
          }
        });
      }, 60);
    });

    document.addEventListener("nordlys:consent", function (e) {
      if (e && e.detail && e.detail.granted) loadConsentScriptsIfAllowed();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
