// Email designs (same pop-art theme as the site). Values passed in are already HTML-escaped.
export type Brief = { name: string; email: string; brand: string; need: string; message: string; sent_at: string };

export const clientThankYou = (d: Brief) => `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Thanks from Hookhouse</title></head>
<body style="margin:0;padding:0;background:#1e8bff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1e8bff;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fffaf0;border:4px solid #0b0b1a;">
 <tr><td style="background:#0b0b1a;padding:16px 24px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:26px;letter-spacing:1px;color:#ffd60a;">HOOK<span style="color:#ff1f8e;">HOUSE</span></td></tr>
 <tr><td style="background:#ffd60a;padding:34px 24px 30px;border-bottom:4px solid #0b0b1a;">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#ff1f8e;border:3px solid #0b0b1a;padding:10px 16px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:40px;line-height:1;color:#ffffff;text-transform:uppercase;">Brief received!</td></tr></table>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:10px;margin-left:30px;"><tr><td style="background:#0b0b1a;border:3px solid #0b0b1a;padding:8px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:24px;line-height:1;color:#ffd60a;text-transform:uppercase;">Let's make it pop.</td></tr></table>
 </td></tr>
 <tr><td style="padding:28px 28px 8px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#0b0b1a;">
  <p style="margin:0 0 14px;">Hey ${d.name},</p>
  <p style="margin:0 0 14px;">Thanks for reaching out to <b>Hookhouse</b>! We've got your brief for <b>${d.brand}</b> and we're already thinking up hooks.</p>
  <p style="margin:0 0 14px;">We'll reply within 24 to 48 hours with ideas and next steps. If you have product links, references or a deadline, just reply to this mail.</p>
 </td></tr>
 <tr><td style="padding:8px 28px 24px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:3px solid #0b0b1a;">
   <tr><td style="background:#1e8bff;padding:8px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:16px;color:#ffffff;text-transform:uppercase;letter-spacing:.5px;">What you sent us</td></tr>
   <tr><td style="padding:12px 14px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0b0b1a;"><b>Need:</b> ${d.need}<br><b>About the product:</b><br>${d.message}</td></tr>
  </table>
 </td></tr>
 <tr><td style="padding:0 28px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#0b0b1a;">Talk soon,<br><b style="font-family:Impact,'Arial Black',Arial,sans-serif;font-size:20px;color:#ff1f8e;letter-spacing:.5px;">Team Hookhouse</b></td></tr>
 <tr><td style="background:#0b0b1a;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#bbbbbb;text-align:center;">Hookhouse · UGC ads that hook · hookhousebypragya@gmail.com</td></tr>
</table>
</td></tr></table>
</body></html>
`;

export const ownerNotification = (d: Brief) => `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New brief</title></head>
<body style="margin:0;padding:0;background:#ff1f8e;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ff1f8e;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fffaf0;border:4px solid #0b0b1a;">
 <tr><td style="background:#0b0b1a;padding:16px 24px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:26px;letter-spacing:1px;color:#ffd60a;">HOOK<span style="color:#ff1f8e;">HOUSE</span> <span style="font-size:14px;color:#ffffff;letter-spacing:0;">· new lead</span></td></tr>
 <tr><td style="background:#ffd60a;padding:30px 24px;border-bottom:4px solid #0b0b1a;">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#1e8bff;border:3px solid #0b0b1a;padding:10px 16px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:38px;line-height:1;color:#ffffff;text-transform:uppercase;">New brief in!</td></tr></table>
  <p style="margin:12px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0b0b1a;">Someone just filled the form on the portfolio. Reply fast, hot leads cool down.</p>
 </td></tr>
 <tr><td style="padding:26px 28px 10px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:3px solid #0b0b1a;background:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#0b0b1a;">
   <tr><td width="34%" style="background:#0b0b1a;color:#ffd60a;padding:11px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;text-transform:uppercase;font-size:14px;">Name</td><td style="padding:11px 14px;border-bottom:2px solid #0b0b1a;"><b>${d.name}</b></td></tr>
   <tr><td style="background:#0b0b1a;color:#ffd60a;padding:11px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;text-transform:uppercase;font-size:14px;">Email</td><td style="padding:11px 14px;border-bottom:2px solid #0b0b1a;"><a href="mailto:${d.email}" style="color:#1e8bff;">${d.email}</a></td></tr>
   <tr><td style="background:#0b0b1a;color:#ffd60a;padding:11px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;text-transform:uppercase;font-size:14px;">Brand</td><td style="padding:11px 14px;border-bottom:2px solid #0b0b1a;">${d.brand}</td></tr>
   <tr><td style="background:#0b0b1a;color:#ffd60a;padding:11px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;text-transform:uppercase;font-size:14px;">Needs</td><td style="padding:11px 14px;border-bottom:2px solid #0b0b1a;"><span style="background:#ff1f8e;color:#ffffff;padding:3px 8px;font-weight:bold;">${d.need}</span></td></tr>
   <tr><td style="background:#0b0b1a;color:#ffd60a;padding:11px 14px;font-family:Impact,'Arial Black',Arial,sans-serif;text-transform:uppercase;font-size:14px;">Sent</td><td style="padding:11px 14px;">${d.sent_at}</td></tr>
  </table>
 </td></tr>
 <tr><td style="padding:10px 28px 26px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:3px dashed #0b0b1a;background:#ffffff;"><tr><td style="padding:14px 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0b0b1a;"><b style="font-family:Impact,'Arial Black',Arial,sans-serif;font-size:15px;color:#ff1f8e;text-transform:uppercase;">About the product</b><br>${d.message}</td></tr></table>
 </td></tr>
 <tr><td style="padding:0 28px 30px;">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#ffd60a;border:3px solid #0b0b1a;"><a href="mailto:${d.email}" style="display:inline-block;padding:12px 20px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:18px;color:#0b0b1a;text-decoration:none;text-transform:uppercase;">Reply to ${d.name} →</a></td></tr></table>
 </td></tr>
 <tr><td style="background:#0b0b1a;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#bbbbbb;text-align:center;">Sent from the Hookhouse portfolio contact form</td></tr>
</table>
</td></tr></table>
</body></html>
`;
