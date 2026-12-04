#!/usr/bin/env node
/* Nordlys & Co. — Generator til sitemap.xml, news-sitemap.xml og rss.xml (med billeder)
   Kør:  node tools/byg-seo-feeds.js
   Læser nordlysco-deploy/assets/js/meta-artikler.js som eneste sandhedskilde, så
   alle publicerede artikler altid kommer med i både Google Sitemap, Google News Sitemap
   og RSS-feedet (inkl. media:content-billeder til Facebook, LinkedIn og Instagram-værktøjer). */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const DEPLOY = path.join(ROOT, "nordlysco-deploy");
const META_PATH = path.join(DEPLOY, "assets/js/meta-artikler.js");

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(META_PATH, "utf8"), sandbox);
const META = sandbox.window.NORDLYS_META;
if (!Array.isArray(META) || !META.length) {
  console.error("FEJL: Kunne ikke læse NORDLYS_META fra", META_PATH);
  process.exit(1);
}

const SITE = "https://nordlysco.dk";
const TODAY = "2026-12-04";
const SIZES_PATH = path.join(DEPLOY, "assets/audio/sizes.json");
const AUDIO_SIZES = fs.existsSync(SIZES_PATH)
  ? JSON.parse(fs.readFileSync(SIZES_PATH, "utf8"))
  : {};

function escXml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function imgFullUrl(billede) {
  const b = String(billede || "").replace(/^\/+/, "");
  if (!b) return SITE + "/assets/img/nordlys-share-2026.jpg";
  if (/^https?:\/\//.test(b)) return b;
  return SITE + "/" + (b.startsWith("assets/img/") ? b : "assets/img/" + b);
}

/* Sortér strengt nyeste først efter dato + tid */
const sorted = META.slice().sort((a, b) => {
  const da = String(a.dato || "") + "T" + String(a.tid || "07:30");
  const db = String(b.dato || "") + "T" + String(b.tid || "07:30");
  return db.localeCompare(da);
});

function isoDateTime(dato, tid) {
  const d = String(dato || TODAY);
  const t = String(tid || "07:30");
  /* Vintertid i Danmark (+01:00) fra okt-mar, sommertid (+02:00) apr-sep */
  const month = parseInt(d.slice(5, 7), 10) || 11;
  const offset = month >= 4 && month <= 9 ? "+02:00" : "+01:00";
  return `${d}T${t}:00${offset}`;
}

function rfc2822(dato, tid) {
  const iso = isoDateTime(dato, tid);
  const dt = new Date(iso);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const offset = iso.slice(-6).replace(":", "");
  const [y, m, day] = String(dato).split("-").map(Number);
  const [hh, mm] = String(tid || "07:30").split(":").map(Number);
  const wd = days[dt.getUTCDay()];
  const pad = n => String(n).padStart(2, "0");
  return `${wd}, ${pad(day)} ${months[(m || 1) - 1]} ${y} ${pad(hh)}:${pad(mm)}:00 ${offset}`;
}

function isEnglishSlug(url) {
  return /\/(agentic-ai-danish-back-office|eu-ai-act-plain-language|nordic-offshore-wind|editorial-disclose-machines|five-things-european-ai-november|how-danish-one-person-companies-get-paid)\.html$/.test(url);
}

/* ---------- 1. sitemap.xml (med Google Image Sitemap) ---------- */
const staticPages = [
  { loc: `${SITE}/`, lastmod: TODAY, priority: "1.0", changefreq: "hourly" },
  { loc: `${SITE}/bio.html`, lastmod: TODAY, priority: "0.9", changefreq: "daily" },
  { loc: `${SITE}/avis.html`, lastmod: TODAY, priority: "0.8", changefreq: "daily" },
  { loc: `${SITE}/emne-samfund.html`, lastmod: TODAY, priority: "0.8", changefreq: "daily" },
  { loc: `${SITE}/emne-udland.html`, lastmod: TODAY, priority: "0.8", changefreq: "daily" },
  { loc: `${SITE}/emne-tech-ai.html`, lastmod: TODAY, priority: "0.8", changefreq: "weekly" },
  { loc: `${SITE}/emne-historie.html`, lastmod: "2026-11-23", priority: "0.8", changefreq: "weekly" },
  { loc: `${SITE}/emne-erhverv.html`, lastmod: TODAY, priority: "0.7", changefreq: "weekly" },
  { loc: `${SITE}/emne-klima-energi.html`, lastmod: TODAY, priority: "0.7", changefreq: "weekly" },
  { loc: `${SITE}/emne-kronik-debat.html`, lastmod: TODAY, priority: "0.7", changefreq: "weekly" },
  { loc: `${SITE}/forum.html`, lastmod: "2026-11-25", priority: "0.7", changefreq: "daily" },
  { loc: `${SITE}/newsletter.html`, lastmod: TODAY, priority: "0.7", changefreq: "monthly" },
  { loc: `${SITE}/stoet.html`, lastmod: "2026-11-25", priority: "0.6", changefreq: "monthly" },
  { loc: `${SITE}/advertise.html`, lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
  { loc: `${SITE}/about.html`, lastmod: TODAY, priority: "0.6", changefreq: "monthly" },
  { loc: `${SITE}/standards.html`, lastmod: "2026-11-25", priority: "0.5", changefreq: "monthly" },
  { loc: `${SITE}/contact.html`, lastmod: TODAY, priority: "0.5", changefreq: "monthly" },
  { loc: `${SITE}/funktionel-ai.html`, lastmod: "2026-11-25", priority: "0.5", changefreq: "monthly" },
  { loc: `${SITE}/research-notat-alles-laegehus.html`, lastmod: "2026-11-25", priority: "0.5", changefreq: "monthly" },
  { loc: `${SITE}/privacy.html`, lastmod: TODAY, priority: "0.4", changefreq: "monthly" },
  { loc: `${SITE}/terms.html`, lastmod: "2026-11-25", priority: "0.4", changefreq: "monthly" }
];

const seenUrls = new Set();
const sitemapLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
];

for (const p of staticPages) {
  if (seenUrls.has(p.loc)) continue;
  seenUrls.add(p.loc);
  sitemapLines.push(
    `  <url><loc>${escXml(p.loc)}</loc><lastmod>${p.lastmod}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`
  );
}

for (const a of sorted) {
  const loc = `${SITE}/${String(a.url).replace(/^\/+/, "")}`;
  if (seenUrls.has(loc)) continue;
  seenUrls.add(loc);
  const img = imgFullUrl(a.billede);
  sitemapLines.push(
    `  <url>` +
      `<loc>${escXml(loc)}</loc>` +
      `<lastmod>${escXml(a.dato || TODAY)}</lastmod>` +
      `<priority>0.8</priority>` +
      `<image:image>` +
        `<image:loc>${escXml(img)}</image:loc>` +
        `<image:title>${escXml(a.titel)}</image:title>` +
        (a.alt ? `<image:caption>${escXml(a.alt)}</image:caption>` : "") +
      `</image:image>` +
    `</url>`
  );
}
sitemapLines.push("</urlset>", "");
fs.writeFileSync(path.join(DEPLOY, "sitemap.xml"), sitemapLines.join("\n"), "utf8");

/* ---------- 2. news-sitemap.xml (Google News & Discover) ---------- */
const newsLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
];

