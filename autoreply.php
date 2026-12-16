<?php
// Branded auto-reply sent to people who submit the Book a call form.
// autoreply_html($first) returns the HTML email; autoreply_text($first) the plain-text version.

function autoreply_pains() {
  return [
    ['Video takes forever', 'Explainers, product films and social cuts stuck in long production cycles.'],
    ['Content can\'t keep up', 'More channels than hands: social, email, web and events all need fresh assets.'],
    ['Assets are all over the place', 'Logos, templates and brand files scattered, so nothing looks consistent.'],
    ['Invisible in AI search', 'Buyers ask ChatGPT and Perplexity, and your brand isn\'t in the answer.'],
    ['Events sneak up on you', 'Booth, signage, swag and follow-up all landing in the same frantic week.'],
  ];
}

function autoreply_html($first) {
  $n = htmlspecialchars($first, ENT_QUOTES, 'UTF-8');
  $font = "'Space Grotesk',Arial,Helvetica,sans-serif";
  $body = "'IBM Plex Sans',Arial,Helvetica,sans-serif";
  $rows = '';
  foreach (autoreply_pains() as $p) {
    $rows .= '<tr><td style="padding:0 0 12px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1c1552;border:1px solid #3a2f8c;border-radius:18px;"><tr>'
      . '<td width="44" valign="top" style="padding:16px 0 16px 18px;"><div style="width:26px;height:26px;border-radius:50%;background:#123b4a;color:#7ff0ff;font:700 14px/26px ' . $font . ';text-align:center;">?</div></td>'
      . '<td style="padding:14px 18px 14px 12px;"><div style="font:700 16px/1.3 ' . $font . ';color:#ffffff;">' . $p[0] . '</div>'
      . '<div style="font:400 14px/1.5 ' . $body . ';color:#bdb6f0;margin-top:3px;">' . $p[1] . '</div></td></tr></table></td></tr>';
  }
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  . '<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">'
  . '<title>Transmission received</title>'
  . '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet"></head>'
  . '<body style="margin:0;padding:0;background:#09071c;">'
  . '<div style="display:none;max-height:0;overflow:hidden;">Transmission received. A human will reply within one business day.</div>'
  . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#09071c;"><tr><td align="center" style="padding:28px 14px;">'
  . '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">'
  // header
  . '<tr><td style="padding:0 6px 18px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
  . '<td style="width:34px;height:34px;border-radius:10px;background:#6d5bf0;color:#fff;font:700 13px/34px ' . $font . ';text-align:center;">H&amp;</td>'
  . '<td style="padding-left:10px;font:700 17px ' . $font . ';color:#ffffff;">Humans &amp; Botz</td></tr></table></td></tr>'
  // hero card
  . '<tr><td style="background:#2a1f86;background-image:linear-gradient(160deg,#6d5bf0 0%,#2a1f86 55%,#120c3a 100%);border-radius:32px;padding:34px 32px;">'
  . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
  . '<td valign="top"><div style="display:inline-block;font:600 12px ' . $body . ';color:#7ff0ff;background:#1a1450;border:1px solid #3d6f86;border-radius:99px;padding:6px 12px;">&#9679; Transmission received</div>'
  . '<h1 style="margin:16px 0 10px;font:700 32px/1.1 ' . $font . ';color:#ffffff;">Beep boop, ' . $n . '.<br>Your message is in.</h1>'
  . '<p style="margin:0;font:400 16px/1.6 ' . $body . ';color:#e4e0ff;">Our bot has logged your request and handed it to the humans. A real person will reply within one business day.</p></td>'
  . '<td width="120" valign="bottom" align="right" style="padding-left:10px;"><img src="https://humansandbotz.com/images/bot-email.png" width="110" alt="The Humans &amp; Botz robot waving" style="display:block;border:0;width:110px;height:auto;"></td>'
  . '</tr></table></td></tr>'
  // soft sell
  . '<tr><td style="padding:30px 6px 6px;"><h2 style="margin:0 0 6px;font:700 22px/1.2 ' . $font . ';color:#7ff0ff;">While you wait: what\'s slowing you down?</h2>'
  . '<p style="margin:0 0 18px;font:400 15px/1.6 ' . $body . ';color:#bdb6f0;">Most teams we talk to are fighting at least one of these. If any sound familiar, hit reply and tell us which. It helps us show up to the call ready with ideas.</p></td></tr>'
  . '<tr><td style="padding:0 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rows . '</table></td></tr>'
  // services strip
  . '<tr><td style="padding:14px 6px 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#110c2e;border-radius:22px;border:1px solid #2a2366;"><tr><td style="padding:20px 22px;">'
  . '<div style="font:700 15px ' . $font . ';color:#ffffff;margin-bottom:6px;">Humans lead. Bots accelerate.</div>'
  . '<div style="font:400 14px/1.6 ' . $body . ';color:#bdb6f0;">AI avatar video &middot; Motion graphics &middot; Web design &middot; Social content &middot; Email &middot; Print &middot; Trade show assets &middot; SEO and AI search (AEO)</div>'
  . '</td></tr></table></td></tr>'
  // CTA
  . '<tr><td align="center" style="padding:26px 6px 8px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
  . '<td style="border-radius:99px;background:#6d5bf0;"><a href="https://humansandbotz.com/#work" style="display:inline-block;padding:14px 28px;font:700 15px ' . $font . ';color:#ffffff;text-decoration:none;border-radius:99px;">See what we build</a></td>'
  . '</tr></table></td></tr>'
  . '<tr><td align="center" style="padding:6px 6px 0;font:400 14px/1.6 ' . $body . ';color:#bdb6f0;">Can\'t wait? Call us at <a href="tel:+17864477084" style="color:#7ff0ff;text-decoration:none;">786.447.7084</a></td></tr>'
  // footer
  . '<tr><td align="center" style="padding:28px 6px 0;font:400 12px/1.6 ' . $body . ';color:#7d77a8;">Humans &amp; Botz &middot; Human creativity, at machine speed.<br>'
  . 'You\'re getting this one-time note because you asked us for a call at humansandbotz.com.</td></tr>'
  . '</table></td></tr></table></body></html>';
}

function autoreply_text($first) {
  $t = "Beep boop, $first. Your message is in.\n\nOur bot has logged your request and handed it to the humans. A real person will reply within one business day.\n\n"
     . "While you wait: what's slowing you down? If any of these sound familiar, hit reply and tell us which:\n\n";
  foreach (autoreply_pains() as $p) { $t .= "- {$p[0]}: {$p[1]}\n"; }
  return $t . "\nHumans lead. Bots accelerate. AI avatar video, motion graphics, web design, social content, email, print, trade show assets, SEO and AI search (AEO).\n\n"
     . "See what we build: https://humansandbotz.com/#work\nCan't wait? Call 786.447.7084\n\nHumans & Botz - Human creativity, at machine speed.\n";
}
