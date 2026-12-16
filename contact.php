<?php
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

if (mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . $from)) {
  done(true, 'Transmission complete. Your message has been delivered to our humans, who will reply within one business day. Beep boop, bot out.', $ajax);
}
done(false, 'Error: signal lost in the circuits. Please email hello@humansandbotz.com or call 786.447.7084.', $ajax);
