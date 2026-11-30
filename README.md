![Netlify examples](netlify-badge-examples.png)

# Netlify Feature Tour

**Access this demo site**: https://feature-tour.netlify.app

[![Netlify Status](https://api.netlify.com/api/v1/badges/fad6792e-1c44-44db-bd79-ea74b42b0f89/deploy-status)](https://app.netlify.com/sites/feature-tour/deploys)

## About this example site

This site provides a path to get started learning about Netlify features.

- 📚 [Docs Getting Started Tutorial](https://docs.netlify.com/get-started/?utm_medium=social&utm_source=github&utm_campaign=devex-ph&utm_content=devex-examples)

## Speedily deploy your own version

Deploy your own version of this example site by selecting the Deploy to Netlify Button below. This will automatically:

- Clone a copy of this repo to your own GitHub account
- Create a new project in your [Netlify account](https://app.netlify.com/?utm_medium=social&utm_source=github&utm_campaign=devex&utm_content=devex-examples), linked to your new repo
- Create an automated deployment pipeline to watch for changes on your repo
- Build and deploy your new site

[![Deploy To Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/netlify/netlify-feature-tour&utm_medium=social&utm_source=github&utm_campaign=devex&utm_content=devex-examples)

## Install and run this example locally

You can clone this example repo to explore its features and implementation and to run it locally.

```shell

# 1. Clone the repository to your local development environment
git clone git@github.com:netlify/feature-tour.git

# 2. Move into the project directory
cd feature-tour

# 3. Install code dependencies
npm install

# 4. Install the Netlify CLI to let you locally serve your site using Netlify's features
npm install -g netlify-cli

# 5. Serve your site using Netlify Dev
netlify dev

```

---

## Redaktionelle regler (logbogen)

Faste regler for nordlysco.dk står i [`nordlysco-deploy/LOGBOG.md`](nordlysco-deploy/LOGBOG.md)
og spejles i Notion-siden *Nordlys & Co. — Logbog (redaktionelle regler)*.

**Vigtigst lige nu — alt skal være oversat, når læseren skifter sprog
(DA / SV / EN / NO), og oversættelsen skal være redaktionel (kurateret), ikke
maskinelt genereret. Ingen artikel med et hul i en sprogversion må gå live.**

Et «hul» er enhver af disse, der mangler på SV, EN eller NO:

| Lag | Fil |
|---|---|
| Titel, manchet, kicker | `nordlysco-deploy/assets/js/sprog-<dato>.js` |
| Brødtekst | `tools/kurateret/<slug>/<sprog>.html` |
| Billedtekst | `tools/kurateret/<slug>/hero-<sprog>.txt` |
| Alt-tekst | `tools/kurateret/<slug>/heroalt-<sprog>.txt` |
| Note om oversættelsen | `tools/kurateret/<slug>/note-<sprog>.txt` |

```shell
# 1. byg kuraterede oversættelser til assets/js/kurateret-<dato>.js
node tools/byg-kurateret.js

# 2. kontrollér at der ikke er huller (og at knapper/opslag/rækkefølge er i orden)
node tools/check-artikel-sprog.js
```

Begge kører i deploy-workflowet som trin `2c-forbered` og `2c`, og **ethvert
hul stopper deployet, før noget uploades**. Kurateret tekst erstatter
maskinoversættelsen, fordi `oversaet-krop.js` læser `NORDLYS_KURATERET` først.

**To ekstra krav, der blev indført 30. nov. 2026 (aften), fordi en
«færdig» oversættelse viste sig kun at dække 27 % af artiklen:**

1. **Figurerne skal følge med.** Hver oversættelse skal have præcis samme
   `<img src>` i samme rækkefølge som den danske tekst, mindst lige så mange
   `<figcaption>`, og ingen `<img>` uden `alt`.
2. **Længdekontrollen.** Er en oversættelse under 60 % af den danske
   ordmængde, er der afsnit, der mangler — og så er det et hul.

Den danske brødtekst gemmes derfor også som `tools/kurateret/<slug>/da.html`.
Den er reference for figurerne og ordmængden, så alle fire sprog redigeres
samme sted. Mangler `da.html`, bruges `articles/<slug>.html`.

**Serveren har flere artikler end repoet.** Pr. 30. nov. 2026 ligger der 47
artikler på nordlysco.dk og 4 i repoet. En artikel, der kun findes på
serveren, kan hverken kurateres eller tjekkes — den tæller derfor som et hul,
indtil den er hentet ind. Rækkefølgen er nyeste først, og hver artikel kører
hele rotunden ovenfor. De fire artikler, der er inde nu, er:

| Artikel | Dato | Kurateret |
|---|---|---|
| `logbog-30-november-2026-to-doere` | 2026-11-30 | SV / EN / NO |
| `gaeldssanering-i-danmark-2026` | 2026-11-28 | SV / EN / NO |
| `bag-pigtraaden-gaza-whistleblowere-2026` | 2026-11-26 | SV / EN / NO |
| `hertil-og-ikke-laengere` | 2026-11-26 | SV / EN / NO |
