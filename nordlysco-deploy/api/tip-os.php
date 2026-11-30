<?php
declare(strict_types=1);

/* Nordlys & Co. — Redaktionens "TIP OS"-postkasse (30.11.2026)
   Modtager artikel- og nyhedstips fra den røde danske postkasse nederst på
   siden, gemmer dem sikkert i api/_tips_lager/ (beskyttet bag HTTP 403 via
   .htaccess) og sender besked til redaktionen på news@nordlysco.dk.
   Ingen rå IP-adresser gemmes (kun dags-saltet SHA-256 til flood-værn). */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

$TEKSTER = [
    'da' => [
        'kun_post' => 'Brug formularen på postkassen til at indsende dit tip.',
        'for_kort' => 'Skriv lidt mere om dit tip (mindst 12 tegn), så redaktionen har noget konkret at gå efter.',
        'for_mange' => 'Du har lige lagt flere tips i postkassen. Vent et øjeblik og prøv igen.',
        'fejl' => 'Postkassen kunne ikke modtage tippet lige nu. Prøv igen om lidt eller skriv til news@nordlysco.dk.',
        'ok' => 'Tak! Dit tip ligger nu trygt i redaktionens postkasse.',
    ],
    'sv' => [
        'kun_post' => 'Använd formuläret på brevlådan för att skicka ditt tips.',
        'for_kort' => 'Beskriv gärna ditt tips lite utförligare (minst 12 tecken) så att redaktionen kan följa upp det.',
        'for_mange' => 'Du har precis skickat flera tips. Vänta en liten stund och försök igen.',
        'fejl' => 'Brevlådan kunde inte ta emot tipset just nu. Försök igen om en stund eller mejla news@nordlysco.dk.',
        'ok' => 'Tack! Ditt tips ligger nu tryggt i redaktionens brevlåda.',
    ],
    'en' => [
        'kun_post' => 'Please use the postbox form to submit your story tip.',
        'for_kort' => 'Please add a few more details (at least 12 characters) so our newsroom can look into your tip.',
        'for_mange' => 'You have submitted several tips recently. Please wait a moment and try again.',
        'fejl' => 'We could not store your tip right now. Please try again shortly or email news@nordlysco.dk.',
        'ok' => 'Thank you! Your story tip is now safely in the newsroom postbox.',
    ],
    'no' => [
        'kun_post' => 'Bruk skjemaet på postkassen for å sende inn tipset ditt.',
        'for_kort' => 'Skriv gjerne litt mer om tipset ditt (minst 12 tegn), så redaksjonen har noe konkret å undersøke.',
        'for_mange' => 'Du har nettopp lagt flere tips i postkassen. Vent et øyeblikk og prøv igjen.',
        'fejl' => 'Postkassen kunne ikke ta imot tipset akkurat nå. Prøv igjen om litt eller skriv til news@nordlysco.dk.',
        'ok' => 'Takk! Tipset ditt ligger nå trygt i redaksjonens postkasse.',
    ],
];

