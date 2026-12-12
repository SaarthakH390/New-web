import { createFileRoute } from "@tanstack/react-router";
import { contactFormSchema, sanitizePlainText } from "@/lib/contact-schema";
import { SITE } from "@/data/site";

// Sliding window in-memory rate limiter per client IP (safe baseline for serverless instances).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const recent = (ipRequests.get(clientIp) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(clientIp, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(clientIp, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let rawBody: unknown;
        try {
          rawBody = await request.json();
        } catch {
          return jsonResponse(
            {
              ok: false,
              code: "VALIDATION_ERROR",
              message: "Invalid JSON payload.",
            },
            400,
          );
        }

        const parsed = contactFormSchema.safeParse(rawBody);
        if (!parsed.success) {
          const fieldErrors: Record<string, string> = {};
          for (const issue of parsed.error.issues) {
            const key = String(issue.path[0] ?? "");
            if (key && !fieldErrors[key]) {
              fieldErrors[key] = issue.message;
            }
          }
          return jsonResponse(
            {
              ok: false,
              code: "VALIDATION_ERROR",
              message: "Please review the highlighted fields and try again.",
              fieldErrors,
            },
            400,
          );
        }

        // Silent honeypot rejection to avoid signaling bots.
        if (parsed.data.companyWebsite && parsed.data.companyWebsite.trim().length > 0) {
          return jsonResponse(
            {
              ok: true,
              message: "Your inquiry has been received.",
            },
            200,
          );
        }

        const clientIp = getClientIp(request);
        if (isRateLimited(clientIp)) {
          return jsonResponse(
            {
              ok: false,
              code: "RATE_LIMITED",
              message: `Too many requests from this connection. Please wait a few minutes or email ${SITE.email} directly.`,
            },
            429,
          );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const toEmail = process.env.CONTACT_TO_EMAIL || SITE.email;
        const fromEmail =
          process.env.CONTACT_FROM_EMAIL || "390 Portfolio <onboarding@resend.dev>";

        if (!apiKey) {
          return jsonResponse(
            {
              ok: false,
              code: "NOT_CONFIGURED",
              message: `The contact email provider is not configured on this environment yet (missing RESEND_API_KEY). Please email ${SITE.email} directly.`,
            },
            503,
          );
        }

        const safeName = sanitizePlainText(parsed.data.name);
        const safeEmail = sanitizePlainText(parsed.data.email);
        const safeSubject = sanitizePlainText(parsed.data.subject);
        const safeMessage = sanitizePlainText(parsed.data.message);

        const textBody = [
          "New inquiry via 390 Portfolio",
          "------------------------------",
          `Name: ${safeName}`,
          `Email: ${safeEmail}`,
          `Subject: ${safeSubject}`,
          "",
          "Message:",
          safeMessage,
        ].join("\n");

        const htmlBody = `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0A0A0A; max-width: 600px; line-height: 1.6;">
            <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #555;">390 Portfolio — New Inquiry</p>
            <h2 style="margin: 8px 0 16px; font-size: 20px;">${safeSubject}</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <hr style="border: none; border-top: 1px solid #E5E5E5; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${safeMessage}</p>
          </div>
        `;

        try {
          const resendResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from: fromEmail,
              to: [toEmail],
              reply_to: safeEmail,
              subject: `[390] ${safeSubject} — ${safeName}`,
              text: textBody,
              html: htmlBody,
            }),
          });

          if (!resendResponse.ok) {
            const errText = await resendResponse.text().catch(() => "");
            console.error("Resend delivery failed:", resendResponse.status, errText);
            return jsonResponse(
              {
                ok: false,
                code: "DELIVERY_ERROR",
                message: `Email delivery failed. Please email ${SITE.email} directly.`,
              },
              502,
            );
          }

          return jsonResponse(
            {
              ok: true,
              message: "Thank you for reaching out. Your inquiry has been sent to Saarthak.",
            },
            200,
          );
        } catch (error) {
          console.error("Contact API unexpected error:", error);
          return jsonResponse(
            {
              ok: false,
              code: "DELIVERY_ERROR",
              message: `Unable to reach the email service. Please email ${SITE.email} directly.`,
            },
            502,
          );
        }
      },
    },
  },
});
