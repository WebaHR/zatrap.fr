import { Resend } from "resend";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000;
const attempts = new Map();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECAPTCHA_MIN_SCORE = 0.5;

async function verifyRecaptcha(token, ip) {
  if (!process.env.RECAPTCHA_SECRET_KEY) return true;
  if (!token) return false;

  try {
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET_KEY,
        response: token,
        remoteip: ip,
      }),
    });
    const data = await response.json();
    return data.success && data.score >= RECAPTCHA_MIN_SCORE && data.action === "request_code";
  } catch {
    return false;
  }
}

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);

  if (!entry || now - entry.start > WINDOW_MS) {
    attempts.set(ip, { count: 1, start: now });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function POST(request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return Response.json(
      { ok: false, error: "Trop de tentatives, réessayez plus tard." },
      { status: 429 }
    );
  }

  const body = await request.json();
  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!firstName || !lastName || !email || !EMAIL_REGEX.test(email)) {
    return Response.json(
      { ok: false, error: "Veuillez remplir correctement les champs obligatoires." },
      { status: 400 }
    );
  }

  const recaptchaOk = await verifyRecaptcha(body.recaptchaToken, ip);
  if (!recaptchaOk) {
    return Response.json(
      { ok: false, error: "Vérification anti-spam échouée, merci de réessayer." },
      { status: 400 }
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { error } = await resend.emails.send({
      from: "Zatrap <contact@zatrap.fr>",
      to: (process.env.CONTACT_EMAIL ?? "").split(",").map((addr) => addr.trim()).filter(Boolean),
      replyTo: email,
      subject: `Demande de code de visionnage — ${firstName} ${lastName}`,
      html: `
        <p><strong>Prénom :</strong> ${escapeHtml(firstName)}</p>
        <p><strong>Nom :</strong> ${escapeHtml(lastName)}</p>
        <p><strong>Email :</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Téléphone :</strong> ${escapeHtml(phone)}</p>` : ""}
        ${message ? `<p><strong>Message :</strong><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` : ""}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ ok: false, error: "Envoi impossible pour le moment." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Request-video-code error:", err);
    return Response.json({ ok: false, error: "Envoi impossible pour le moment." }, { status: 500 });
  }
}
