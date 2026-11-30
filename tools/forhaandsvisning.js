#!/usr/bin/env node
/* Lokal forhåndsvisningsserver til Nordlys & Co. (0.0.0.0:8899).
   Serverer først alle opdaterede filer fra ./nordlysco-deploy/, derefter /tools/some-studie.html,
   derefter uændrede live-snapshots fra git (origin/site-snapshot*), og rene pladsholdere for ældre
   server-billeder, der kun ligger på Simply.com-serveren. */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const DEPLOY = path.join(ROOT, "nordlysco-deploy");
const PORT = Number(process.env.PORT || 8899);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2"
};

const REFS = [
  ["origin/site-snapshot-3", ""],
  ["origin/site-snapshot-2", ""],
  ["origin/site-snapshot", ""],
  ["origin/arena/ea7d3749-jhbooking", "nordlysco-deploy/"]
];

/* Sørg for at snapshot-refs findes lokalt efter koldstart af sandbox */
try {
  execFileSync("git", ["rev-parse", "--verify", "origin/site-snapshot-2"], { cwd: ROOT, stdio: "ignore" });
} catch (_) {
  try {
    execFileSync("git", [
      "fetch", "--no-tags", "origin",
      "site-snapshot:refs/remotes/origin/site-snapshot",
      "site-snapshot-2:refs/remotes/origin/site-snapshot-2",
      "site-snapshot-3:refs/remotes/origin/site-snapshot-3",
      "arena/ea7d3749-jhbooking:refs/remotes/origin/arena/ea7d3749-jhbooking"
    ], { cwd: ROOT, stdio: "ignore", timeout: 20000 });
  } catch (_) {}
}

/* Indeksér alle snapshot-filer ved opstart, så første sidevisning er øjeblikkelig (<5 ms) */
const gitTreeIndex = new Map();
for (const [ref, prefix] of REFS) {
  try {
    const out = execFileSync("git", ["ls-tree", "-r", "--name-only", ref], {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    });
    for (const line of out.split("\n")) {
      if (!line) continue;
      if (prefix && !line.startsWith(prefix)) continue;
      const rel = prefix ? line.slice(prefix.length) : line;
      if (!gitTreeIndex.has(rel)) {
        gitTreeIndex.set(rel, `${ref}:${line}`);
      }
    }
  } catch (_) {}
}

const gitCache = new Map();
function fromGitSnapshot(relPath) {
  if (gitCache.has(relPath)) return gitCache.get(relPath);
  const spec = gitTreeIndex.get(relPath);
  if (!spec) {
    gitCache.set(relPath, null);
    return null;
  }
  try {
    const buf = execFileSync("git", ["show", spec], {
      cwd: ROOT,
      maxBuffer: 15 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"]
    });
    gitCache.set(relPath, buf);
    return buf;
  } catch (_) {
    gitCache.set(relPath, null);
    return null;
  }
}

const PLACEHOLDER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
  <rect width="1200" height="675" fill="#173b63"/>
  <rect width="1200" height="10" fill="#c8102e"/>
  <text x="600" y="330" text-anchor="middle" fill="#fbfaf6" font-family="Georgia, serif" font-size="52" font-weight="bold">Nordlys &amp; Co.</text>
  <text x="600" y="382" text-anchor="middle" fill="#cfd8e3" font-family="sans-serif" font-size="22">ARKIVFOTO PÅ PRODUKTIONSSERVEREN (NORDLYSCO.DK)</text>
