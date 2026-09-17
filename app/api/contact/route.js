/**
 * POST /api/contact - receives an enquiry from the contact form.
 *
 * Delivery uses Resend's REST API directly, so there is no extra dependency
 * to install. To turn it on, add to .env.local:
 *
 *   RESEND_API_KEY=re_xxxxxxxx
 *   CONTACT_TO=adityasatpute1306@gmail.com
 *   CONTACT_FROM="Aditya Electro Infra <website@yourdomain.com>"
 *
 * CONTACT_FROM must be on a domain verified in your Resend account.
 * Until the key is set the route validates input and returns a clear error
 * instead of silently dropping enquiries.
 */

export const runtime = "nodejs";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Malformed request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const message = (body.message || "").trim();
  const companyName = (body.company || "").trim();
  const service = (body.service || "").trim();

  const problems = [];
  if (!name) problems.push("name");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.push("email");
  if (!phone) problems.push("phone");
  if (!message) problems.push("message");

  if (problems.length) {
    return Response.json(
      { error: `Please check these fields: ${problems.join(", ")}.` },
      { status: 422 }
    );
  }

  if (message.length > 5000) {
    return Response.json({ error: "That message is too long to send." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !to || !from) {
    console.warn("[contact] RESEND_API_KEY / CONTACT_TO / CONTACT_FROM not set - enquiry not delivered:", {
      name,
      email,
      phone,
    });
    return Response.json(
      {
        error:
          "The website cannot send mail yet. Please call or email us directly while we finish setting this up.",
      },
      { status: 503 }
    );
  }

  const html = `
    <h2>Website enquiry</h2>
    <table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:14px">
      <tr><td><b>Name</b></td><td>${esc(name)}</td></tr>
      <tr><td><b>Company</b></td><td>${esc(companyName) || "-"}</td></tr>
      <tr><td><b>Email</b></td><td>${esc(email)}</td></tr>
      <tr><td><b>Phone</b></td><td>${esc(phone)}</td></tr>
      <tr><td><b>Interest</b></td><td>${esc(service) || "-"}</td></tr>
    </table>
    <p style="font-family:system-ui,sans-serif;font-size:14px;white-space:pre-wrap">${esc(message)}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website enquiry - ${service || "General"} - ${name}`,
        html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[contact] Resend rejected the message:", res.status, detail);
      return Response.json(
        { error: "We could not send that just now. Please call us instead." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    return Response.json(
      { error: "We could not send that just now. Please call us instead." },
      { status: 502 }
    );
  }
}
