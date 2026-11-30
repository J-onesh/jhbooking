<?php
/* Nordlys & Co. — Automatisk forside-minimaskine (api/forside-maskine.php)
   Scanner automatisk /articles/*.html, udtrækker titel, manchet, billede,
   kategori, dato og læsetid direkte fra hver simpel artikel-HTML, så nye
   artikler straks dukker op i forsidens to karruseller (på tværs + nedadgående)
   uden manuel redigering af index.html. */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$articlesDir = dirname(__DIR__) . '/articles';
$items = [];

if (is_dir($articlesDir)) {
    $files = glob($articlesDir . '/*.html') ?: [];
    foreach ($files as $file) {
        $slug = basename($file);
        if ($slug === '' || $slug[0] === '_') continue;
        $raw = @file_get_contents($file);
        if ($raw === false || $raw === '') continue;

        $head = substr($raw, 0, 14000);

        $titel = '';
        if (preg_match('/<h1[^>]*>(.*?)<\/h1>/is', $raw, $m)) {
            $titel = trim(html_entity_decode(strip_tags($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        } elseif (preg_match('/property=["\']og:title["\'][^>]*content=["\']([^"\']+)["\']/i', $head, $m)) {
            $titel = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
            $titel = preg_replace('/\s*[—–|-]\s*Nordlys.*$/iu', '', $titel);
        }
        if ($titel === '') continue;

        $manchet = '';
        if (preg_match('/class=["\'][^"\']*article-dek[^"\']*["\'][^>]*>(.*?)<\/p>/is', $raw, $m)) {
            $manchet = trim(html_entity_decode(strip_tags($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        } elseif (preg_match('/name=["\']description["\'][^>]*content=["\']([^"\']+)["\']/i', $head, $m)) {
            $manchet = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        }

        $billede = '';
        if (preg_match('/class=["\'][^"\']*article-hero[^"\']*["\'][\s\S]{0,600}?<img[^>]*src=["\']([^"\']+)["\']/i', $raw, $m)) {
            $billede = preg_replace('/^\.\.\//', '', explode('?', trim($m[1]))[0]);
        } elseif (preg_match('/property=["\']og:image["\'][^>]*content=["\']([^"\']+)["\']/i', $head, $m)) {
            $billede = preg_replace('#^https?://[^/]+/#i', '', explode('?', trim($m[1]))[0]);
        }

        $alt = $titel;
        if (preg_match('/class=["\'][^"\']*article-hero[^"\']*["\'][\s\S]{0,600}?<img[^>]*alt=["\']([^"\']+)["\']/i', $raw, $m)) {
            $alt = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        }

        $kategori = 'Nyhed';
        if (preg_match('/class=["\'][^"\']*kicker[^"\']*["\'][^>]*>(.*?)<\/span>/is', $raw, $m)) {
            $kategori = trim(html_entity_decode(strip_tags($m[1]), ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        } elseif (preg_match('/property=["\']article:section["\'][^>]*content=["\']([^"\']+)["\']/i', $head, $m)) {
            $kategori = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5, 'UTF-8'));
        }

        $dato = '';
        $tid = '12:00';
        if (preg_match('/property=["\']article:published_time["\'][^>]*content=["\'](\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/i', $head, $m)) {
            $dato = $m[1];
            if (!empty($m[2])) $tid = $m[2];
        } elseif (preg_match('/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/i', $head, $m)) {
            $dato = $m[1];
            if (!empty($m[2])) $tid = $m[2];
        } else {
            $mtime = @filemtime($file) ?: time();
            $dato = gmdate('Y-m-d', $mtime);
            $tid = gmdate('H:i', $mtime);
        }

        $min = 6;
        if (preg_match('/(\d{1,2})\s*min\s*l(?:æ|ae)sning/iu', $raw, $m)) {
            $min = (int)$m[1];
        }

        $solstraale = (bool)preg_match('/name=["\']nordlys:solstraale["\'][^>]*content=["\'](?:1|true|ja)["\']/i', $head);

        $items[] = [
            'url' => 'articles/' . $slug,
            'titel' => $titel,
            'kategori' => $kategori,
            'dato' => $dato,
            'tid' => $tid,
            'min' => $min,
            'forfatter' => 'Jonas Håkansson',
            'billede' => $billede,
            'alt' => $alt,
            'manchet' => $manchet,
            'solstraale' => $solstraale
        ];
    }
}

usort($items, static function (array $a, array $b): int {
    return strcmp($b['dato'] . 'T' . $b['tid'], $a['dato'] . 'T' . $a['tid']);
});

echo json_encode(['ok' => true, 'count' => count($items), 'articles' => $items], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