for (const a of sorted) {
  const loc = `${SITE}/${String(a.url).replace(/^\/+/, "")}`;
  const lang = isEnglishSlug(a.url) ? "en" : "da";
  const pubIso = isoDateTime(a.dato, a.tid);
  const img = imgFullUrl(a.billede);
  newsLines.push(
    `  <url>` +
      `<loc>${escXml(loc)}</loc>` +
      `<news:news>` +
        `<news:publication>` +
          `<news:name>Nordlys &amp; Co.</news:name>` +
          `<news:language>${lang}</news:language>` +
        `</news:publication>` +
        `<news:publication_date>${escXml(pubIso)}</news:publication_date>` +
        `<news:title>${escXml(a.titel)}</news:title>` +
      `</news:news>` +
      `<image:image><image:loc>${escXml(img)}</image:loc></image:image>` +
    `</url>`
  );
}
newsLines.push("</urlset>", "");
fs.writeFileSync(path.join(DEPLOY, "news-sitemap.xml"), newsLines.join("\n"), "utf8");

/* ---------- 3. rss.xml (med media:content til SoMe-automatisering & Google News) ---------- */
const buildDate = rfc2822(sorted[0].dato, sorted[0].tid);
const rssLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
  "<channel>",
  "<title>Nordlys &amp; Co. — The Nordlys Dispatch</title>",
  `<link>${SITE}/</link>`,
  `<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>`,
  "<description>Uafhængige nordiske nyheder om samfund, retsstat, politik, AI, erhverv og klima — rapporteret fra København.</description>",
  "<language>da</language>",
  `<lastBuildDate>${buildDate}</lastBuildDate>`,
  "<image>",
  `  <url>${SITE}/assets/img/nordlys-logo-2026.png</url>`,
  "  <title>Nordlys &amp; Co.</title>",
  `  <link>${SITE}/</link>`,
  "</image>"
];

for (const a of sorted) {
  const loc = `${SITE}/${String(a.url).replace(/^\/+/, "")}`;
  const img = imgFullUrl(a.billede);
  const author = a.forfatter || "Jonas Håkansson";
  const desc = `${a.manchet || ""} Af ${author}.`.trim();
  const pub = rfc2822(a.dato, a.tid);
  const slugMatch = String(a.url || "").match(/\/([^\/?#]+)\.html$/);
  const mp3File = slugMatch ? `${slugMatch[1]}.mp3` : "";
  const mp3Len = mp3File && AUDIO_SIZES[mp3File] ? Number(AUDIO_SIZES[mp3File]) : 0;
  const encTag = mp3Len > 0
    ? `<enclosure url="${SITE}/assets/audio/${escXml(mp3File)}" length="${mp3Len}" type="audio/mpeg"/>`
    : "";
  rssLines.push(
    "  <item>" +
      `<title>${escXml(a.titel)}</title>` +
      `<link>${escXml(loc)}</link>` +
      `<guid isPermaLink="true">${escXml(loc)}</guid>` +
      `<description>${escXml(desc)}</description>` +
      `<dc:creator>${escXml(author)}</dc:creator>` +
      (a.kategori ? `<category>${escXml(a.kategori)}</category>` : "") +
      `<pubDate>${pub}</pubDate>` +
      `<media:content url="${escXml(img)}" medium="image">` +
        (a.alt ? `<media:description type="plain">${escXml(a.alt)}</media:description>` : "") +
      `</media:content>` +
      encTag +
    "</item>"
  );
}
rssLines.push("</channel>", "</rss>", "");
fs.writeFileSync(path.join(DEPLOY, "rss.xml"), rssLines.join("\n"), "utf8");

console.log(`OK: sitemap.xml (${seenUrls.size} URL'er), news-sitemap.xml (${sorted.length} artikler), rss.xml (${sorted.length} items med billeder).`);
