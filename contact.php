<?php
require __DIR__ . '/autoreply.php';
// Humans & Botz contact form handler. Sends each request to the studio inbox.
$to = 'hello@humansandbotz.com';
$ajax = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function done($ok, $msg, $ajax) {
  if ($ajax) {
    header('Content-Type: application/json');
    http_response_code($ok ? 200 : 400);
    echo json_encode(['ok' => $ok, 'message' => $msg]);
  } else {
    header('Location: /?' . ($ok ? 'sent=1' : 'sent=0') . '#contact');
  }
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { done(false, 'Please use the form.', $ajax); }
if (!empty($_POST['website'])) { done(true, 'Thanks! We will be in touch soon.', $ajax); } // spam trap

$clean = function ($k, $max) { return trim(mb_substr(str_replace(["\r", "\n"], ' ', strip_tags($_POST[$k] ?? '')), 0, $max)); };
$name  = $clean('name', 100);
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = $clean('phone', 40);
$need  = $clean('need', 80);
$msg   = trim(mb_substr(strip_tags($_POST['message'] ?? ''), 0, 3000));

if ($name === '' || !$email || $msg === '') { done(false, 'Input error: please add your name, a valid email and a short message, then try again.', $ajax); }

$subject = 'New call request from ' . $name;
$body = "Name: $name\nEmail: $email\nPhone: $phone\nNeeds: $need\n\nMessage:\n$msg\n\nSent from humansandbotz.com";
// Hostinger only delivers PHP mail sent From a real mailbox on this domain
$from = 'hello@humansandbotz.com';
$headers = "From: Humans & Botz website <$from>\r\nReply-To: $name <$email>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8";

// Backup copy of every request, kept outside the public web folder so no lead is lost
@file_put_contents(dirname(__DIR__) . '/form-submissions.log', date('c') . "\n$body\n----\n", FILE_APPEND | LOCK_EX);

// Simple flood guard: at most 3 requests per visitor per hour
$rateFile = dirname(__DIR__) . '/form-rate.json';
$rate = @json_decode(@file_get_contents($rateFile), true) ?: [];
$ip = $_SERVER['REMOTE_ADDR'] ?? 'x'; $now = time();
$rate = array_filter($rate, function ($t) use ($now) { return is_array($t) && count(array_filter($t, function ($x) use ($now) { return $x > $now - 3600; })); });
$hits = array_values(array_filter($rate[$ip] ?? [], function ($x) use ($now) { return $x > $now - 3600; }));
if (count($hits) >= 3) { done(false, 'Rate limit reached: our circuits need a breather. Please email hello@humansandbotz.com or call 786.447.7084.', $ajax); }
$hits[] = $now; $rate[$ip] = $hits; @file_put_contents($rateFile, json_encode($rate), LOCK_EX);

if (mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $from)) {
  // Branded confirmation to the person who wrote in (HTML with plain-text fallback)
  $first = explode(' ', $name)[0];
  $bnd = 'hb' . bin2hex(random_bytes(8));
  $arHeaders = "From: Humans & Botz <$from>\r\nReply-To: Humans & Botz <$from>\r\nMIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary=\"$bnd\"";
  $arBody = "--$bnd\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode(autoreply_text($first)))
          . "--$bnd\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode(autoreply_html($first)))
          . "--$bnd--";
  @mail($email, '=?UTF-8?B?' . base64_encode('Transmission received: we got your message') . '?=', $arBody, $arHeaders, '-f' . $from);
  done(true, 'Transmission complete. Your message has been delivered to our humans, who will reply within one business day. Beep boop, bot out.', $ajax);
}
done(false, 'Error: signal lost in the circuits. Please email hello@humansandbotz.com or call 786.447.7084.', $ajax);
