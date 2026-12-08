import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

function setting(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing backend setting: ${name}`);
  return value;
}

const origin = setting("FRONTEND_ORIGIN");
const smtpUser = setting("SMTP_USER");
const salesEmail = setting("SALES_EMAIL");
const smtpPort = Number(setting("SMTP_PORT"));

if (smtpPort !== 465 && smtpPort !== 587) {
  throw new Error("SMTP_PORT must be 465 or 587.");
}

const mailer = nodemailer.createTransport({
  host: setting("SMTP_HOST"),
  port: smtpPort,
  secure: smtpPort === 465,
  requireTLS: smtpPort === 587,
  auth: {
    user: smtpUser,
    pass: setting("SMTP_APP_PASSWORD"),
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

const bookingBody = t.Object({
  name: t.String({ minLength: 1, maxLength: 100 }),
  email: t.String({ format: "email", maxLength: 254 }),
  phone: t.String({ minLength: 7, maxLength: 30 }),
  preferredDate: t.String({ pattern: "^\\d{4}-\\d{2}-\\d{2}$" }),
  message: t.String({ maxLength: 2000 }),
  apartmentId: t.Optional(t.String({ pattern: "^([1-9]|1[0-2])[A-D]$" })),
}, { additionalProperties: false });

// Viewing dates use the project's local time in India.
function todayInIndia(): string {
  return new Date(Date.now() + 330 * 60_000).toISOString().slice(0, 10);
}

function validViewingDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime())
    && date.toISOString().slice(0, 10) === value
    && value >= todayInIndia();
}

const windowMs = 10 * 60_000;
const attempts = new Map<string, { count: number; expires: number }>();
const sending = new Set<string>();
const accepted = new Map<string, number>();

function allowAttempt(ip: string, now: number): boolean {
  const entry = attempts.get(ip);
  if (!entry || entry.expires <= now) {
    attempts.set(ip, { count: 1, expires: now + windowMs });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(ip);
  }
  for (const [key, expires] of accepted) {
    if (expires <= now) accepted.delete(key);
  }
}, 60_000).unref();

const app = new Elysia()
  .use(cors({
    origin,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: false,
  }))
  .get("/health", () => ({ status: "ok", service: "aurelia-backend" }))
  .post("/book-viewing", async ({ body, request, server, status }) => {
    const browserOrigin = request.headers.get("origin");
    if (browserOrigin && browserOrigin !== origin) {
      return status(403, { error: "This website origin is not allowed." });
    }

    const name = body.name.trim();
    const email = body.email.trim();
    const phone = body.phone.trim();
    const digits = phone.replace(/\D/g, "");
    const message = body.message.trim();

    if (!name || /[\r\n]/.test(name)) {
      return status(422, { error: "Enter your name on one line." });
    }
    if (!/^\+?[\d ()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
      return status(422, { error: "Enter a phone number with 7–15 digits." });
    }
    if (!validViewingDate(body.preferredDate)) {
      return status(422, { error: "Choose today or a future viewing date." });
    }

    // The ID already contains the level: apartment 6B belongs to Level 6.
    const apartment = body.apartmentId;
    const location = apartment
      ? `Apartment ${apartment}, Level ${apartment.slice(0, -1)}`
      : "General viewing";

    const key = JSON.stringify([
      name, email.toLowerCase(), digits, body.preferredDate, message, apartment ?? "",
    ]);
    const now = Date.now();

    if ((accepted.get(key) ?? 0) > now) {
      return { ok: true, message: "Your viewing request has already been sent." };
    }
    if (sending.has(key)) {
      return status(409, { error: "This viewing request is being sent." });
    }

    const ip = server?.requestIP(request)?.address ?? "unknown";
    if (!allowAttempt(ip, now)) {
      return status(429, { error: "Too many requests. Please try again in 10 minutes." });
    }

    sending.add(key);
    try {
      const result = await mailer.sendMail({
        from: { name: "Aurelia Residences", address: smtpUser },
        to: salesEmail,
        replyTo: { name, address: email },
        subject: `Aurelia viewing request — ${location}`,
        text: [
          `Viewing request: ${location}`,
          `Preferred date: ${body.preferredDate}`,
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          "",
          "Visitor message:",
          message || "(No message provided)",
        ].join("\n"),
      });

      const recipientAccepted = result.accepted.some(
        (address) => String(address).toLowerCase() === salesEmail.toLowerCase(),
      );
      if (!recipientAccepted) {
        return status(502, { error: "The mail server did not accept the sales address." });
      }

      accepted.set(key, Date.now() + windowMs);
      return { ok: true, message: "Your viewing request has been sent." };
    } catch {
      return status(502, { error: "Email delivery could not be confirmed. Please try again later." });
    } finally {
      sending.delete(key);
    }
   }, { body: bookingBody });

export default app;

if (!process.env.VERCEL) {
  app.listen(Number(process.env.PORT ?? 4000));
  console.log(`Aurelia backend listening on port ${app.server?.port}`);
}