function svar(int $kode, array $data): void {
    http_response_code($kode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    svar(405, ['ok' => false, 'besked' => $TEKSTER['da']['kun_post']]);
}

$raaBody = (string) file_get_contents('php://input');
$ind = [];
if ($raaBody !== '') {
    $dekodet = json_decode($raaBody, true);
    if (is_array($dekodet)) {
        $ind = $dekodet;
    }
}
if (!$ind && !empty($_POST)) {
    $ind = $_POST;
}

$sprog = strtolower(substr(trim((string) ($ind['sprog'] ?? 'da')), 0, 2));
if (!isset($TEKSTER[$sprog])) {
    $sprog = 'da';
}
$t = $TEKSTER[$sprog];

/* Honeypot — svar stille OK så spambotter ikke forsøger igen */
$hp = trim((string) ($ind['website_hp'] ?? ''));
if ($hp !== '') {
    svar(200, ['ok' => true, 'besked' => $t['ok']]);
}

$rens = static function (string $s, int $max): string {
    $s = str_replace(["\r\n", "\r", "\0"], ["\n", "\n", ''], $s);
    $s = trim($s);
    if (function_exists('mb_substr')) {
        return mb_substr($s, 0, $max, 'UTF-8');
    }
    return substr($s, 0, $max * 2);
};

$emne = $rens((string) ($ind['emne'] ?? ''), 180);
$tip = $rens((string) ($ind['tip'] ?? ''), 4000);
$kontakt = $rens((string) ($ind['kontakt'] ?? ''), 220);
$side = $rens((string) ($ind['side'] ?? ''), 240);

$tipLaengde = function_exists('mb_strlen') ? mb_strlen($tip, 'UTF-8') : strlen($tip);
if ($tipLaengde < 12) {
    svar(422, ['ok' => false, 'besked' => $t['for_kort']]);
}

$lagerMappe = __DIR__ . '/_tips_lager';
if (!is_dir($lagerMappe)) {
    @mkdir($lagerMappe, 0750, true);
}
$htFil = $lagerMappe . '/.htaccess';
if (!is_file($htFil)) {
    @file_put_contents($htFil, "Options -Indexes\n<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n");
}

/* GDPR-venligt flood-værn: dags-saltet hash af klient-IP, maks. 6 tips pr. 15 min */
$klientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$klientHash = substr(hash('sha256', gmdate('Y-m-d') . '|nordlys-tipos|' . $klientIp), 0, 20);
$nu = time();
$rateFil = $lagerMappe . '/rate-limit.json';
$rateData = [];
if (is_file($rateFil)) {
    $rJson = json_decode((string) @file_get_contents($rateFil), true);
    if (is_array($rJson)) {
        $rateData = $rJson;
    }
}
$vindue = 900;
$aktuelle = [];
foreach (($rateData[$klientHash] ?? []) as $ts) {
    if (is_int($ts) && ($nu - $ts) < $vindue) {
        $aktuelle[] = $ts;
    }
}
if (count($aktuelle) >= 6) {
    svar(429, ['ok' => false, 'besked' => $t['for_mange']]);
}
$aktuelle[] = $nu;
$rateData[$klientHash] = $aktuelle;
/* Ryd udgåede nøgler så filen forbliver minimal */
foreach ($rateData as $k => $liste) {
    if (!is_array($liste)) {
        unset($rateData[$k]);
        continue;
    }
    $rateData[$k] = array_values(array_filter($liste, static function ($x) use ($nu, $vindue): bool {
        return is_int($x) && ($nu - $x) < $vindue;
    }));
    if (!$rateData[$k]) {
        unset($rateData[$k]);
    }
}
@file_put_contents($rateFil, json_encode($rateData), LOCK_EX);

$tipId = 'TIP-' . gmdate('Ymd-His') . '-' . strtoupper(bin2hex(random_bytes(2)));
$post = [
    'id' => $tipId,
    'tidspunkt_utc' => gmdate('c'),
    'emne' => $emne !== '' ? $emne : '(Uden rubrik)',
    'tip' => $tip,
    'kontakt' => $kontakt !== '' ? $kontakt : '(Anonymt tip)',
    'side' => $side,
    'sprog' => $sprog,
];

$logFil = $lagerMappe . '/indkomne-tips.jsonl';
$linje = json_encode($post, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
$skrevet = @file_put_contents($logFil, $linje, FILE_APPEND | LOCK_EX);
if ($skrevet === false) {
    svar(500, ['ok' => false, 'besked' => $t['fejl']]);
}

/* Send notifikation til redaktionen (header-injektionssikret) */
$sikkerEmne = preg_replace('/[\r\n]+/', ' ', $post['emne']) ?? 'Nyt tip';
$mailSubject = '=?UTF-8?B?' . base64_encode('[TIP OS · ' . $tipId . '] ' . $sikkerEmne) . '?=';
$mailBody = "Nyt artikeltip fra den røde TIP OS-postkasse på nordlysco.dk\n"
    . "==========================================================\n"
    . "ID:        " . $tipId . "\n"
    . "Tidspunkt: " . $post['tidspunkt_utc'] . "\n"
    . "Side:      " . ($side !== '' ? $side : 'nordlysco.dk') . "\n"
    . "Sprog:     " . strtoupper($sprog) . "\n"
    . "Kontakt:   " . $post['kontakt'] . "\n"
    . "Emne:      " . $post['emne'] . "\n"
    . "----------------------------------------------------------\n\n"
    . $tip . "\n";
$headers = "MIME-Version: 1.0\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n"
    . "From: Nordlys & Co. Postkasse <noreply@nordlysco.dk>\r\n"
    . "Reply-To: news@nordlysco.dk\r\n";
@mail('news@nordlysco.dk', $mailSubject, $mailBody, $headers);

svar(200, [
    'ok' => true,
    'id' => $tipId,
    'besked' => $t['ok'],
]);
