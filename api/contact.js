// Vercel serverless function: sends website enquiries to product@oneteam.digital via Resend.
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  let b = req.body || {};
  if (typeof b === "string") {
    try { b = JSON.parse(b); } catch (e) { b = {}; }
  }
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: bots fill this hidden field

  const first = String(b.first || "").trim().slice(0, 80);
  const last = String(b.last || "").trim().slice(0, 80);
  const email = String(b.email || "").trim().slice(0, 160);
  const msg = String(b.msg || "").trim().slice(0, 5000);
  if (!first || !last || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please fill in all fields with a valid email." });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: "Email service is not configured." });
  // Deliver enquiries to the verified OneTeam Digital mailbox unless overridden.
  const to = process.env.CONTACT_TO || "product@oneteam.digital";
  const from = process.env.CONTACT_FROM || "OneTeam Digital Website <website@write.oneteam.digital>";

  let r;
  try {
    r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: "Website enquiry from " + first + " " + last,
      text: "Name: " + first + " " + last + "\nEmail: " + email + "\n\n" + msg,
      html: "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"></head><body style=\"margin:0;padding:32px 12px;background:#f2f7f7;font-family:Arial,Helvetica,sans-serif;color:#17343d;\"><div style=\"display:none;max-height:0;overflow:hidden;opacity:0;\">A new enquiry has arrived through the OneTeam Digital website.</div><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"max-width:640px;margin:0 auto;background:#fff;border:1px solid #dce8e9;border-radius:18px;overflow:hidden;\"><tr><td style=\"padding:28px 34px;background:#18353f;\"><div style=\"font-size:12px;letter-spacing:2.4px;text-transform:uppercase;color:#b9d6d9;\">OneTeam Digital</div><div style=\"margin-top:12px;font-size:27px;line-height:1.2;font-weight:600;color:#fff;\">New website enquiry</div><div style=\"margin-top:8px;font-size:14px;line-height:1.6;color:#c8dcdf;\">A new message has been submitted through oneteam.digital.</div></td></tr><tr><td style=\"padding:30px 34px 12px;\"><div style=\"font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#64818a;font-weight:700;\">Contact details</div><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"margin-top:14px;background:#f4f9f9;border:1px solid #e1ecec;border-radius:12px;\"><tr><td style=\"padding:14px 16px;border-bottom:1px solid #e1ecec;width:110px;font-size:13px;color:#64818a;\">Name</td><td style=\"padding:14px 16px;border-bottom:1px solid #e1ecec;font-size:15px;font-weight:600;color:#17343d;\">__NAME__</td></tr><tr><td style=\"padding:14px 16px;font-size:13px;color:#64818a;\">Email</td><td style=\"padding:14px 16px;font-size:15px;color:#17343d;\"><a href=\"mailto:__EMAIL__\" style=\"color:#167b80;text-decoration:none;\">__EMAIL__</a></td></tr></table></td></tr><tr><td style=\"padding:20px 34px 30px;\"><div style=\"font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#64818a;font-weight:700;\">Message</div><div style=\"margin-top:12px;padding:20px;background:#fbfdfd;border-left:3px solid #54b9b4;border-radius:8px;font-size:15px;line-height:1.75;color:#294951;\">__MESSAGE__</div><div style=\"margin-top:24px;\"><a href=\"mailto:__EMAIL__?subject=__SUBJECT__\" style=\"display:inline-block;padding:13px 22px;border-radius:999px;background:#18353f;color:#fff;text-decoration:none;font-size:14px;font-weight:700;\">Reply to enquiry &rarr;</a></div></td></tr><tr><td style=\"padding:18px 34px;background:#f4f8f8;border-top:1px solid #e1ecec;font-size:12px;line-height:1.6;color:#718991;\">Sent securely from <a href=\"https://oneteam.digital\" style=\"color:#167b80;text-decoration:none;\">oneteam.digital</a>.<br>OneTeam Digital &middot; Build. Think. Run.</td></tr></table></body></html>".replaceAll("__NAME__", esc(first + " " + last)).replaceAll("__EMAIL__", esc(email)).replace("__MESSAGE__", esc(msg).replace(/\n/g, "<br>")).replace("__SUBJECT__", encodeURIComponent("Re: Website enquiry from " + first + " " + last)),
    }),
    });
  } catch (err) {
    console.error("Resend request failed", err);
    return res.status(502).json({ error: "Email service is temporarily unavailable." });
  }
  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    return res.status(502).json({ error: "Could not send the message." });
  }
  const resendResult = await r.json().catch(() => ({}));
  console.log("Resend accepted contact enquiry", JSON.stringify({ id: resendResult.id || null, to, from }));
  return res.status(200).json({ ok: true, emailId: resendResult.id || null });
};
