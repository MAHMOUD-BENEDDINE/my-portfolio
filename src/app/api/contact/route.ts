import nodemailer from "nodemailer";

export const runtime = "nodejs";

const CONTACT_EMAIL = "mahmoudbeneddine5@gmail.com";

type ContactSubmission = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;

  const submission = value as Record<string, unknown>;
  return (
    typeof submission.name === "string" &&
    typeof submission.email === "string" &&
    typeof submission.subject === "string" &&
    typeof submission.message === "string"
  );
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) {
    return Response.json({ error: "This form request could not be verified." }, { status: 403 });
  }

  try {
    if (new URL(origin).host !== host) {
      return Response.json({ error: "This form request could not be verified." }, { status: 403 });
    }
  } catch {
    return Response.json({ error: "This form request could not be verified." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 12_000) {
    return Response.json({ error: "Your message is too long." }, { status: 413 });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Please submit the contact form as JSON." }, { status: 415 });
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json({ error: "Please submit a valid message." }, { status: 400 });
    }
    throw error;
  }

  if (!isContactSubmission(payload)) {
    return Response.json({ error: "Please complete all contact form fields." }, { status: 400 });
  }

  const name = payload.name.trim().replace(/[\r\n]+/g, " ");
  const email = payload.email.trim();
  const subject = payload.subject.trim().replace(/[\r\n]+/g, " ");
  const message = payload.message.trim();

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    subject.length > 160 ||
    !message ||
    message.length > 5000
  ) {
    return Response.json({ error: "Please check your details and message length." }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailAppPassword) {
    return Response.json(
      { error: "Email delivery is not configured yet. Please email Mahmoud directly." },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword.replace(/\s/g, "")
    }
  });

  try {
    await transporter.sendMail({
      from: gmailUser,
      to: CONTACT_EMAIL,
      replyTo: { name, address: email },
      subject: subject || `Portfolio message from ${name}`,
      text: `${message}\n\n---\nFrom: ${name} (${email})`
    });
    return Response.json({ sent: true });
  } catch (error) {
    console.error("[contact] Gmail delivery failed:", error);
    return Response.json(
      { error: "Your message could not be delivered. Please email Mahmoud directly." },
      { status: 502 }
    );
  }
}
