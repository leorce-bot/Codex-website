import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]{6,24}$/;

type InquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  country?: string;
  productRequirement?: string;
  message?: string;
  website?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as InquiryPayload;

  if (payload.website) {
    return NextResponse.json(
      { message: "Spam protection triggered. Please contact harvey@paurak.com directly." },
      { status: 400 }
    );
  }

  const name = payload.name?.trim() || "";
  const email = payload.email?.trim() || "";
  const phone = payload.phone?.trim() || "";

  if (!name || !email || !phone) {
    return NextResponse.json(
      { message: "Name, email and phone are required." },
      { status: 400 }
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ message: "Invalid email address." }, { status: 400 });
  }

  if (!phonePattern.test(phone)) {
    return NextResponse.json({ message: "Invalid phone number." }, { status: 400 });
  }

  const inquiry = {
    ...payload,
    name,
    email,
    phone,
    recipient: "harvey@paurak.com",
    submittedAt: new Date().toISOString()
  };

  if (process.env.INQUIRY_WEBHOOK_URL) {
    await fetch(process.env.INQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(inquiry)
    });
  }

  // Integration points:
  // 1. Email: connect Resend, SendGrid, Mailgun or SMTP and send to harvey@paurak.com.
  // 2. Database: insert `inquiry` into Supabase, PostgreSQL, MySQL or a CRM table.
  // 3. Anti-spam: keep the honeypot field and optionally add Turnstile/reCAPTCHA verification.

  return NextResponse.json({
    message: "Inquiry submitted successfully. PAURAK will reply by email or WhatsApp soon."
  });
}
