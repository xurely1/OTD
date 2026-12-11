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
      html: "<p><b>Name:</b> " + esc(first + " " + last) + "<br><b>Email:</b> " + esc(email) + "</p><p>" + esc(msg).replace(/\n/g, "<br>") + "</p>",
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
