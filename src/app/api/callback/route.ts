import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const mobile = String(body?.mobile || "").trim();
    const service = String(body?.service || "General Inquiry").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !mobile) {
      return NextResponse.json(
        { error: "Name, Email ID, and Mobile No are required." },
        { status: 400 }
      );
    }

    // Optional: forward lead via Resend if RESEND_API_KEY is configured
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "orders@maajankiwebtech.com";
    if (resendKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromEmail,
            to: ["info@maajankiwebtech.com"],
            subject: `New Callback Request: ${service} — ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\nService: ${service}\nMessage: ${message}`,
          }),
          signal: AbortSignal.timeout(5000),
        });
      } catch (err) {
        console.error("Callback email send failed:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Our team will call you back shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
