<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Methode nicht erlaubt.']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Ungültige Anfrage.']);
  exit;
}

// Honeypot check
if (!empty($data['website'])) {
  echo json_encode(['ok' => true]);
  exit;
}

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$subject = trim((string)($data['subject'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

$captchaA = (int)($data['captchaA'] ?? 0);
$captchaB = (int)($data['captchaB'] ?? 0);
$captchaOp = (string)($data['captchaOp'] ?? '+');
$captchaAnswer = trim((string)($data['captchaAnswer'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Bitte fülle Name, E-Mail und Nachricht aus.']);
  exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Bitte gib eine gültige E-Mail-Adresse an.']);
  exit;
}

// Verify Captcha arithmetic
$expected = $captchaOp === '-' ? ($captchaA - $captchaB) : ($captchaA + $captchaB);
if ($captchaA < 1 || $captchaB < 1 || !is_numeric($captchaAnswer) || (int)$captchaAnswer !== $expected) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Sicherheitsprüfung fehlgeschlagen. Bitte erneut versuchen.']);
  exit;
}

// Guard against header injection
$cleanName = preg_replace('/[\r\n]+/', ' ', $name);
$cleanEmail = preg_replace('/[\r\n]+/', '', $email);
$cleanSubject = preg_replace('/[\r\n]+/', ' ', $subject !== '' ? $subject : 'Neue Nachricht über ryzone.de');

$to = 'hi@ryzone.de';
$mailSubject = '[RYZONE Kontakt] ' . mb_substr($cleanSubject, 0, 120);
$mailBody = "Neue Nachricht über das Kontaktformular auf ryzone.de\n\n"
  . "Name: {$cleanName}\n"
  . "E-Mail: {$cleanEmail}\n"
  . "Betreff: {$cleanSubject}\n\n"
  . "Nachricht:\n{$message}\n";

$headers = [
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'From: RYZONE Hub <hi@ryzone.de>',
  'Reply-To: ' . $cleanName . ' <' . $cleanEmail . '>',
  'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $mailSubject, $mailBody, implode("\r\n", $headers));

if (!$sent) {
  http_response_code(500);
  echo json_encode([
    'ok' => false,
    'error' => 'E-Mail konnte auf dem Server nicht versendet werden. Bitte direkt an hi@ryzone.de schreiben.',
  ]);
  exit;
}

echo json_encode(['ok' => true]);
