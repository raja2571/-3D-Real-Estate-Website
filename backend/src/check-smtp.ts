import nodemailer from "nodemailer";

async function main() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_APP_PASSWORD,
    SALES_EMAIL,
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_APP_PASSWORD || !SALES_EMAIL) {
    throw new Error("A required setting is missing in backend/.env.");
  }

  const port = Number(SMTP_PORT);
  if (port !== 465 && port !== 587) {
    throw new Error("Use your provider's TLS port 465 or STARTTLS port 587.");
  }

  const mailer = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user: SMTP_USER, pass: SMTP_APP_PASSWORD },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  try {
    await mailer.verify();
    console.log("SMTP login successful");
  } finally {
    mailer.close();
  }
}

main().catch((error: Error & { code?: string }) => {
  console.error("SMTP check failed:", error.code ?? error.message);
  process.exitCode = 1;
});