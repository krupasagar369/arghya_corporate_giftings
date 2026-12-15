import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
export const runtime = "nodejs";
// Best-effort per-instance global throttle; use shared rate limiting/CAPTCHA for production.
let lastSent = 0;
export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.includes("application/json")) return NextResponse.json({ error: "Invalid request" }, { status: 415 });
    const raw = await request.text();
    if (raw.length > 12000) return NextResponse.json({ error: "Request too large" }, { status: 413 });
    const data = JSON.parse(raw);
    const keys = ["name", "phone", "budget", "occasion", "city", "deliveryDate", "message"] as const;
    if (!data || keys.some(k => typeof data[k] !== "string" || !data[k].trim() || data[k].length > (k === "message" ? 5000 : 250)) || !Number.isSafeInteger(data.quantity) || data.quantity < 25 || data.quantity > 1000000 || !/^[0-9+ ()-]{10,20}$/.test(data.phone)) return NextResponse.json({ error: "Invalid enquiry" }, { status: 400 });
    if (!process.env.SMTP_PASS) return NextResponse.json({ error: "Email unavailable" }, { status: 503 });
    if (Date.now() - lastSent < 3000) return NextResponse.json({ error: "Please retry shortly" }, { status: 429 });
    lastSent = Date.now();
    const address = "arghya.co.byindia@gmail.com";
    const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: address, pass: process.env.SMTP_PASS }, connectionTimeout: 10000, socketTimeout: 20000 });
    await transport.sendMail({ from: address, to: address, subject: "New Arghya gifting enquiry", text: `Quantity: ${data.quantity}\n` + keys.map(k => `${k}: ${data[k]}`).join("\n") });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Unable to send enquiry" }, { status: 500 }); }
}