</svg>`;

function sendPayload(req, res, statusCode, contentType, bodyBuf) {
  const buf = Buffer.isBuffer(bodyBuf) ? bodyBuf : Buffer.from(String(bodyBuf), "utf8");
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "Content-Length": buf.length,
    "Cache-Control": "no-store"
  });
  if (req.method === "HEAD") return res.end();
  res.end(buf);
}

function adaptPreviewHtml(rawBuf) {
  /* I preview-miljøet (*.e2b.app / localhost) afviser Cookiebot fremmede domæner,
     så vi lader sidens eget Google Consent Mode v2-banner (samtykke.js) styre previewet rent.
     Produktionsfilerne i nordlysco-deploy/ forbliver 100 % uændrede på disk. */
  const html = rawBuf.toString("utf8").replace(
    /<script\b[^>]*\bid="Cookiebot"[^>]*><\/script>\s*/gi,
    ""
  );
  return Buffer.from(html, "utf8");
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || "/", "http://localhost");
  let reqPath = "";
  try {
    reqPath = decodeURIComponent(urlObj.pathname);
  } catch (_) {
    res.writeHead(400);
    return res.end("Bad URI");
  }
  if (reqPath === "/" || reqPath === "") reqPath = "/index.html";
  if (reqPath === "/some-studie" || reqPath === "/some-studie/") reqPath = "/tools/some-studie.html";

  const cleanRel = path.posix.normalize(reqPath).replace(/^\/+/, "");
  if (cleanRel.includes("..")) {
    res.writeHead(400);
    return res.end("Bad request");
  }

  const ext = path.extname(cleanRel).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";

  /* 1) tools/some-studie.html */
  if (cleanRel === "tools/some-studie.html") {
    const toolPath = path.join(ROOT, "tools/some-studie.html");
    if (fs.existsSync(toolPath)) {
      return sendPayload(req, res, 200, contentType, fs.readFileSync(toolPath));
    }
  }

  /* 1b) api/forside-maskine.php — emulér PHP-scanneren lokalt ved at læse nordlysco-deploy/articles/*.html */
  if (cleanRel === "api/forside-maskine.php") {
    const artDir = path.join(DEPLOY, "articles");
    const items = [];
    if (fs.existsSync(artDir)) {
      for (const fn of fs.readdirSync(artDir)) {
        if (!fn.endsWith(".html") || fn.startsWith("_")) continue;
        const fp = path.join(artDir, fn);
        const raw = fs.readFileSync(fp, "utf8");
        const h1 = (raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "";
        const titel = h1.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
        if (!titel) continue;
        const dek = ((raw.match(/class=["'][^"']*article-dek[^"']*["'][^>]*>([\s\S]*?)<\/p>/i) || [])[1] || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
        const heroImg = ((raw.match(/class=["'][^"']*article-hero[^"']*["'][\s\S]{0,600}?<img[^>]*src=["']([^"']+)["']/i) || [])[1] || "").replace(/^\.\.\//, "").split("?")[0];
        const kicker = ((raw.match(/class=["'][^"']*kicker[^"']*["'][^>]*>([\s\S]*?)<\/span>/i) || [])[1] || "Nyhed").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
        const pub = raw.match(/article:published_time["'][^>]*content=["'](\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/i);
        const minM = raw.match(/(\d{1,2})\s*min\s*l(?:æ|ae)sning/i);
        const erSol = /name=["']nordlys:solstraale["'][^>]*content=["'](?:1|true|ja)["']/i.test(raw) || /solstr[åa]lehistorie/i.test(kicker);
        items.push({
          url: "articles/" + fn,
          titel,
          kategori: kicker,
          dato: pub ? pub[1] : "2026-11-30",
          tid: pub && pub[2] ? pub[2] : "12:00",
          min: minM ? Number(minM[1]) : 8,
          solstraale: erSol,
          forfatter: "Jonas Håkansson",
          billede: heroImg,
          alt: titel,
          manchet: dek
        });
      }
      items.sort((a, b) => (b.dato + "T" + b.tid).localeCompare(a.dato + "T" + a.tid));
      const solIdx = items.findIndex(a => a.solstraale);
      if (solIdx !== -1) {
        const cph = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Copenhagen", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
        const [yy, mm, dd] = cph.split("-").map(Number);
        const maal = (((Math.round((Date.UTC(yy, mm - 1, dd) - Date.UTC(2026, 10, 30)) / 86400000) % 2) + 2) % 2 === 0) ? 1 : 3;
        if (items.length > maal && solIdx !== maal) {
          const [sol] = items.splice(solIdx, 1);
          items.splice(maal, 0, sol);
        }
      }
    }
    return sendPayload(req, res, 200, "application/json; charset=utf-8", JSON.stringify({ ok: true, count: items.length, articles: items }));
  }

  /* 1c) api/tip-os.php — lokal håndtering af den røde "TIP OS"-postkasse i forhåndsvisningen */
  if (cleanRel === "api/tip-os.php") {
    if (req.method !== "POST") {
      return sendPayload(req, res, 405, "application/json; charset=utf-8", JSON.stringify({
        ok: false,
        besked: "Brug formularen på postkassen til at indsende dit tip."
      }));
    }
    let body = "";
    req.on("data", chunk => {
      if (body.length < 32768) body += chunk.toString("utf8");
    });
    req.on("end", () => {
      let ind = {};
      try { ind = JSON.parse(body || "{}"); } catch (_) { ind = {}; }
      const sprog = ["da", "sv", "en", "no"].includes(String(ind.sprog || "da").slice(0, 2).toLowerCase())
        ? String(ind.sprog || "da").slice(0, 2).toLowerCase()
        : "da";
      const OK_MSG = {
        da: "Tak! Dit tip ligger nu trygt i redaktionens postkasse.",
        sv: "Tack! Ditt tips ligger nu tryggt i redaktionens brevlåda.",
        en: "Thank you! Your story tip is now safely in the newsroom postbox.",
        no: "Takk! Tipset ditt ligger nå trygt i redaksjonens postkasse."
      };
      const SHORT_MSG = {
        da: "Skriv lidt mere om dit tip (mindst 12 tegn), så redaktionen har noget konkret at gå efter.",
        sv: "Beskriv gärna ditt tips lite utförligare (minst 12 tecken) så att redaktionen kan följa upp det.",
        en: "Please add a few more details (at least 12 characters) so our newsroom can look into your tip.",
        no: "Skriv gjerne litt mer om tipset ditt (minst 12 tegn), så redaksjonen har noe konkret å undersøke."
      };
      if (String(ind.website_hp || "").trim()) {
        return sendPayload(req, res, 200, "application/json; charset=utf-8", JSON.stringify({ ok: true, besked: OK_MSG[sprog] }));
      }
      const tip = String(ind.tip || "").trim();
      if (tip.length < 12) {
        return sendPayload(req, res, 422, "application/json; charset=utf-8", JSON.stringify({ ok: false, besked: SHORT_MSG[sprog] }));
      }
      const id = "TIP-" + new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14) + "-PREVIEW";
      return sendPayload(req, res, 200, "application/json; charset=utf-8", JSON.stringify({
        ok: true,
        id,
        besked: OK_MSG[sprog]
      }));
    });
    return;
  }

  /* 2) Filer i nordlysco-deploy/ */
  const deployFile = path.join(DEPLOY, cleanRel);
  if (deployFile.startsWith(DEPLOY) && fs.existsSync(deployFile) && fs.statSync(deployFile).isFile()) {
    const raw = fs.readFileSync(deployFile);
    return sendPayload(req, res, 200, contentType, ext === ".html" ? adaptPreviewHtml(raw) : raw);
  }

  /* 3) Uændrede live-assets fra git-snapshots */
  const snapBuf = fromGitSnapshot(cleanRel);
  if (snapBuf) {
    return sendPayload(req, res, 200, contentType, ext === ".html" ? adaptPreviewHtml(snapBuf) : snapBuf);
  }

  /* 3b) Dynamisk emne-*.html i forhåndsvisningen ud fra emne-samfund.html */
  const emneMatch = cleanRel.match(/^emne-([a-z0-9-]+)\.html$/);
  if (emneMatch) {
    const baseEmne = fromGitSnapshot("emne-samfund.html");
    if (baseEmne) {
      const html = adaptPreviewHtml(baseEmne).toString("utf8").replace(/samfund/g, emneMatch[1]);
      return sendPayload(req, res, 200, "text/html; charset=utf-8", html);
    }
  }

  /* 4) Pladsholder for produktionsbilleder / sekundære CSS- og JS-filer, der kun ligger på Simply.com */
  if ([".jpg", ".jpeg", ".png", ".webp", ".svg", ".ico"].includes(ext)) {
    return sendPayload(req, res, 200, "image/svg+xml", PLACEHOLDER_SVG);
  }
  if (ext === ".css" && cleanRel.startsWith("assets/")) {
    return sendPayload(req, res, 200, "text/css; charset=utf-8", "/* Produktion-stylesheet på nordlysco.dk */\n");
  }
  if (ext === ".woff2" && cleanRel.startsWith("assets/")) {
    return sendPayload(req, res, 200, "font/woff2", Buffer.alloc(0));
  }
  if (ext === ".js" && cleanRel.startsWith("assets/js/")) {
    return sendPayload(req, res, 200, "application/javascript; charset=utf-8", "/* Produktion-script på nordlysco.dk */\n");
  }

  sendPayload(req, res, 404, "text/plain; charset=utf-8", "404 Ikke fundet: " + cleanRel);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Nordlys & Co. forhåndsvisning kører på http://0.0.0.0:${PORT} (${gitTreeIndex.size} snapshot-filer indekseret)`);
});
