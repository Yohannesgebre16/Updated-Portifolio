import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { db } from "@/lib/db";

const resend = new Resend(process.env.RESEND_API_KEY);

const CONTACT_EMAIL = "yohannesgebre390@gmail.com";

// Rate limiting: simple in-memory store
const submitTimes: number[] = [];
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const MAX_SUBMISSIONS = 3;

function isRateLimited(): boolean {
  const now = Date.now();
  // Clean old entries
  while (submitTimes.length > 0 && submitTimes[0] < now - RATE_LIMIT_WINDOW) {
    submitTimes.shift();
  }
  if (submitTimes.length >= MAX_SUBMISSIONS) return true;
  submitTimes.push(now);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    if (isRateLimited()) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, message } = body;

    // Server-side validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (
      !message ||
      typeof message !== "string" ||
      message.trim().length < 10
    ) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    // Sanitize inputs
    const sanitizedName = name.trim().slice(0, 100);
    const sanitizedEmail = email.trim().slice(0, 200);
    const sanitizedMessage = message.trim().slice(0, 5000);

    // Store in database
    await db.contactMessage.create({
      data: {
        name: sanitizedName,
        email: sanitizedEmail,
        message: sanitizedMessage,
      },
    });

    // Send email via Resend (if API key is configured)
    const hasResendKey = process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "your_resend_api_key_here";

    if (hasResendKey) {
      try {
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [CONTACT_EMAIL],
          replyTo: sanitizedEmail,
          subject: `New Contact Message from ${sanitizedName}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #f9fafb; border-radius: 12px;">
              <div style="background: linear-gradient(135deg, #0ea5e9, #06b6d4); padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 20px;">New Portfolio Message</h1>
              </div>
              <div style="background: white; padding: 24px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
                <div style="margin-bottom: 16px;">
                  <p style="color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px;">From</p>
                  <p style="margin: 0; font-size: 16px; font-weight: 600; color: #111827;">${sanitizedName}</p>
                </div>
                <div style="margin-bottom: 16px;">
                  <p style="color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px;">Email</p>
                  <p style="margin: 0; font-size: 16px; color: #2563eb;">
                    <a href="mailto:${sanitizedEmail}" style="color: #2563eb;">${sanitizedEmail}</a>
                  </p>
                </div>
                <div style="margin-bottom: 0;">
                  <p style="color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 4px;">Message</p>
                  <div style="background: #f9fafb; padding: 16px; border-radius: 8px; border-left: 3px solid #0ea5e9;">
                    <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${sanitizedMessage.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
                  </div>
                </div>
              </div>
              <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">
                Sent from your portfolio contact form
              </p>
            </div>
          `,
        });

        // Also send auto-reply to the sender
        await resend.emails.send({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [sanitizedEmail],
          subject: `Thanks for reaching out, ${sanitizedName}!`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
              <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                Hi <strong>${sanitizedName}</strong>,
              </p>
              <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                Thank you for reaching out! I've received your message and will get back to you as soon as possible — usually within 24 hours.
              </p>
              <div style="background: #f0fdfa; padding: 16px; border-radius: 8px; border-left: 3px solid #14b8a6; margin: 20px 0;">
                <p style="margin: 0; color: #0f766e; font-size: 14px; font-style: italic;">"${sanitizedMessage.slice(0, 150)}${sanitizedMessage.length > 150 ? "..." : ""}"</p>
              </div>
              <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                Best regards,<br/>
                <strong>Yohannes Gebre</strong>
              </p>
            </div>
          `,
        });
      } catch (emailError) {
        console.error("Email sending failed (message still saved to DB):", emailError);
      }
    }

    return NextResponse.json(
      { success: true, message: "Message received successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}