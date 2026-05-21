import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message is too short").max(2000),
});

const TO_EMAIL = "saarthakgaming390@gmail.com";

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ContactSchema.parse(input))
  .handler(async ({ data }) => {
    const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!LOVABLE_API_KEY || !RESEND_API_KEY) {
      console.error("Contact form: missing email credentials (Resend not connected)");
      return {
        ok: false as const,
        error: "Email service is not configured yet. Please reach out via the channels below.",
      };
    }

    const safeName = data.name.replace(/[<>]/g, "");
    const safeEmail = data.email.replace(/[<>\r\n]/g, "");
    const safeMessage = data.message.replace(/[<>]/g, "");

    const html = `
      <div style="font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;color:#0a0a0a;line-height:1.55">
        <h2 style="margin:0 0 12px;font-weight:600">New transmission — 390 / saarthak.design</h2>
        <p style="margin:0 0 4px"><strong>From:</strong> ${safeName}</p>
        <p style="margin:0 0 16px"><strong>Email:</strong> ${safeEmail}</p>
        <div style="padding:16px;background:#f5f5f7;border-left:3px solid #7C3BFF;white-space:pre-wrap">${safeMessage}</div>
      </div>
    `;

    try {
      const res = await fetch("https://connector-gateway.lovable.dev/resend/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "X-Connection-Api-Key": RESEND_API_KEY,
        },
        body: JSON.stringify({
          from: "390 Portfolio <onboarding@resend.dev>",
          to: [TO_EMAIL],
          reply_to: safeEmail,
          subject: `New message from ${safeName} — 390 portfolio`,
          html,
        }),
      });

      if (!res.ok) {
        const body = await res.text();
        console.error(`Resend send failed [${res.status}]:`, body);
        return { ok: false as const, error: "Could not send right now. Please try again or email directly." };
      }

      return { ok: true as const };
    } catch (err) {
      console.error("Contact send error:", err);
      return { ok: false as const, error: "Network error. Please try again." };
    }
  });